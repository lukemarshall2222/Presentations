# The Key Comes Back *(working title)*
### Threads in Rust, in two parts: starting them and sending values between them, then sharing one value behind a lock

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Fearless Concurrency": `material/The-Rust-PL.pdf`, PDF pp. 291–307. Builder tags like *[p. 292]* name the source pages, for the builder only. Every program, output and compiler message on screen was compiled and run with rustc 1.98.1, edition 2024. `check/check.py` rebuilds all 38 cases in a scratch folder: 38/38 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two videos, each standalone.**
  - ***Sent and Gone*** (Part 1 here, ~11 min): what a thread is and what can go wrong; `thread::spawn`; why the output changes; `join`; why the closure needs `move`; channels; `send`, `recv`, `try_recv`; sending moves the value; many messages, many senders, and when the loop ends.
  - ***The Key Comes Back*** (Part 2 here, ~11 min): one value shared by several threads; `Mutex<T>`, the guard, and how it unlocks; a poisoned lock; ten threads and one counter; why `Rc<T>` is refused and `Arc<T>` isn't; what a lock can't save you from; `Send` and `Sync`.

  "Part 1" and "Part 2" are labels for the builder. Neither video says them, and neither mentions the other. The second recaps in one beat what a thread and a channel are.
- **It never points at its source.** Not "the book", "chapter", "listing" or a section name. No forward references: the source's pointers to async, unsafe Rust and the web server are dropped.
- **Code and messages are exact,** as rustc 1.98.1 prints them today (Appendix A lists every difference from the printed text). Long messages are cropped to the lines being read and labelled *output trimmed*. Anything drawn that isn't real output, or code that isn't in the source, is tagged *illustration* or *for example*.
- **Output that changes between runs is labelled on screen:** *one run; yours will differ*. These runs come from `check/samples/`, which are real recorded runs. Counts over many runs are labelled *measured on one laptop*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No signature device repeats within a video, across the two, or from earlier outlines in `products/` (grepped; replacements are in Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `gridlines`, the one-millisecond beat that the two threads only roughly keep (S2-2);
    - `xyTranslate`, four lines of output moving as one block when `join` moves (S3-3);
    - `pixelDissolve`, a vector freed while something still points at it (S4-2);
    - `uvTranslate`, the river's one-way current (S5-1);
    - `zoomBlur`, a message arriving at a thread that was asleep (S5-4);
    - `radialWipe`, one second of waiting (S7-1).
  - **Part 2:**
    - `irisWipe`, the room opening to the one thread that holds the key (S2-2);
    - `scanlines`, a camera's view of a locked room (S2-4);
    - `tint`, a room marked as suspect after a panic (S2-5);
    - `shadowsHighlights`, the dark gap between two locks (S4-1);
    - `venetianBlinds`, two threads that will never move again (S4-3);
    - `cornerPin`, a reference as a view of the same value, pinned up in another thread (S5-3).
- **Mono rules:** ⇒ never ⟹. Check `::`, `=>`, `|_|`, `||`, `&`, `*`, `{…:?}`, `'static` and rustc's gutter in JetBrains Mono. Ligatures stay off, so that `||` reads as two bars.

---

## 0. Production frame

| | Part 1 · *Sent and Gone* | Part 2 · *The Key Comes Back* |
|---|---|---|
| **Target runtime** | ≈ 11 min: 10 sections, 29 beats, about 8,700 characters at the real eleven_v4 rate (about 14 characters a second) | ≈ 11 min: 7 sections, 27 beats, about 8,800 characters |
| **Assumed audience** | Writes ordinary Rust: ownership, borrowing, closures, `Vec`, `Result`, `unwrap`. Has never started a thread. | Same, and has met `Rc<T>` and `RefCell<T>`. Threads, `move` and channels get a one-beat recap. |
| **Thesis** | Two threads run in no promised order, so you can't rely on one still being there when the other needs it. Rust's ordinary ownership rules turn that into compile errors. A thread must own what it uses. And a value sent down a channel belongs to whoever receives it. | Sharing one value between threads needs a lock, and locks are famous for what people forget. In Rust the value lives inside the lock, and the guard you get back unlocks it when it goes. `Arc` lets every thread own it. `Send` and `Sync` are how the compiler knows which types are safe. It still can't choose for you how long to hold a lock, or in what order to take two. |
| **One-line answer** | Own what you use, and when you send it, let it go. | You can't reach the value without the key, and the key comes back by itself. |

**Terminology** (say each once, where it first appears):
- **Part 1:** process; thread; main thread; concurrent, parallel; race condition; deadlock; spawn; join handle, join; block; capture; `move`; channel; transmitter, receiver (`tx`, `rx`); producer, consumer; closed channel.
- **Part 2:** mutex (mutual exclusion); lock; acquire, release; guard; scope; poisoned; reference count; atomic; interior mutability; data race; race condition; deadlock; marker trait; `Send`, `Sync`.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`): ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6; blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:** keywords violet; types and traits teal; values gold; functions and macros blue; compiler errors and panics red; successful runs green; terminal panels on a darker ground (#101216).
- **Thread colours, fixed for both videos:** the main thread is cream #f3efe6; a spawned thread is orange #e08a5b; a second spawned thread is blue #6aa9ff. Output lines carry a small tab in the colour of the thread that printed them.
- **Recurring elements:**
  1. **the Rust code card;**
  2. **the terminal card,** with the thread-colour tabs;
  3. **the compiler message card,** laid out as rustc prints it;
  4. **the countdown ring;**
  5. **the running mark,** these videos' own sign for where a thread is: a small solid triangle in the code's left gutter, in the thread's colour, beside the line it's executing. When a thread is blocked, its triangle becomes two upright bars. Two threads in one program means two marks in one gutter.
- **Worlds:**
  - Part 1 uses **a timber river**: crews in the hills put logs into the water, and a sawmill at the mouth takes them out. It carries the channel sections (S5–S9) and the title. The sections on `spawn`, `join` and `move` are carried by the code and its running marks.
  - Part 2 uses **a seed vault**: cold rooms with a jar in each. Each room has one key, on a spring cord fixed beside its door, so that the cord always pulls the key home. Keepers in coats are the threads, in the thread colours.

  Neither world is used by any earlier outline (grepped). A carrier-pigeon loft was planned for Part 1 and dropped: *Owned by One* is built on one.
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (`check/cases`, outputs in `check/expected`)
- **Part 1:**

  | Case | What it shows |
  |---|---|
  | `spawn` | Two counting loops. The main thread prints 1–4; the new thread wants to print 1–9. Every run starts the new thread's lines at 1 and keeps each thread's own lines in order; the rest varies. 1,000 runs on one laptop: it reached 5 in 782 and 4 in 218. In 998 of them the main thread printed first. In 40 the last line was cut off in the middle. |
  | `join` | The same with `handle.join().unwrap();` at the end: all nine lines, every time. Order still varies (6 different outputs in 200 runs). |
  | `join_early` | `join` moved above main's loop: 1–9, then 1–4, always the same. |
  | `borrow`, `borrow_drop` | The closure borrows `v`: E0373. With `drop(v)` after it, E0373 and also E0505. |
  | `move`, `move_drop` | `move` fixes it: `Here's a vector: [1, 2, 3]`. With `drop(v)` it's E0382 instead. |
  | `chan_untyped` | A channel nobody has sent on: E0282, ``cannot infer type of the type parameter `T` ``. |
  | `send_only` | A thread sends `"hi"` and nobody waits for it. 1,000 runs: silent in 672, a panic with `SendError { .. }` in 328, because main had already ended and taken `rx` with it. |
  | `recv` | `Got: hi` |
  | `rx_gone`, `tx_gone`, `try_recv_errors` *(for example)* | `Err(SendError { .. })`; `Ok(1)` then `Err(RecvError)`; `Err(Empty)` and `Err(Disconnected)`. |
  | `try_recv` *(for example)* | The sender waits 250 ms; the receiver checks every 100 ms: three times `nothing yet, doing other work`, then `Got: hi`. |
  | `use_after_send` | `println!` of a sent value: E0382, ``borrow of moved value: `val` ``. |
  | `many` | Four words, one second apart, then the program ends. |
  | `two_tx` | Two senders, eight words. Each sender's four stay in order; how the two mix varies (11 different outputs in 40 runs). |
  | `tx_kept` *(for example)* | Both senders are given clones, and `main` keeps the original `tx`. All eight words arrive and the program never ends. |
  | `tx_kept_fixed` *(for example)* | The same with `drop(tx);` before the loop: it ends. |
- **Part 2:**

  | Case | What it shows |
  |---|---|
  | `mutex` | `m = Mutex { data: 6, poisoned: false, .. }` |
  | `mutex_locked` *(for example)* | The inner braces removed: `m = Mutex { data: "<locked>", poisoned: false, .. }` |
  | `mutex_plus` *(for example)* | `m + 1`: E0369, ``cannot add `{integer}` to `std::sync::Mutex<{integer}>` `` |
  | `poisoned` *(for example)* | A thread panics while holding the lock. The next `lock()` is an `Err`, with the value 5 still inside it; `unwrap` on it panics with `PoisonError { .. }`. |
  | `counter_move` | Ten threads, one `Mutex`: E0382, ``value moved into closure here, in previous iteration of loop``. |
  | `counter_rc` | With `Rc`: E0277, `` `Rc<std::sync::Mutex<i32>>` cannot be sent between threads safely``. |
  | `counter_arc` | With `Arc`: `Result: 10`, 200 runs of 200. |
  | `counter_gap` *(for example)* | Each thread reads under the lock, lets go, waits 50 ms, then locks again and writes: `Result: 1`, 100 runs of 100. Without the wait (`counter_gap_fast`), 1,000 runs: 10 in 981, 9 in 14, 8 in 5. |
  | `deadlock` *(for example)* | Two threads take the locks `wheat` and `barley` in opposite orders: each gets one, and the program never ends. |
  | `deadlock_fixed` *(for example)* | Both take `wheat` first: `done`. |
  | `arc_refcell` *(for example)* | `Arc<RefCell<i32>>` moved into a thread: E0277, `` `RefCell<i32>` cannot be shared between threads safely``. |
  | `marker_*` *(for example)* | Two empty functions, `fn send<T: Send>()` and `fn sync<T: Sync>()`, called with each type named in S5. |

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S3.3, Join, one line higher.** `handle.join()` moves above the main thread's loop. What does the output look like now? *(The new thread's nine lines, then main's four. Main waits first and only then starts counting, so nothing overlaps.)*
  2. **S4.4, Move, then drop.** `move` fixed the closure. The other program still has `drop(v)` after it. Does adding `move` fix that one too? *(No. `v` has moved into the thread, so `main` has nothing left to drop. It's a different error for the same mistake.)*
  3. **S8.3, One transmitter too many.** Both threads get clones of `tx`, and `main` keeps the original. All eight messages arrive. Does the program end? *(No. The loop ends only when every transmitter is gone, and `main` is holding one.)*
- **Part 2:**
  1. **S2.4, Looking in while it's locked.** Take away the inner braces, so the guard is still alive when we print the mutex. What does it print for the data? *(Not 6. It prints `<locked>`. Printing doesn't wait: somebody has the key, so it says so.)*
  2. **S4.1, Look, let go, write.** Each of ten threads reads the number under the lock, lets go, waits a moment, then locks again and writes back one more. What's the result? *(1. All ten read 0, so all ten write 1.)*
  3. **S5.4, An `Arc` around a `RefCell`.** `Arc` is made for threads. Can you move an `Arc<RefCell<i32>>` into one? *(No. An `Arc` hands out shared references, so what's inside has to be `Sync`, and `RefCell` isn't.)*

---

# PART 1 · *Sent and Gone* (~11 min)

## S0. Cold open (~0.4 min) *[pp. 291–293]*

**S0.1: One program, three answers**
- Here's a small program that prints a few lines. We run it, and run it again, and run it a third time. Nothing changed in the code. Nothing was random. And the output is different. Two parts of this program run at the same time, and nobody has promised which one goes first.
- *On screen:* three recorded outputs side by side, tagged *three runs of the same program; yours will differ*.

*Animation, slide S0-1*
- Three terminal cards stand side by side. On "run it", "run it again", "a third time", they fill one after another, each line with its thread's colour tab.
- On "the output is different", thin lines join each output line to the same line in the next card, like the tracks of runners in a race chart. Most run level. Where two lines changed places, the tracks cross, and those crossings brighten. In the third card one track ends at nothing: that line was never printed.
- End state: three cards, the tracks between them, the crossings and the loose end lit.

**S0.2: Title**
- Title "Sent and Gone"; subtitle "threads and channels in Rust".
- *On screen:* the title card.

*Animation, slide S0-2*
- The cut end of a log fills the frame, its rings pale against dark bark. An iron presses into it, holds for a beat, and lifts. The title is left burned into the wood, its edges cooling from orange to black.
- The subtitle is in plain type beneath. Behind, out of focus, a river. Nothing else moves.

## S1. Two things at once (~1.9 min) *[pp. 291–292]*

**S1.1: What a thread is**
- When you run a program, the operating system gives it a process. Inside one process there can be several independent parts, all running: those are threads. A web server uses them to answer more than one request at a time. If two threads only take turns, that's called concurrent. If they really run at the same moment, on two processors, that's parallel. In this video, what goes for one goes for the other.
- *On screen:* a box labelled *process* with two running marks in it; the words *concurrent* and *parallel*.

*Animation, slide S1-1*
- Two stacks of logs to saw. On "take turns", one sawyer works at the left stack, walks to the right, works, walks back. Both stacks go down, one cut at a time. The word *concurrent* sits under it.
- On "at the same moment", a second sawyer, in orange, steps up to the right stack. Now both saws move in the same frame, and both stacks go down together: *parallel*.
- End state: the two pictures side by side, each stack half cut. The picture carries the difference; the narration doesn't name sawyers.

**S1.2: What can go wrong**
- Splitting the work can make a program faster. It also makes it harder to get right, because there's no promised order. Two threads can reach the same data at the wrong moment, so the result depends on who got there first: a race condition. Two threads can each wait for the other, for ever: a deadlock. And some bugs show up only in rare conditions, so you can't reproduce them, and you can't be sure you've fixed them.
- *On screen:* three words as they're said: *race condition*, *deadlock*, *only sometimes*.

*Animation, slide S1-2*
- One long two-handled saw in a log, a figure at each end, cream and orange. A two-handled saw works only if the two take turns to pull. A few good strokes first.
- On "the wrong moment", both push at once and the blade buckles upward. On "wait for the other", both stand and look at each other, and the saw doesn't move at all. On "rare conditions", the saw runs smoothly, stroke after stroke, and on one stroke among many the blade catches for a single frame and runs on.
- End state: the saw at rest, the three words beside it.

**S1.3: Where you find out**
- Usually you meet these bugs late: in a running program, on someone else's machine, once in a while. Rust moves many of them forward. The rules it already has, about who owns a value and who may borrow it, turn out to catch a lot of mistakes with threads too. So the wrong program doesn't misbehave one night. It doesn't compile, and the compiler tells you why. People call this fearless concurrency.
- *On screen:* a line from *writing it* to *compiling* to *running it* to *in use*; the words "fearless concurrency".

*Animation, slide S1-3*
- A long horizontal rule with four stations. A red bug mark sits far to the right, past *in use*, where the rule is dim and the numbers have worn off.
- On "moves many of them forward", the mark is drawn left along the rule, past *running it*, and stops hard at *compiling*. The stretch it travelled stays lit, as the time saved.
- On "tells you why", a compiler message card folds out of the mark, showing only its first line, ``error[E0373]: closure may outlive the current function``, *output trimmed*. End state: the rule, the mark at *compiling*, the card.

**S1.4: What Rust gives you**
- Rust's standard library keeps it simple: one thread in your program is one thread of the operating system. Other models exist, as libraries. And where some languages offer you a single way to work with threads, Rust offers several, because it's meant for jobs where you need to choose. The first way is to send messages.
- *On screen:* rows of threads joined one to one; a short list: *messages*, *shared data*.

*Animation, slide S1-4*
- Two columns of short bars, *your program* on the left, *operating system* on the right. On "one thread … is one thread", straight ties draw across, bar to bar, with none left over.
- On "other models", the ties loosen into a dashed fan, many bars to a few, *for example*, and then spring back to one to one.
- On "offers several", the two names *messages* and *shared data* write themselves below, and *messages* lights. End state: the one-to-one ties and the lit word.

## S2. Starting a thread (~1.1 min) *[pp. 292–293]*

**S2.1: `thread::spawn`**
- Every program starts with one thread, the main thread. To start another, call `thread::spawn` and give it a closure: the code you want the new thread to run. Here the new thread counts to nine, and main counts to four. Each rests for a millisecond after every line, which gives the other one a chance to run.
- *On screen:* the whole `spawn` program.

*Animation, slide S2-1*
- The code card, with one cream running mark moving down the gutter of `main`. It reaches `thread::spawn`.
- On "give it a closure", the closure's lines lift slightly from the card as one piece and settle back with an orange edge. An orange mark appears beside its first line. The cream mark doesn't wait: it steps on to main's loop in the same moment.
- From "counts to nine", both marks run, each around its own loop, in one gutter. End state: two marks, two loops, one program. This is the first use of the recurring sign.

**S2.2: Nobody promised you turns**
- They seem to take turns. Don't count on it. Which thread runs next is up to the operating system. Main printed first here, though the other thread comes first in the code. And if you ran it and saw no overlap at all, that would be allowed too.
- *On screen:* the output, tagged *one run; yours will differ*.

*Animation, slide S2-2*
- The output lines lie along a time axis, main's above, the new thread's below. `gridlines` (its only use) draws a faint one-millisecond grid behind them, the pace the code asks for (*illustration*).
- On "don't count on it", the lines are nudged to where they might really fall: a little late, a little later. They drift off the grid, until in the fourth column the orange line lands before the cream one.
- End state: the grid steady, the lines plainly not on it, the fourth pair swapped.

**S2.3: It stopped at five**
- There's something else. The new thread was told to count to nine, and it stopped at five. In another run, at four. When the main thread ends, the whole program ends, and every other thread is shut down, finished or not. It might be cut off in the middle of a line. Nothing even promises that it gets to start.
- *On screen:* the output with five orange lines; *1,000 runs on one laptop: it reached 5 in 782, and 4 in 218*.

*Animation, slide S2-3*
- The code with both running marks going. Beside it, nine empty slots fill with orange numbers 1 to 5 as that mark goes round.
- On "when the main thread ends", the cream mark steps onto `main`'s closing brace. On that frame the orange mark stops halfway through a `println!`, and the slots 6 to 9 stay empty outlines.
- On "in the middle of a line", one output line is shown cut off, `hi number`, as recorded in 40 of the 1,000 runs. End state: the brace lit, four empty slots, the two counts.

## S3. Waiting for it (~1.1 min) *[pp. 293–294]*

**S3.1: A handle to wait on**
- So main has to wait. `spawn` gives something back, which we ignored: a join handle. It's a value you own, and it stands for that one thread. Call `join` on it, and the current thread stops right there until the other one has finished. The word for that is blocked: it can't do any work, and it can't leave.
- *On screen:* `let handle = thread::spawn(…)` and `handle.join().unwrap();`.

*Animation, slide S3-1*
- As `spawn` runs, a wooden tally stick is split along its length, the old way of recording a debt. One half goes to `handle`, in cream. The other stays with the orange mark. Their notches match, and only these two halves fit.
- On "stops right there", the cream mark reaches `handle.join()` and turns into two upright bars.
- On "has finished", the orange thread's loop ends and its half comes back. The halves close together with no gap, and the bars turn back into a triangle that moves on. End state: the whole stick, main on the line after `join`.

**S3.2: All nine, every time**
- Now all nine lines come out, every time. The two threads still mix at the start, and how they mix still changes. But after main's fourth line there's nothing from main. It's waiting at the join, while the other one counts on alone.
- *On screen:* the `join` output, tagged *one run; yours will differ*.

*Animation, slide S3-2*
- The thirteen lines print at an even pace, with their colour tabs. The tabs make a pattern down the left edge: cream and orange mixed, then solid orange.
- On "nothing from main", a bracket draws down the six solid orange lines, and beside it, on main's line in the code, the two bars of the blocked mark light.
- End state: the full output, the bracket, and a short rule from it to `handle.join()`.

**S3.3: Join, one line higher** *(pause beat)*
- It matters where you wait. Suppose we move the join up, above main's loop. What does the output look like now?
- 4 s.
- Nine lines from the new thread, and then four from main. Main waits first, and starts counting only afterwards. Nothing overlaps any more, so we have two threads and no gain at all.
- *On screen:* the code with `handle.join()` above the loop; then the `join_early` output.

*Animation, slide S3-3*
- In the code, the `join` line is lifted out from below main's loop and slotted in above it. Then everything holds still: the question and the ring, beside the mixed output from before.
- On "nine lines", main's four lines move: `xyTranslate` (its only use) carries the four of them down and out of the mixture as one block, while the orange lines close up above them.
- On "nothing overlaps", a level line rules between orange and cream. End state: nine, a line, four.

## S4. What a thread may use (~1.4 min) *[pp. 294–297]*

**S4.1: It only borrowed it**
- So far the new thread has used nothing from main. Give it a vector to print. This doesn't compile. Printing only needs to look at `v`, so the closure only borrows it. And that's the trouble: the compiler can't tell how long the new thread will run. It might still be running when `v` is gone.
- *On screen:* the `borrow` program; the first lines of E0373: ``closure may outlive the current function, but it borrows `v` ``, *output trimmed*.

*Animation, slide S4-1*
- Under the code, two bars are drawn along the program's time. The first, gold, is the life of `v`, and it ends exactly under `main`'s closing brace. The second, orange, is the new thread.
- On "can't tell how long", the orange bar keeps growing, past the end of the gold one, towards the edge of the frame, its end never closed: a ragged question mark where a length should be.
- On "when `v` is gone", a thin arrow from the orange bar back to the gold one reaches the place where the gold bar has ended, and points at nothing. The compiler card slides in below, its `^^ may outlive borrowed value` under that spot. End state: both bars, the card.

**S4.2: What it's protecting you from**
- Here's that worry made real. Main starts the thread, and straight away drops `v`. If this were allowed, the new thread might not have started yet. And when it did, it would go to print a vector that's already been freed.
- *On screen:* the same program with `drop(v); // oh no!`; tagged *what would happen; Rust refuses this*.

*Animation, slide S4-2*
- The vector `[1, 2, 3]` sits in a block of memory. The orange closure has its arrow pinned on it, and the orange mark waits above its first line, not started.
- On "drops `v`", `pixelDissolve` (its only use) takes the block apart from right to left, 3, then 2, then 1, until there's only background. The arrow hasn't moved.
- On "when it did", the orange mark finally steps onto the `println!`, and the arrow's tip is shown resting on empty ground. End state: the arrow and the bare place.

**S4.3: `move`**
- The message tells you what to do. Put the word `move` in front of the closure. Now it doesn't borrow `v`, it takes it. `v` belongs to the new thread, main can't touch it any more, and so nothing can go wrong with it. That's why you'll nearly always see `move` with `spawn`.
- *On screen:* the help lines with `++++`; then `thread::spawn(move || {`; `Here's a vector: [1, 2, 3]`.

*Animation, slide S4-3*
- The compiler's `++++` line hangs over the code. On "the word `move`", those four plus signs drop into the line and turn into `move`.
- On "it takes it", the code card opens a narrow gap between main's lines and the closure's. The gold value slides out of `let v`, across the gap, and sits inside the closure. In main, the name `v` goes slate, with nothing beside it. The gap has a one-way notch, so the value can't slide back.
- The output line prints in green. End state: the value on the orange side.

**S4.4: Move, then drop** *(pause beat)*
- The other program, the one that drops `v`, still doesn't compile. Does adding `move` fix that one as well?
- 4 s.
- No. Now `v` has moved into the thread, so main has nothing left to drop. You get a different error for the same mistake: use of moved value. `move` changes who owns `v`. It doesn't let you break the rules about owning it.
- *On screen:* the `move_drop` program; then the E0382 message, *output trimmed*.

*Animation, slide S4-4*
- The program with `move` in place and `drop(v)` after it. Stillness: the question and the ring.
- On "nothing left to drop", a hook on main's side is shown with the name `v` over it and nothing on it. The `drop(v)` line reaches for it and closes on air.
- The message card writes its three labels in the order things happened, each joined to its line: *move occurs because*, *value moved into closure here*, *value used here after move*. End state: the code and its three labels.

## S5. A channel (~2.1 min) *[pp. 297–299]*

**S5.1: Don't share it, send it**
- Threads that work together need to pass things to each other. One safe way is to send messages. People who write Go have a saying for it: don't communicate by sharing memory; share memory by communicating. In other words, don't let two threads reach for the same thing. Hand it over. The tool for that is a channel, and it's a good name: think of a river. What you put in upstream comes out downstream.
- *On screen:* the river, with *upstream* and *downstream*.

*Animation, slide S5-1*
- The timber river from above, hills at the left, a sawmill at the mouth on the right. First full view of this world. The water is still.
- On "a river", the surface starts to move: `uvTranslate` (its only use) slides the water's pattern steadily one way, left to right. Everything that floats from here on goes with it.
- On "what you put in", one log is rolled in from the bank on the left. It isn't pushed. It drifts past the middle of the frame at the water's own speed and comes to rest at the mill. End state: the river running, the log downstream, the left bank empty.

**S5.2: Two ends**
- `mpsc::channel` makes one, and returns its two ends: a transmitter, where things go in, and a receiver, where they come out. By habit they're called `tx` and `rx`. The letters m-p-s-c stand for multiple producer, single consumer: many ends can send, but only one receives. On its own this line doesn't compile yet, because nobody has said what kind of thing will travel down it.
- *On screen:* `let (tx, rx) = mpsc::channel();`; the E0282 line ``cannot infer type of the type parameter `T` ``, *output trimmed*.

*Animation, slide S5-2*
- The river is redrawn as an ink map: one line from hills to mouth. On "two ends", a flag is planted at each, `tx` in the hills and `rx` at the mill.
- On "many ends can send", three fainter streams are sketched in, running down into the one river, and only one mouth. They're dashed: possible, not there yet.
- On "what kind of thing", a depth board on the bank reads `T = ?` and the compiler's line appears beside it. End state: the map, two flags, the unanswered board.

**S5.3: Send**
- Move the transmitter into a new thread, so that thread owns it, and call `send`. Now the compiler knows this channel carries strings. `send` returns a `Result`, because it can fail: if the receiver is gone, there's nowhere to send to. And that's not just theory. Run only this half and, every so often, it panics. Main had nothing else to do, so it ended, and took the receiver with it.
- *On screen:* the `send_only` program; *1,000 runs on one laptop: 328 panicked with `SendError { .. }`*.

*Animation, slide S5-3*
- The orange crew stands at the `tx` flag with a log branded `"hi"`. On "carries strings", the depth board turns from `T = ?` to `T = String`.
- On "`send`", the log goes in, and `Ok(())` comes back along the bank as a small green mark.
- On "nowhere to send to", the same again, but this time the mill has shut: its gate is down across the mouth. The log rests against the gate, and what comes back is red, `Err(SendError { .. })`. End state: the two attempts one above the other, open mouth and closed, and the count.

**S5.4: Receive**
- At the other end, main calls `recv`, short for receive. If nothing has arrived, main waits, blocked, until something does. Then it gets the value, wrapped in a `Result`. `Got: hi`. If every transmitter is gone, and nothing is left in the channel, `recv` returns an error instead, to say that no more is coming.
- *On screen:* the `recv` program; `Got: hi`.

*Animation, slide S5-4*
- Inside the mill: the saw is stopped, the sawyer sits with folded arms, and the light is low. In the code beside it, main's mark at `rx.recv()` is two upright bars.
- On "until something does", the log reaches the intake. `zoomBlur` (its only use) rushes the frame in on it for about ten frames and clears. The lights are up and the sawyer, a plain silhouette like the crews, is standing at the intake.
- `"hi"` leaves the log's brand and lands in `received`, and `Got: hi` prints. End state: the mill at work, main's mark a triangle again.

**S5.5: Or just have a look**
- If main has other work, it needn't wait. `try_recv` returns straight away: a value if there's one there, an error if there isn't. So you can do some work, look, do some more, and look again. The error even tells you which it is: empty for now, or disconnected for good.
- *On screen:* the `try_recv` loop, *for example*, and its four lines of output; `Err(Empty)`, `Err(Disconnected)`.

*Animation, slide S5-5*
- The sawyer sharpens a blade on a whetstone, in even strokes. Every few strokes, a glance over the shoulder at the intake: a thin sight line flicks out and back. The first three times the line finds bare water, and `nothing yet, doing other work` prints, with no break in the strokes.
- The fourth time it finds the log. `Got: hi`.
- On "which it is", the two errors appear as two views of the intake: water running and no log, `Empty`; no water at all, `Disconnected`. End state: the four lines and the two views.

## S6. Sending gives it away (~0.6 min) *[p. 299]*

**S6.1: It isn't yours now**
- After sending `val`, try to print it. The compiler refuses: borrow of moved value. `send` took ownership. The value belongs to whoever receives it.
- *On screen:* the `use_after_send` program; E0382 with its three labels.

*Animation, slide S6-1*
- The bank where the log lay, close up. There's a long dent in the mud in the shape of a log, and over it the name `val`. The log itself is already small, out in the current.
- On "print it", the `println!("val is {val}")` line draws a pointer to the name, and the pointer comes to rest in the empty dent.
- The compiler's three labels land on their lines: *move occurs because*, *value moved here*, *value borrowed here after move*. End state: the dent, the name, the message.

**S6.2: Why that's a kindness**
- It isn't being fussy. Once another thread has the value, it can change it, or throw it away, whenever it likes. If you could still read it here, you might read something half changed, or something that isn't there. This is the same rule you already know from ordinary Rust. Between threads, it's the rule that makes messages safe.
- *On screen:* "one owner at a time" under both ends of the river.

*Animation, slide S6-2*
- Downstream, at the mill, the `"hi"` log goes onto the saw. On "change it", it's cut lengthwise and the brand is split in two. On "throw it away", the offcuts go down the chute.
- The frame is wide enough to show the orange crew upstream at the same time, turned to their next log, with no line to this one. A dotted line (*if it were allowed*) tries to join them, reaches half a brand, and is rubbed out.
- End state: both ends of the river, one owner marked at each, the line gone.

## S7. Many messages (~0.7 min) *[pp. 299–300]*

**S7.1: A loop that waits**
- One message doesn't show much, so send four, with a one-second rest between them. At the other end we don't call `recv` at all. We loop over the receiver, like any other collection. There's no pause in that loop. And still each line comes out a second after the last, because main is waiting for the next message to arrive.
- *On screen:* the `many` program, both loops large; `Got: hi`, `Got: from`, `Got: the`, `Got: thread`.

*Animation, slide S7-1*
- The four output lines lie under a round cover each, like the face of a clock. On "a second after the last", `radialWipe` (its only use) sweeps the covers away one at a time, once round for each second, and a line shows under each.
- The sweep runs at real speed for the first two, with main's mark as two bars in the code beside it, flicking to a triangle for a few frames as each word lands. The last two sweeps run quicker, labelled *shortened*.
- End state: four lines, and main's `for received in rx` lit.

**S7.2: What ends it**
- How does that loop know it's over? Nobody sent a "finished". The new thread ended, and its transmitter was dropped with it. That closed the channel. When the channel is closed and empty, the loop ends. A channel is closed as soon as either side is gone: no sender, or no receiver.
- *On screen:* `for received in rx { … }`, with *ends when every transmitter is gone*.

*Animation, slide S7-2*
- The head of the river, at the `tx` flag. On "was dropped", the orange crew packs up, the flag comes out of the ground, and a gate slides down across the stream behind them.
- The water below the gate runs out, and the dry bed spreads downstream at the speed of the last water. The fourth log rides on the last of it and arrives.
- On "the loop ends", the dry bed reaches the mill, and the saw coasts down to a stop. In the code, main's mark leaves the loop. End state: a dry river and a still saw, the program finished.

## S8. Many senders (~1.1 min) *[pp. 300–301]*

**S8.1: Clone the transmitter**
- Now the multiple producers. To get a second sending end, clone the transmitter. One thread takes the clone, `tx1`. Another thread takes the original. Each has its own four words, and both send to the same receiver.
- *On screen:* `let tx1 = tx.clone();`; the two `thread::spawn` blocks, trimmed to their words and their `send`.

*Animation, slide S8-1*
- The ink map again (callback to S5-2). On "clone", one of the dashed streams is inked in solid, with its own flag, `tx1`, and the orange crew walks to it.
- On "the original", a blue crew takes the flag `tx`. Two crews, two streams, meeting above the mill.
- Each crew's four branded logs are lined up on its bank: *hi, from, the, thread*; *more, messages, for, you*. End state: the map with two streams and one mouth.

**S8.2: Which comes first?**
- Run it, and all eight arrive. Each sender's words are in the right order. How the two sets mix is different from run to run. Change the sleeps and you'll see even more ways. That's what makes threads interesting, and what makes them hard.
- *On screen:* three recorded outputs, tagged *three runs; yours will differ*.

*Animation, slide S8-2*
- The place where the two streams meet, from above. Orange logs come down one side, blue down the other, and they slip into the one channel in whatever gap there is.
- Below the meeting point, three long pens float side by side. On "from run to run", the eight logs fill the first pen in the first run's order, then the second, then the third, each taken from a real recording.
- On "in the right order", the blue logs fade for a moment in all three pens and the orange ones read *hi, from, the, thread* every time; then the other way round. End state: three pens, three mixtures.

**S8.3: One transmitter too many** *(pause beat)*
- A small change. This time we clone twice, one for each thread, and main keeps the original. All eight messages arrive. Does the program end?
- 4 s.
- No. It prints everything and then it just sits there. The loop ends when every transmitter is gone, and there's still one, in main, that nobody uses. Main is waiting for a message that only main could send. Drop it before the loop, and the program ends.
- *On screen:* `let tx2 = tx.clone();`, *for example*; then `drop(tx);`.

*Animation, slide S8-3*
- The map with three streams now: `tx1`, `tx2`, and `tx`, whose bank is empty. Stillness: the question and the ring.
- On "just sits there", the two crews pack up and their gates come down. The third gate stays up. Water still comes down that one stream, with nothing on it, and the saw at the mill keeps turning over nothing.
- On "drop it", `drop(tx);` types in above the loop. The third gate falls, and the saw stops. End state: three closed gates, the program finished.

## S9. Close (~0.5 min) *[p. 297, p. 307]*

**S9.1: Own it, then let it go**
- A new thread runs in no promised order, so wait for it with `join`. Give it what it needs with `move`. When threads have to pass things on, use a channel: the value leaves you and belongs to the one who receives it. That's enough for a chat, or for splitting up a big calculation and collecting the pieces in one place. And if you reach for something you've already sent, you find out when you compile.
- *On screen:* `spawn` · `join` · `move` · `send` · `recv`.

*Animation, slide S9-1*
- The whole river in one frame, at evening. Each word lights where it belongs as it's said: `spawn` at the crews, `join` at the mill's door where someone waits, `move` at a crew's tool chest, `send` at the bank, `recv` at the intake.
- On "collecting the pieces", logs from both streams land at the mill and are stacked into one pile.
- The title's burned log (callback to S0-2) floats through last and stops at the mill. End state: the river, the five words, the log.

---

# PART 2 · *The Key Comes Back* (~11 min)

## S0. Cold open (~0.5 min) *[pp. 303–305]*

**S0.1: Ten threads, plus one each**
- Ten threads, and one number that starts at zero. Each thread adds one to it. How hard can it be? Here's the first try: it doesn't compile. The second try doesn't compile either. The third prints ten. And here's a fourth, that also compiles, and also uses a lock, and prints one. By the end you'll know why each of them did what it did.
- *On screen:* four code cards, small, with their results: `E0382`, `E0277`, `Result: 10`, `Result: 1`.

*Animation, slide S0-1*
- A wooden planting board with ten holes. On "ten threads", ten seeds lie above it, one for each thread.
- The four cards are tried one by one. On the first and second, the board stays covered and the error code stands on the cover. On "prints ten", the ten seeds drop into the ten holes. On "prints one", the board is cleared, and all ten seeds drop into the same hole, one on top of another.
- End state: the four results in a row, and the board with nine empty holes.

**S0.2: Title**
- Title "The Key Comes Back"; subtitle "sharing data between threads in Rust".
- *On screen:* the title card.

*Animation, slide S0-2*
- A corridor of cold rooms, dim and blue. In front, one key hangs at the end of a long cord stretched out of the frame, with the title on its tag.
- The cord's spring takes up. The key is drawn back along the corridor, taps against the plate by its door, swings twice and is still, and the tag has turned to face us. Nothing else moves.

## S1. One value, several threads (~1.2 min) *[pp. 301–302]*

**S1.1: Sending, or sharing**
- A thread is a part of your program that runs alongside the others. One way for threads to work together is to send each other values. Then each value has one owner at a time, and once you've sent it, it isn't yours. The other way is to share: several threads, all using the same piece of memory. That's more like having several owners. It's more work to get right, because the owners have to be kept out of each other's way.
- *On screen:* *send: one owner at a time*; *share: one value, several owners*.

*Animation, slide S1-1*
- Left half: a seed jar passes over a counter from a cream keeper to an orange one. The cream keeper's hands are empty.
- On "the other way", the right half lights: the jar stands on a shelf and doesn't move at all. Three keepers come to it, from three sides, and each puts a hand out.
- On "out of each other's way", the three hands stop short of the jar and of one another. End state: the two halves, one jar that travelled and one that didn't.

**S1.2: Mutual exclusion**
- The tool for this is a mutex, short for mutual exclusion. It lets one thread at a time get at the data. A thread that wants it has to ask for the lock. If somebody else has the lock, the thread waits. When they've finished, the next one gets its turn.
- *On screen:* *mutex = mutual exclusion*; one cold room, one key.

*Animation, slide S1-2*
- One door, with the key on its plate and its cord. First view of the recurring room: glass panel in the door, jar on the shelf inside.
- The orange keeper takes the key and goes in, and the cord runs under the door after it. On "waits", the blue keeper arrives, finds only an empty plate and a taut cord, and stops there.
- On "the next one", the key is back on its plate, and blue takes it. End state: blue inside, the plate empty again.

**S1.3: Two rules people forget**
- Mutexes have a bad name, because in many languages there are two rules you have to remember. Take the lock before you touch the data. And give it back when you've finished. Forget the first, and two threads are in there at once. Forget the second, and everybody else waits for ever. Rust doesn't ask you to remember either of them.
- *On screen:* the two rules.

*Animation, slide S1-3*
- An ordinary store room (*illustration*), with the two rules on a printed notice taped beside a plain hook. The door has no latch.
- On "forget the first", a keeper walks straight past the notice and through the door, where another is already working. On "forget the second", a keeper leaves with the key in a coat pocket and walks out of the frame, and the queue at the hook gets longer.
- On "Rust doesn't ask you", the notice comes off the wall. Behind it are the two things that will do its job: a door with a real lock, and the spring cord. End state: the door and the cord, no notice.

## S2. `Mutex<T>` (~1.9 min) *[pp. 302–303]*

**S2.1: The data is inside**
- Start with one thread and one mutex. `Mutex::new(5)` puts the five inside. So `m` isn't a number. It's a mutex that holds a number. If you forget the lock and try to add one to it, that's just a type error. The first rule isn't something to remember any more.
- *On screen:* `let m = Mutex::new(5);`, *type: `Mutex<i32>`*; ``cannot add `{integer}` to `std::sync::Mutex<{integer}>` ``, *for example*, *output trimmed*.

*Animation, slide S2-1*
- A jar with the number 5 on it is set on the shelf, and the door closes on it. `m` is lettered on the door, not on the jar.
- On "add one to it", a loose seed marked `+ 1` is thrown at the jar. It hits the glass panel with a tick and drops on the corridor floor, where the compiler's line types out beside it.
- End state: the jar still 5 behind the glass, the seed on the floor, the type on the door.

**S2.2: Ask for the lock**
- To get in, call `lock`. If another thread has it, this call waits until it's your turn. What you get back is called a guard, here named `num`, and you use it like a mutable reference to the data: star `num` equals six.
- *On screen:* `let mut num = m.lock().unwrap();` and `*num = 6;`.

*Animation, slide S2-2*
- In front of the closed door. On "call `lock`", the key leaves its plate and turns. `irisWipe` (its only use) opens the room from the keyhole outward, a round opening that grows until we're standing inside, in the warm light.
- The key is in hand, its cord leading back out of the door. On it is the name `num`.
- On "equals six", the label on the jar is changed from 5 to 6. End state: inside the room, jar 6, the cord taut.

**S2.3: It gives itself back**
- Now the second rule, giving it back. There's no unlock line here. Look at the closing brace. That's where `num` goes out of scope, so the guard is dropped, and dropping the guard releases the lock. You can't forget, because you don't do it. After that we can print the mutex, and there's the six.
- *On screen:* the whole `mutex` program, the inner braces lit; `m = Mutex { data: 6, poisoned: false, .. }`.

*Animation, slide S2-3*
- The code card at the left, the door at the right. The running mark moves down through the inner block, and while it's in there, the cord is stretched tight from the plate to the key.
- On "the closing brace", the mark steps onto `}`. The spring takes up, the cord runs in, and the key snaps back onto its plate with a small bounce. Nobody is holding it: the hand has simply opened.
- The `println!` line runs and the output prints. End state: key on the plate, the brace lit, the six.

**S2.4: Looking in while it's locked** *(pause beat)*
- Take those inner braces away. Now `num` is still alive when we print the mutex. What does it print for the data?
- 4 s.
- Not six. It prints "locked". Printing a mutex doesn't wait for the lock. Somebody has the key, so it tells you that and moves on. The lock is held for as long as the guard lives, so the braces weren't decoration.
- *On screen:* the program without the braces, *for example*; then `m = Mutex { data: "<locked>", poisoned: false, .. }`.

*Animation, slide S2-4*
- The two braces are lifted out of the code and the lines close up. Stillness: the question and the ring.
- On "locked", the corridor's security monitor fades up, `scanlines` (its only use) over its small grey picture: the door, the empty plate, the taut cord. The jar can't be made out. Across the bottom of the picture runs `data: "<locked>"`.
- On "as long as the guard lives", a bracket runs down the code from `let mut num` to `main`'s last brace. End state: the monitor, the bracket.

**S2.5: Why the unwrap?**
- `lock` returns a `Result`, so what can go wrong? One thing: another thread panicked while it was holding the lock. The data might be half changed, so the mutex is marked as poisoned, and from then on `lock` returns an error. With `unwrap`, this thread panics too, and that's often what you want. The value isn't lost. It's inside the error, if you decide that you can trust it.
- *On screen:* the `poisoned` case, *for example*: `Err, and inside it: 5`; ``called `Result::unwrap()` on an `Err` value: PoisonError { .. }``.

*Animation, slide S2-5*
- A keeper inside the room drops the tray, and falls out of the picture: the thread has panicked. The cord pulls the key home as always.
- On "marked as poisoned", `tint` (its only use) washes the room behind the glass a sour yellow-green, and it stays that way. The jar on the shelf still says 5.
- On "returns an error", the next keeper turns the key and gets the guard in a sealed bag marked `Err`. On "inside the error", the 5 is readable through the bag. End state: the tinted room, the bag.

## S3. Ten threads, one counter (~2.1 min) *[pp. 303–306]*

**S3.1: The first try**
- Back to the counter. Put a zero in a mutex. Start ten threads in a loop, and each of them locks it and adds one. Keep the ten handles, wait for them all, and print. The compiler stops us: `counter` was moved, in the previous iteration of the loop. The first thread took it. There's nothing left for the second.
- *On screen:* the `counter_move` program, its loop large; ``value moved into closure here, in previous iteration of loop``, *output trimmed*.

*Animation, slide S3-1*
- The loop's body is opened out into its first two turns, one above the other, tagged *illustration*. Both contain `move || { counter … }`.
- On "the first thread took it", the token `counter`, with the whole little room on it, slides from `let counter` into turn one, and the brackets of that closure close round it.
- On "nothing left", turn two's `counter` is a blank slot, and the compiler's arrow runs from it up to turn one. Turns three to ten are ticked off as a column of blank slots. End state: one full slot, nine blank, the message.

**S3.2: Share the ownership?**
- We need one value with several owners. In ordinary Rust that's `Rc`, the reference-counted pointer. Wrap the mutex in an `Rc`, and give each thread a clone. A new error, and a long one. Most of it you can skip. Two lines matter: `Rc` of `Mutex` cannot be sent between threads safely; and the reason, the trait `Send` is not implemented.
- *On screen:* the changed lines, `Rc::new(Mutex::new(0))` and `Rc::clone(&counter)`; the whole E0277 message.

*Animation, slide S3-2*
- The full message prints down the right side, all its lines, too long to read at a glance: that's the point.
- On "two lines matter", a dark card with two slots cut in it slides down over the message and stops. Only two lines show through, at full brightness: `` `Rc<std::sync::Mutex<i32>>` cannot be sent between threads safely`` and ``the trait `Send` is not implemented``.
- End state: the card in place, the two lines, and a rule from the second to `Rc::clone(&counter)`.

**S3.3: What's wrong with `Rc`**
- Why not? `Rc` keeps a count of its owners. A clone adds one, a drop takes one away, and at zero the value is thrown out. But it does that in the plain way, with nothing to stop two threads changing the count at once. One change could get lost. Then the count is wrong, and the value might never be freed, or it might be freed while someone's still using it. So the compiler won't let an `Rc` cross.
- *On screen:* *owners: 2*; tagged *what could happen; Rust refuses this*.

*Animation, slide S3-3*
- The jar has a numbered brass wheel on its lid, turned by one small lever: *owners*. It reads 1. A keeper takes a share and pulls the lever: 2.
- On "at once", two keepers pull the same lever in the same moment. The wheel turns by one notch. It reads 3, and four hands are on the jar.
- On "still using it", hands leave one at a time, 2, 1, 0, and at 0 the shelf tips the jar out, with the fourth hand still on it. End state: the wheel at 0, one hand on nothing.

**S3.4: `Arc`**
- What we need is an `Rc` whose count is safe between threads. That's `Arc`. The A is for atomic: each change to the count happens as one step that can't be divided, so none get lost. You use it exactly like `Rc`, so we only change three places. Then why isn't everything atomic? Because it costs a little, every time, and a program with one thread shouldn't have to pay for it.
- *On screen:* the same program, its `use` line, `Arc::new` and `Arc::clone`.

*Animation, slide S3-4*
- The whole program, dimmed except for the three places where it says `Rc`. On "three places", the two `use` lines fold into one, `use std::sync::{Arc, Mutex};`. Then the letter A is set in front of `Rc::new` and `Rc::clone`, like a piece of type, and each line closes up around it. Nothing else in the code moves.
- On "can't be divided", the brass wheel from the last slide returns (callback) with a different lever: two keepers pull together, and the wheel turns a notch, clicks, and turns another.
- On "it costs", a small meter next to the wheel ticks at each turn (*illustration*). End state: three `Arc`s, the wheel at 4.

**S3.5: Ten**
- And it prints ten, every time. Each thread locks, adds one, and lets go. The same shape works for real jobs: split a calculation into parts, give each thread a part, and let each add its piece to the total. If all you need is a plain number, there are atomic number types that are simpler than a mutex. We used a number to keep the example small.
- *On screen:* `Result: 10`; tagged *200 runs, 200 times 10*.

*Animation, slide S3-5*
- The corridor from above, ten keepers along it, one door. The key goes out and back ten times, quicker and quicker, the cord never out for two at once. At each return, a seed drops into the next hole of the planting board (callback to S0-1).
- On "a part", the ten seeds are replaced by ten pieces of a bar, each dropped in by its thread, until the bar is whole: *total*.
- End state: the full board, `Result: 10`.

## S4. What the compiler can't check (~2.2 min) *[p. 306]*

**S4.1: Look, let go, write** *(pause beat)*
- Now that fourth program. Each thread locks the mutex, reads the number, and lets go. It waits a moment. Then it locks again and writes back the number it saw, plus one. Ten threads, all starting together. What does it print?
- 4 s.
- One. All ten read zero before anyone wrote. Then all ten wrote one. Every read was locked, and every write was locked. The gap between them wasn't. That's a race condition, and it compiles. Take out the wait and it's worse, in a way: it usually prints ten.
- *On screen:* the three lines of the closure in `counter_gap`, *for example*; `Result: 1`; *without the wait, 1,000 runs on one laptop: 10 in 981, fewer in 19*.

*Animation, slide S4-1*
- The three lines of code, with the gap between the two `lock` lines standing in deep shadow. Stillness: the question and the ring.
- On "all ten read zero", ten slips marked `seen = 0` are carried out through the door, one after another. On "the gap between them", `shadowsHighlights` (its only use) lifts the shadow between the two lines, and all ten keepers are in there, each holding a slip that says 0.
- They go back in one by one, and each puts the same label on the jar: 1, over 1, over 1. End state: the lit gap, the jar at 1, the count of 1,000 runs.

**S4.2: One visit**
- The fix is to do it in one visit. Keep the guard while you read, and while you write. That's what `*num += 1` did: one lock, held for both. So a lock doesn't make your program right. It makes sure one thread at a time is inside. What has to happen together is for you to decide.
- *On screen:* the two versions of the closure side by side.

*Animation, slide S4-2*
- Beside each version, a cord is drawn down the gutter, from the line where the guard is made to the line where it goes. On the left there are two short cords with bare gutter between them. On the right there's one cord over both steps.
- On "in one visit", the left version's two cords are pulled towards each other until they meet and join, and the code between them closes up into `*num += 1;`.
- End state: both versions the same, one cord each.

**S4.3: Each waiting for the other**
- Here's the other thing. Two locks, wheat and barley. The first thread takes wheat, and then wants barley. The second takes barley, and then wants wheat. Each is holding what the other one needs, and neither will let go. That's a deadlock. No error and no panic. The program just stops, and never ends.
- *On screen:* the two threads' lock lines from `deadlock`, *for example*; the terminal: `first has wheat, wants barley`, `second has barley, wants wheat`, and nothing after.

*Animation, slide S4-3*
- Two doors facing each other across the corridor, *wheat* and *barley*. Orange takes one key and blue the other, in the same moment, and each turns and walks to the opposite door. The two cords cross in the middle.
- Each finds an empty plate. Both cords are at full stretch. They stand.
- On "never ends", `venetianBlinds` (its only use) closes over both halves of the picture, slat by slat, like a building shut for the night, with the two still standing there. The terminal's cursor goes on blinking under the second line. End state: closed slats, crossed cords, the cursor.

**S4.4: Agree on an order**
- The usual cure is simple: everyone takes the locks in the same order. Wheat first, then barley, always. Now the second thread waits at the first door, holding nothing, and the first one can finish. The compiler won't check that for you.
- *On screen:* the second thread's two lines swapped; the output ending in `done`.

*Animation, slide S4-4*
- In the code, the second thread's two `lock` lines trade places. On the corridor floor a painted 1 appears before the wheat door and a 2 before the barley door.
- Orange takes the first key, then the second. Blue stands at door 1 with empty hands. Orange finishes, both cords run home, and blue goes 1, then 2.
- End state: both keys on their plates, the numbers on the floor, `done`.

**S4.5: The same pair again**
- You may know the pair `Rc` and `RefCell`: several owners, and a way to change what's inside even though the outside isn't mutable. `Arc` and `Mutex` are the same pair, for threads. Our `counter` was never `mut`, and we still changed the number. That's called interior mutability. And each pair leaves you one thing to watch. With `Rc`, it's owners that point at each other in a ring, so nothing is ever freed. With a mutex, it's deadlock.
- *On screen:* a two-row table: *one thread: `Rc<RefCell<T>>`; watch for: cycles*, *several threads: `Arc<Mutex<T>>`; watch for: deadlocks*.

*Animation, slide S4-5*
- Two seed packets lie side by side, printed to the same layout: the name at the top, *shares ownership* on the first line, *changes what's inside* on the second, and a small warning at the foot.
- The left fills in first: `Rc`, `RefCell`. Then, line by line, level with it, the right: `Arc`, `Mutex`. A straight edge slides down across both and shows that the lines match.
- On "one thing to watch", the two warnings print: a ring of two arrows, and two crossed cords (callback to S4-3). End state: the two packets.

## S5. `Send` and `Sync` (~2.1 min) *[pp. 306–307]*

**S5.1: Two words the language knows**
- Nearly everything so far came from the standard library: threads, channels, mutexes. Anyone could write their own, and people do. Only two ideas are built into the language itself, the traits `Send` and `Sync`. They're marker traits. They have no methods. They just say something about a type, so that the compiler can check it.
- *On screen:* *library: `thread`, `mpsc`, `Mutex`, `Arc`*; *language: `Send`, `Sync`*.

*Animation, slide S5-1*
- Two shelves. On the upper one, labelled *library*, stand the tools, and on "write their own", one slides out and a home-made one slides in.
- The lower shelf is part of the wall, labelled *language*, with two plain tags on it. On "no methods", each tag is turned over to show its back, and the back is blank.
- End state: the two shelves, the two tags face up again.

**S5.2: `Send`: it can move**
- `Send` means that a value of this type can be handed over to another thread, for good. Almost every type is `Send`. `Rc` isn't, and you've seen why. Raw pointers aren't either. This is what stopped our second try. `spawn` only accepts a closure that's `Send`, and ours had an `Rc` in it. Change it to `Arc`, and it passes.
- *On screen:* *`T: Send`: ownership can move to another thread*; `i32`, `String`, `Vec<T>` pass, `Rc<T>` and `*const T` don't.

*Animation, slide S5-2*
- A wall between two cold rooms, cream's and orange's, with a pass-through hatch in it, its frame lettered `Send`. Jars come up to it from the left, one by one.
- `i32`, `String` and `Vec` go through and are lifted out on the other side: they've changed hands. On "`Rc` isn't", the hatch stays shut, and the jar is seen to have a thread of twine tied to another jar back on the cream side. The raw pointer follows, and stays too.
- On "change it to `Arc`", an `Arc` jar goes up and through, twine and all. End state: what got through on the right, what didn't on the left.

**S5.3: `Sync`: it can be seen from two sides**
- `Sync` means that several threads may hold a reference to the same value. To put it exactly: a type is `Sync` if a shared reference to it is `Send`. Plain numbers are `Sync`. A mutex is too, and that's what it's for. `Cell` and `RefCell` aren't. A `RefCell` counts its borrowers while the program runs, and that count isn't safe between threads, just like the count in `Rc`.
- *On screen:* *`T: Sync`: `&T` can go to another thread*; `i32`, `Mutex<T>` pass; `Cell<T>`, `RefCell<T>`, `Rc<T>` don't.

*Animation, slide S5-3*
- The jar stays where it is this time. On "a reference", the view of the shelf through the glass is lifted off as a flat picture, carried into the orange room, and fitted onto a slanted frame on the desk there with `cornerPin` (its only use): its four corners land one by one, and the picture lies in perspective. The jar hasn't moved; there are two views of it.
- `i32` and then `Mutex` show steadily in both views. On "`RefCell`", a borrow count on the jar changes on the cream side, and the picture on the orange desk still shows the old count. The frame rejects the picture and it slides off.
- End state: the pinned view of the `Mutex`, and the three rejected pictures beside the desk.

**S5.4: An `Arc` around a `RefCell`** *(pause beat)*
- So here's a question. `Arc` is the one made for threads. Put a `RefCell` inside an `Arc`, and move it into a new thread. Does it compile?
- 4 s.
- No. An `Arc` gives every owner a shared reference to what's inside. So what's inside has to be `Sync`, and `RefCell` isn't. `Arc` protects its own count. It doesn't protect your data. That's the job of the mutex.
- *On screen:* `Arc<RefCell<i32>>`, *for example*; then `` `RefCell<i32>` cannot be shared between threads safely``, and ``required for `Arc<RefCell<i32>>` to implement `Send` ``.

*Animation, slide S5-4*
- The type `Arc<RefCell<i32>>` is drawn as three shells, one inside another. Stillness: the question and the ring.
- On "what's inside has to be", the check starts at the middle: `i32` lights green, then the `RefCell` shell round it turns red. The red spreads outward by itself, to the `Arc`, then to the closure's bracket around that, and stops at `spawn`.
- The compiler's lines write beside the shells they speak about, the inner first. On "the job of the mutex", the middle shell is swapped for `Mutex`, and green runs outward the same way. End state: the green shells, the message dimmed.

**S5.5: You get them for free**
- You hardly ever write these yourself. If every field of your struct is `Send`, the struct is `Send`. The same goes for `Sync`. Add one field that isn't, and the whole struct isn't, without you saying anything. You can claim them by hand, but only with unsafe code, and then the promise is yours to keep. The compiler can't check it.
- *On screen:* `struct Packet { name: String, count: u32 }`, then `struct Tagged { packet: Packet, tag: Rc<str> }`, *for example*; ``within `Tagged`, the trait `Send` is not implemented for `Rc<str>` ``.

*Animation, slide S5-5*
- A paper seed packet with its contents printed as a list: `name`, `count`. A magnifier isn't needed: each field simply gets a green dot, and when the last one has its dot, the packet's corner turns green.
- On "one field that isn't", a second packet, `Tagged`, is laid beside it: `packet: Packet` with a green dot, then `tag: Rc<str>` with a red dot. The corner goes red, though nothing else on the packet has changed, and the compiler's line draws from the corner straight down to that field.
- On "by hand", a pen writes `unsafe impl Send for …` along the edge, and where the compiler's mark would be there's a blank for a signature. End state: the red packet and the unsigned line.

## S6. Close (~0.9 min) *[p. 307]*

**S6.1: What you're promised, and what you're not**
- So what do you get, once it compiles? No data races: two threads can't be in the same data at the same moment while one of them is changing it. And no reference to something that's gone. Those bugs can't be in safe Rust code. What you don't get is a promise that your program is right. The order things happen in, the gap between two locks, two locks taken in different orders: those are still yours.
- *On screen:* two short columns: *checked when you compile*: *data races*, *dangling references*; *still yours*: *order*, *gaps*, *deadlocks*.

*Animation, slide S6-1*
- A floor plan of the vault, half lit. On "what do you get", the lamps come on over the left half, and *data races* and *dangling references* stand there behind locked glass.
- On "what you don't get", the right half stays in plain working light, with three open spots, each marked by its own small picture from before: the mixed order, the two cords with a gap (callback to S4-2), the crossed cords (callback to S4-3).
- End state: the plan, both halves named.

**S6.2: The key comes back**
- A mutex keeps the value inside, so you can't reach it without the lock. The guard gives the lock back when it goes. `Arc` lets every thread own the mutex. `Send` and `Sync` let the compiler say no. That's what the standard library has. For bigger jobs, look at what others have built: libraries for this move faster than the language does.
- *On screen:* `Arc<Mutex<T>>`, with its three parts named: *every thread owns it*, *one at a time*, *your data*.

*Animation, slide S6-2*
- The type writes itself large, and the picture builds outward from its middle as each part is named: the jar for `T`, the room with its key for `Mutex`, and ten keepers with a hand on the room's door frame for `Arc`.
- On "when it goes", the last keeper walks off down the corridor, and the cord draws the key home behind them, with the tag from the title on it (callback to S0-2).
- The corridor lights go out one by one, and the last one leaves the key lit. End state: the key on its plate.

---

## Appendix A: Corrections and checks (rustc 1.98.1, edition 2024)
1. **"No one would ever be able to get the lock" (p. 302) isn't right.** When a thread panics while holding a mutex, the lock *is* released, and the mutex is marked poisoned. Every later `lock()` returns an `Err`, and the guard is inside that error. Checked in `poisoned`: `Err, and inside it: 5`. S2.5 says this. The advice to `unwrap` stands.
2. **"You can't get locking and unlocking wrong" (p. 302) is too strong,** and so is the summary's "without the kinds of hard-to-track-down bugs common in other languages" (p. 307). The source itself goes on to warn about deadlocks. Two checked programs compile and go wrong: `counter_gap` (a race condition: `Result: 1`) and `deadlock` (never ends). S1.3 limits the claim to the two rules; S4 and S6.1 say what isn't covered. "Data race" is used only for unsynchronised access to the same memory, which safe Rust does rule out.
3. **The half-finished channel program (p. 298) can panic.** The source shows it as a step and doesn't run it. `main` has nothing left to do, so `rx` may be dropped before the thread sends. 1,000 runs: 328 panicked on `SendError { .. }`, 672 were silent. S5.3 uses it, because it shows exactly why `send` returns a `Result`.
4. **"When the transmitter closes, recv will return an error" (p. 298)** leaves out that messages already sent still arrive first. `tx_gone`: `Ok(1)`, then `Err(RecvError)`. S5.4 and S7.2 say "gone, and nothing left".
5. **`Arc<T>` is `Send` only if `T` is both `Send` and `Sync`.** The source says simply that `Arc<T>` implements `Send` (p. 306). S5.4's pause is built on the difference, checked in `arc_refcell`.
6. **Message differences from the print,** shown as today's:
   - types are written in full where names could clash: `std::sync::Mutex<i32>`, so the second error reads `` `Rc<std::sync::Mutex<i32>>` cannot be sent…``;
   - the sent-value error points at `val` itself (10:27, three carets); the print has 10:26 and five;
   - the moved-in-a-loop error underlines `move ||` with dashes, where the print has carets;
   - `move_drop` adds `help: consider cloning the value before moving it into the closure`;
   - `borrow_drop` now gives a second error as well, E0505. Only E0373 is shown.
   - Paths into the standard library (`/rustc/48a2…/library/std/…`) are trimmed, with the label *output trimmed*.
7. **Line numbers match** the print in every case, with the blank lines that the PDF drops restored.
8. **A locked mutex prints `data: "<locked>"`,** with quotation marks (`mutex_locked`). The source doesn't show this.
9. **Programs whose output changes between runs** (`spawn`, `join`, `two_tx`, `tx_kept`, `tx_kept_fixed`, `send_only`, `counter_gap_fast`, `deadlock_fixed`) aren't compared line by line. `check.py` runs them up to 20 times and checks what must always hold, such as "each sender's four words in order". What it checks is written in each expected file. The on-screen runs are in `check/samples/`.
10. **Counts over many runs** were measured on one Apple-silicon laptop on 2026-12-17. They're examples, not rules; every one is labelled on screen:
    - `spawn`, 1,000 runs: 5 lines in 782, 4 in 218; main printed first in 998; the last line cut short in 40;
    - `join`, 200 runs: 6 different orders, always all 13 lines;
    - `send_only`, 1,000 runs: 328 panics;
    - `two_tx`, 40 runs: 11 different orders;
    - `counter_arc`, 200 of 200 gave 10; `counter_gap`, 100 of 100 gave 1; `counter_gap_fast`, 1,000 runs: 10 in 981, 9 in 14, 8 in 5.
11. **`tx_kept` and `deadlock` never end.** The checker stops them after 8 and 3 seconds and records "still running".
12. **`Nothing even promises that it gets to start` (S2.3)** is the source's point (p. 293). It wasn't seen in the 1,000 runs, so it's said as what's allowed and no count is given.
13. **Not compiled:** the two-turn view of the loop in S3-1 and the `unsafe impl` line in S5-5 (drawn, *illustration*). `String` and `Vec<T>` in S5.2 are passed by `spawn` and by the `marker_auto` case through `Packet` and `move`.

## Appendix B: Pronunciation (ElevenLabs)
- `thread::spawn` "thread spawn"; `JoinHandle` "join handle"; `move ||` "move"; `drop(v)` "drop V"; `v` "V".
- `mpsc` "M-P-S-C"; `mpsc::channel` "M-P-S-C channel"; `tx` "T-X"; `rx` "R-X"; `tx1` "T-X one"; `tx2` "T-X two".
- `recv` "re-seev", the first time with "short for receive"; `try_recv` "try receive"; `Got: hi` "got, hi".
- `Mutex` "mew-tex"; `Mutex<i32>` "mutex of I thirty-two"; `Mutex::new(5)` "mutex new, five"; `num` "num", rhymes with "some"; `*num = 6` "star num equals six"; `*num += 1` "star num plus equals one".
- `<locked>` "locked"; `Rc` "R-C"; `Arc` "arc"; `Rc<Mutex>` "R-C of mutex"; `RefCell` "ref cell"; `counter` as written.
- `Send` and `Sync`: "send" and "sink" (the same sound as *synchronise*). Check that "sync" isn't read as letters.
- `unsafe impl`: not spoken. The voice turns an opening "Impl" into "impulse", so the narration says "by hand" and "unsafe code".
- E0373 and the other codes are shown, not read. In Part 2 S0.1 the codes stay silent.
- "live", "lives", "alive" for a guard: "lives" as in "he lives", not "many lives".

## Appendix C: Build plan
- **Projects:** two Remotion projects, `part1/video` and `part2/video`, from the kit in `products/too-much-in-main/part2/video` (`rustkit.tsx`, `palette.ts`, the current `meta.mjs`).
- **New shared component:** the running mark (triangle and bars) in the gutter of a Rust code card, driven by `rustGeom` so it sits exactly beside a line; and the thread-colour tab on terminal lines.
- **Part 1 components:** the river from above (hills, banks, mill, current), the ink map version of it, the log with its branded end, the gate, the mill interior, the two-handled saw, the split tally stick.
- **Part 2 components:** the cold room (door, glass, shelf, jar with a changeable label), the key with its spring cord, the corridor in front and top views, keepers as coated silhouettes, the planting board, the brass wheel.
  - The cord is the part that matters most: a path from plate to key, with slack when the key's home and straight when it's out, and an overshoot when it runs in. Draw it once, well, and use the same one everywhere.
- **Effect notes:**
  - `uvTranslate` and `xyTranslate` shift the picture and don't wrap. Give the water a texture at least twice as wide as the river and mask it to the banks, or the shift will run out of picture.
  - `pixelDissolve` acts on the vector's block only; the arrow is on a layer above.
  - `irisWipe` with many points (24 or more) reads as round; its centre is the keyhole in normalised coordinates.
  - `tint` acts on the room behind the glass. Keep the jar's number readable: amount about 0.35.
  - `shadowsHighlights` can only lift what's already in the picture, so the ten keepers must be drawn in the shadow at low brightness from the start. Check that they really can't be made out during the countdown.
  - `scanlines` goes on the small monitor only, never over the code.
  - `zoomBlur` is over in about ten frames, before `Got: hi` has to be read.
- **Values:** every output and message comes from `check/expected/*.txt` or `check/samples/*.txt`. Nothing is typed by hand.
- **Countdowns:** in S8-3 (Part 1) the river's water stands still during the ring. In S4-1 (Part 2) so do the keepers.

## Appendix D: Decisions and cuts
1. **Split in two:** threads and channels, then shared state with `Send` and `Sync`. Each has one idea at its centre (giving a value away; borrowing it under a lock), and each stands alone. The comparison of the two ways is made once, at the start of Part 2.
2. **Cut from the source:** Erlang as an example of a language with one approach; the conference microphone metaphor (the room and key do its work); the note on destructuring in `let`; the sentence that actors are another form of message passing.
3. **The Go saying** is kept, as "people who write Go have a saying", and put in plain words straight after.
4. **The rubber duck** becomes a log. The river is the source's own image and is kept.
5. **Added** *(for example)*: `tx_kept`, the commonest mistake with several senders; `counter_gap`, because "use a mutex" doesn't by itself make a sequence of steps safe; a runnable `deadlock` and its fix, which the source leaves as an exercise; `mutex_locked`, `poisoned`, `mutex_plus`, `arc_refcell` and the marker tests.
6. **Scoped threads** aren't in the source and aren't mentioned. S4.1's "the compiler can't tell how long the new thread will run" is true of `thread::spawn`, which is what's on screen.
7. **Atomics** get one sentence and no code.
8. **Overlap with *Share Without Racing*** (Rust Atomics series): `spawn`, `join`, `move`, `Arc`, the guard, poisoning, deadlock-free single locks, `Send` and `Sync` appear in both. The examples here are this source's own; the devices were compared and none repeats. That video doesn't cover channels, join order, several senders, a deadlock or the gap between two locks.
9. **Cuts if long, in order:**
   - Part 1: S1.4; the last two sentences of S5.5; S6.2's first picture.
   - Part 2: S4.5 trimmed to its table; S5.1 folded into S5.2; the last two sentences of S3.5.

   Together they save about 45 seconds per part.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| p. 291 | opening: concurrent and parallel; ownership and types catch concurrency errors; fearless concurrency; many tools, not one | 1·S1.1, 1·S1.3, 1·S1.4 |
| p. 292 | *Using Threads to Run Code Simultaneously*: process, thread, web server; the three kinds of problem; the 1:1 model | 1·S1.1, 1·S1.2, 1·S1.4 |
| pp. 292–293 | *Creating a New Thread with `spawn`*: the two loops; main ending; `sleep`; no fixed turns | 1·S0.1, 1·S2 |
| pp. 293–294 | *Waiting for All Threads to Finish*: `JoinHandle`; blocking; where `join` goes | 1·S3 |
| pp. 294–297 | *Using `move` Closures with Threads*: E0373; `drop(v)`; `move`; E0382; what `move` doesn't do | 1·S4 |
| p. 297 | *Transfer Data Between Threads with Message Passing*: the saying; the river; two halves; closed; `mpsc`; `tx`, `rx`; uses | 1·S5.1, 1·S5.2, 1·S7.2, 1·S9.1 |
| pp. 298–299 | sending one value; `send`'s `Result`; `recv`; `try_recv` | 1·S5.3, 1·S5.4, 1·S5.5 |
| p. 299 | *Transferring Ownership Through Channels* | 1·S6 |
| pp. 299–300 | *Sending Multiple Values*: the receiver as an iterator | 1·S7 |
| pp. 300–301 | *Creating Multiple Producers* | 1·S8.1, 1·S8.2 |
| pp. 301–302 | *Shared-State Concurrency*: single and multiple ownership | 2·S1.1 |
| p. 302 | *Controlling Access with Mutexes*: mutual exclusion; the two rules | 2·S1.2, 2·S1.3 |
| pp. 302–303 | *The API of `Mutex<T>`*: `new`, `lock`, blocking, a holder that panics, the type, the guard's `Deref` and `Drop` | 2·S2 |
| pp. 303–304 | *Shared Access to `Mutex<T>`*: ten threads; E0382 | 2·S0.1, 2·S3.1 |
| pp. 304–305 | *Multiple Ownership with Multiple Threads*: `Rc`; E0277; why `Rc` isn't safe | 2·S3.2, 2·S3.3 |
| pp. 305–306 | *Atomic Reference Counting with `Arc<T>`*: same API; the cost; `Result: 10`; dividing a calculation; atomic types | 2·S3.4, 2·S3.5 |
| p. 306 | *Comparing `RefCell<T>`/`Rc<T>` and `Mutex<T>`/`Arc<T>`*: interior mutability; cycles; deadlocks | 2·S4.3, 2·S4.4, 2·S4.5 |
| p. 306 | *Extensible Concurrency with Send and Sync*: library and language | 2·S5.1 |
| p. 306 | *Transferring Ownership Between Threads*: `Send`; exceptions; composed types | 2·S5.2, 2·S5.5 |
| pp. 306–307 | *Accessing from Multiple Threads*: `Sync`; `&T` is `Send`; `Rc`, `Cell`, `RefCell`, `Mutex` | 2·S5.3, 2·S5.4 |
| p. 307 | *Implementing Send and Sync Manually Is Unsafe* | 2·S5.5 |
| p. 307 | *Summary* | 1·S9, 2·S6 |

## Appendix F: Device ledger

**Part 1:**
- S0-1: tracks joining the same line across three recorded outputs; crossings lit.
- S0-2: the title branded into the end of a log.
- S1-1: one sawyer at two stacks, then two.
- S1-2: a two-handled saw that buckles, stands still, and catches once.
- S1-3: a bug mark drawn back along the rule from *in use* to *compiling*.
- S1-4: ties from thread to thread, one to one.
- S2-1: the running mark (recurring) introduced; a closure lifted from the code.
- S2-2: **`gridlines`**, a beat the two threads don't keep.
- S2-3: nine slots, four never filled.
- S3-1: a split tally stick.
- S3-2: the colour tabs turning solid.
- S3-3: **`xyTranslate`**, four lines leaving the mixture as a block (pause).
- S4-1: two life bars, one with no end.
- S4-2: **`pixelDissolve`** on a dropped vector.
- S4-3: `++++` turning into `move`; the value crossing a one-way gap.
- S4-4: an empty hook named `v` (pause).
- S5-1: **`uvTranslate`**, the river's current.
- S5-2: an ink map with two flags; a depth board reading `T = ?`.
- S5-3: the mouth open, and shut.
- S5-4: **`zoomBlur`**, the log reaching the idle mill.
- S5-5: a whetstone and a glance over the shoulder.
- S6-1: the dent a log leaves in the mud.
- S6-2: the log sawn up downstream.
- S7-1: **`radialWipe`**, one second per line.
- S7-2: a gate at the head of the river; the dry bed travelling down.
- S8-1: a second stream inked in (callback to the map).
- S8-2: two files of logs meeting; three pens.
- S8-3: a third gate left open (pause).
- S9-1: the whole river; callback to the branded log.

**Part 2:**
- S0-1: a planting board: ten seeds in ten holes, then ten in one.
- S0-2: the key drawn home on its cord.
- S1-1: a jar that's passed, and a jar that stays.
- S1-2: one plate, one key, one waiting.
- S1-3: a printed notice replaced by a lock and a cord.
- S2-1: a seed that bounces off the glass.
- S2-2: **`irisWipe`** from the keyhole.
- S2-3: the closing brace lets go of the cord.
- S2-4: **`scanlines`** on the corridor monitor (pause).
- S2-5: **`tint`** on the poisoned room; a guard in a sealed bag.
- S3-1: the loop opened into turns; nine blank slots.
- S3-2: a card with two slots laid over a long message.
- S3-3: a brass wheel that two hands move by one notch.
- S3-4: an A set in front of `Rc`; callback to the wheel.
- S3-5: the key out and back ten times; callback to the planting board.
- S4-1: **`shadowsHighlights`** on the gap between two locks (pause).
- S4-2: two cords in the gutter drawn into one.
- S4-3: crossed cords; **`venetianBlinds`**.
- S4-4: numbers painted on the floor.
- S4-5: two seed packets printed to one layout.
- S5-1: tags with blank backs.
- S5-2: a pass-through hatch.
- S5-3: **`cornerPin`**, a view pinned up on another desk.
- S5-4: red spreading outward through three shells (pause).
- S5-5: a packet whose contents decide the colour of its corner.
- S6-1: a floor plan, half lit.
- S6-2: the type built outward from `T`; callback to the title key.

**Replaced because earlier outlines use them:** a carrier-pigeon loft for channels (*Owned by One*); a single-track railway's token for the mutex (*Every Time Round*); a concertina fold for the long message; a ratchet for the lost count; a chalkboard count, a bathroom dial, a picnic blanket, a shoe rack, stickers and a stair gate (*Share Without Racing*); a vault door as the lock (*Verified Rust* Part 6): the rooms here have plain cold-store doors, and the cord is the device.
