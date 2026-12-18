# Share Without Racing *(working title)*
### Threads in Rust from the ground up: starting them, lending to them, sharing with them, locking, and waiting

*An outline for one video on Chapter 1, "Basics of Rust Concurrency", of `material/Rust-Atomics-and-Locks.pdf`: PDF pp. 13–34 (printed pp. 12–33). Tags like *[p. 14]* are PDF pages, for the builder only. Every program and compiler message was compiled, and run where it compiles, with rustc 1.98.1, edition 2024: `../check/check.py`, cases `c1_*`. Measurements are in `../check/MEASURED.md`.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "chapter", "section", "listing" or a page number, names no people, and promises no sequel. Atomics are introduced only as far as this material needs them: one sentence and one row of a table.
- **Code and output are exact.** Compiler messages are shown as rustc 1.98.1 prints them, cropped to the lines being discussed and labelled *output trimmed*. Anything drawn that isn't real output is labelled *illustration*.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S1.2, S5.2, S7.3), each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, and it moves only while the narration is on it. During a countdown nothing moves but the ring. No device is used twice; the only repeats are the recurring elements below and callbacks named as callbacks.
- **The world is a shared house.** A process is a house with solid outside walls. Its threads are housemates. Memory is the kitchen everybody uses. It is used lightly: where the code explains itself, the code carries the slide.
- **Heavy effects, each used once, for one meaning:**
  - `tvSignalOff`: the whole program going off when `main` returns (S1.2);
  - `longShadows`: the leaked box that never leaves (S3.2);
  - `turbulentDisplace`: a value read while it is being written (S4.1);
  - `radialProgressivePixelate`: undefined behaviour spreading from one line (S4.3);
  - `roughenEdges`: a poisoned mutex (S7.4);
  - `brightness`: a parked thread going dark, and waking (S8.1).

- **Storyboard built 2026-12-17:** 38 scenes, 301 stills, about 19:58. Where the storyboard differs from this outline, see `STORYBOARD_NOTES.md`.

---

## 0. Production frame

- **Target runtime:** about 17.5 min (14,100 characters of narration at about 14 a second). 10 sections, 38 beats. If it must split, the natural cut is after S5: "threads, ownership and borrowing" and "Send, locks and waiting" each stand alone.
- **Audience:** writes single-threaded Rust; knows ownership, borrowing, closures and `Vec`. Has never needed a thread.
- **Thesis:** threads in one program share memory, so the danger is one thread changing something while another looks at it. Rust makes that impossible in safe code. You choose how to share (move it, lend it for a while, count its owners, or put it behind a lock), and the compiler checks the choice.
- **One-line answer:** one writer or many readers, across threads too, and the compiler holds you to it.

**Terminology** (say each once, where it first appears): process; thread; main thread; spawn; join, join handle; `'static`; scoped thread; leak; reference counting, `Rc`, `Arc`; data race; undefined behaviour; unsound; shared and exclusive reference; interior mutability; `Send`, `Sync`, auto trait; mutex, guard; poisoned; reader-writer lock; writer starvation; park, unpark; spurious wake-up; condition variable.

**Palette and roles** (the Rust series' kit): ground #16181d, panel #1f232b, text #f3efe6. Keywords violet, types and traits teal, values gold, functions blue, compiler errors red, successful runs green. **Threads:** main is cream #f3efe6, thread A orange #e08a5b, thread B blue #6aa9ff, others slate #9aa3b5. A thread's colour never changes.

**Recurring elements:**
1. the Rust code card;
2. the terminal card;
3. the compiler message card;
4. **thread lanes:** one horizontal track per thread, time running left to right;
5. the countdown ring.

### Pause beats (4 s each)
1. **S1.2:** `main` spawns two threads that each print two lines. Why does the output stop mid-sentence? *(`main` returned, and returning from `main` ends the whole program.)*
2. **S5.2:** the parameters are now two `&Cell<i32>`. Can `before != after` be true? *(Yes: `a` and `b` may be the same cell.)*
3. **S7.3:** ten threads each add, then sleep one second while still holding the lock. How long does the program take? *(About ten seconds. Dropping the guard first makes it about one.)*

---

## S0. Cold open (~0.4 min)

**S0.1: The sentence that stops** *[p. 14]*
> This program starts two threads, and each one prints two lines. So it should print five lines in all, counting the one from main. I ran it two thousand times. Three hundred and four runs printed everything. The other sixteen hundred and ninety-six stopped early, some in the middle of a sentence.

- *On screen:* the terminal card ending at `This is my thread id: `, cursor still. Label: *measured on one ARM64 laptop, rustc 1.98.1*.

*Animation, slide S0-1:* Two thousand tiny squares, one per run, pour into a 50-by-40 grid in the order they were run. A full run lands green. A cut-short run lands red with its right edge missing. Two tallies count up with the fill and stop at 304 and 1,696. One red square lifts out of the grid and opens into the terminal card, with its sentence broken off.

**S0.2: Title**
> Let's find out why, and then how threads can share things safely.

- *On screen:* "Share Without Racing"; subtitle "threads, ownership, locks and waiting in Rust".

*Animation, slide S0-2:* A front door with one house number and one letterbox. Beside a single bell, name strips slide into their holders, one, two, three. Then the door swings towards us, and the title is on its far side.

## S1. Starting threads (~2.5 min)

**S1.1: A house with thin inside walls** *[p. 13]*
> Your operating system runs many programs at once. It keeps them apart: one process can't look into another's memory without asking the kernel first. Inside one process it's different. A program starts with a single thread, the main thread, and can start more. Those threads are not kept apart. They share the same memory, and that's both the point and the problem.

- *On screen:* labels *process*, *thread*, *memory*.

*Animation, slide S1-1:* A terrace of three houses in cross-section. The outside walls are drawn thick, and a ball thrown at one bounces off. The camera eases into the middle house, where one lit figure, *main*, opens two more bedroom doors. All three rooms open onto one kitchen table labelled *memory*. The table is drawn once and stays put; only the figures come and go.

**S1.2: Spawn, and a pause** *[pp. 13–14]*
> You start a thread with thread spawn, and give it the function to run. The thread ends when that function returns. Here we spawn f twice, then main prints its own line. So why does the output stop halfway? {pause} Because main finished first. Returning from main ends the entire program, even if other threads are still running.

- *On screen:* the `c1_spawn_nojoin` listing, then the question, then the answer line *returning from `main` exits the program*.

*Animation, slide S1-2:* Three thread lanes draw forward. Main's lane reaches the end of `main` while A and B are still mid-word. **Countdown: the lanes are frozen.** On "returning from main", main's lane reaches the last brace, and the whole panel, all three lanes and the terminal, goes off together with `tvSignalOff`. The half-written words are the last thing to vanish.

**S1.3: Join** *[pp. 14–15]*
> So wait for them. Spawn returns a join handle, and calling join on it waits until that thread is done. Now every line appears, every time. What still changes is the order, because the threads run at the same time. The lines themselves stay whole: println locks the output while it writes. And each thread has its own ID. It's unique, but don't expect the numbers to be consecutive.

- *On screen:* `t1.join().unwrap(); t2.join().unwrap();` added to the listing; two different full outputs side by side.

*Animation, slide S1-3:* A shoe rack by the front door, with one pair of shoes for each thread. Main stands at the door with a coat on. A's shoes come back to the rack: `t1.join()` ticks. B's come back: `t2.join()` ticks. Only then does the door open. Beside it, the two complete outputs shuffle their lines into two different orders, each line moving as one solid piece.

**S1.4: Move it in** *[p. 15]*
> Usually you spawn a closure, so you can hand the thread some data. The keyword move gives the thread ownership of what it captures. Leave move out, and this doesn't compile. The closure would only borrow numbers, and the new thread might outlive it. That's why spawn asks for something static: a function that could be kept forever, with no borrowed locals inside.

- *On screen:* the `numbers` listing with `move`; then the E0373 card: ``closure may outlive the current function, but it borrows `numbers` ``, with the help line adding `move`.

*Animation, slide S1-4:* Without `move`: the new housemate goes upstairs holding a long string tied to a box on a shelf in main's room. Main's room is cleared, the shelf goes, and the string hangs loose; the E0373 card lands there. The string rewinds, `++++ move` types in, and this time the box itself is carried upstairs. The shelf downstairs is empty, and `numbers` in main's code dims.

**S1.5: Getting an answer back** *[pp. 15–16]*
> A thread can return a value. Whatever the closure returns, join hands back to you. Here the average of zero to a thousand is five hundred. Join gives you a Result, because the thread might have panicked. With an empty list this one divides by zero, join returns the panic, and unwrap makes main panic too. If you need a thread name or a bigger stack, use the thread builder. It also lets you handle a failed spawn, where plain spawn would panic.

- *On screen:* the `average` listing; `average: 500`; then `attempt to divide by zero`. Small card: `thread::Builder`: name, stack size, `io::Result`.

*Animation, slide S1-5:* The thread leans over the banister and lowers a basket on a cord with a card marked `500` in it. `t.join()` is main's hand, held up and waiting, and it takes the card. Second run, with the empty list: the basket comes down with a broken plate and a label, `Err`. Main calls `unwrap()`, and a crack runs across main's own lane.

## S2. Borrowing with a deadline (~1.5 min)

**S2.1: Scoped threads** *[p. 16]*
> Sometimes you know a thread will finish soon. Then it could safely borrow a local variable, if the compiler knew too. That's what thread scope is for. You get a scope, s, and spawn from it. When the scope ends, any thread you haven't joined is joined for you. No thread can outlive the scope, so they can borrow numbers without moving it. Afterwards it's still yours.

- *On screen:* the `thread::scope` listing; its output `length: 3`, `1`, `2`, `3`, and the added line `still mine: [1, 2, 3]`, tagged *added for this video*.

*Animation, slide S2-1:* A picnic blanket is the scope: it unrolls at `thread::scope(|s| {` and `numbers` sits in the middle of it. Two threads step on and look at it from either side. At the closing brace a corner of the blanket starts to fold, and stops, because someone is still on it. The last thread steps off; the blanket folds in one move, and `numbers` is left standing where it was.

**S2.2: Two can read, two can't write** *[pp. 16–17]*
> Both threads only read numbers, so that's fine. Now let both of them push to it. The compiler refuses: you can't borrow numbers as mutable more than once at a time. It's the rule you already know from ordinary Rust. Between threads, it's the rule that keeps you safe.

- *On screen:* the `push(1)` / `push(2)` listing and the E0499 card, trimmed to the two borrows.

*Animation, slide S2-2:* A recipe card hangs on the fridge door, and two readers lean in together without trouble. Then each takes out a pencil. The first pencil touches the card. The second stops a centimetre away against nothing visible, and the `^^ second mutable borrow occurs here` line is drawn exactly under its tip.

**S2.3: Why the scope is a function** *[p. 17]*
> An earlier design worked differently. It returned a guard, and the guard joined the thread when it was dropped. But nothing in Rust promises that a value will be dropped. You can leak one, in perfectly safe code. Leak that guard, and the thread keeps using data that's gone. So the design was removed, just before Rust one point zero. The rule that came out of it: leaking may waste memory, but a safe interface must never depend on a value being dropped. Scoped threads came back in Rust one sixty-three, with a design that doesn't.

- *On screen:* *Safe code may leak. A safe interface can't rely on `Drop`.* Small: `std::mem::forget` is a safe function.

*Animation, slide S2-3:* A wind-up alarm clock stands for the old guard: when it rings, the thread is called back. A hand puts the clock in a drawer and shuts it. Nobody hears it ring, and the thread's lane runs on past the end of `numbers` into a hatched area marked *gone*. Then the clock is replaced by S2.1's blanket (callback), which can't be put in a drawer, because the function itself does the folding.

## S3. When nobody can be the owner (~2 min)

**S3.1: Static** *[p. 18]*
> What if neither thread is sure to outlive the other? Then neither can own the data. The simplest answer is a static. It belongs to the program, exists before main starts, and is never dropped. Every thread can borrow it at any time.

- *On screen:* `static X: [i32; 3] = [1, 2, 3];` and two spawns that borrow `&X`.

*Animation, slide S3-1:* The house is drawn from the ground up, in order: first the foundation stone, engraved `X = [1, 2, 3]`, then the walls, then `main` moving in, then A and B. Both threads look down at the same stone. As each housemate leaves, the stone doesn't change.

**S3.2: Leak it on purpose** *[p. 18]*
> You can make something last forever while the program is running, too. Box leak gives up ownership of a box and promises never to drop it. You get back a static reference, and references are copied, so both threads can have one. Notice what static means here: not "since the start", only "until the end". The price is memory you never get back. Once is fine. In a loop, you'll run out.

- *On screen:* `let x: &'static [i32; 3] = Box::leak(Box::new([1, 2, 3]));` and the timeline word *'static = until the end*.

*Animation, slide S3-2:* A wardrobe is delivered to the landing halfway through the day, and everyone can use it. The sun moves round the house, and the wardrobe's shadow swings and lengthens with `longShadows`, but the wardrobe never moves. On "in a loop", a second and a third arrive, until the landing is full and the `allocated` gauge beside it touches the top.

**S3.3: Count the owners** *[pp. 18–19]*
> To get the memory back, share the ownership and count the owners. That's Rc, for reference counted. Cloning an Rc doesn't copy the data. It adds one to a counter stored beside it. Dropping an Rc takes one off. Whoever sees the count reach zero frees the data.

- *On screen:* `let b = a.clone();`, `assert_eq!(a.as_ptr(), b.as_ptr());`, and the count `1`, `2`, `1`.

*Animation, slide S3-3:* A mug on the bathroom shelf, with toothbrushes in it. `Rc::new`: one brush, count 1. `a.clone()`: a second brush drops into the same mug, count 2. The mug is never copied. Brushes are lifted out one at a time; the hand that takes the last one takes the mug away too.

**S3.4: A count two threads can share** *[p. 19]*
> Try to send an Rc to another thread, and the compiler stops you. It's right to. Two threads could change the counter at the same moment, and one change would be lost. For threads there's Arc: atomically reference counted. It works the same way, except that each change to the counter is indivisible. Nothing can get in halfway.

- *On screen:* ``error[E0277]: `Rc<i32>` cannot be sent between threads safely``; then `Arc::new`, `a.clone()`, two spawns.

*Animation, slide S3-4* (*illustration: what would happen if the compiler allowed it*): A chalkboard reads `2`. Two hands reach it together, both read 2, both wipe, and both write 3; there are four owners, but the board says 3. A red outline draws round the missing one. Under `Arc` there is only one piece of chalk: the second hand waits for it, then reads 3 and writes 4.

**S3.5: Shared means read-only** *[p. 20]*
> Every clone stands for the same value, so it's common to give them the same name. Clone inside a small block, and the new name a shadows the old one only there. One limit remains. An Arc gives you shared access, like a shared reference. Try to sort what's inside, and the compiler says no, because someone else may be looking. So how do threads ever change anything together?

- *On screen:* the `thread::spawn({ let a = a.clone(); move || … })` listing; ``error[E0596]: cannot borrow data in an `Arc` as mutable``.

*Animation, slide S3-5:* The braces of the inner block are drawn as a porch built onto the thread's room. An `a` name tag is copied in the porch and carried in, while the original `a` stays pinned outside. Then the array `[3, 1, 2]` starts to sort itself: the first two tiles lift, and two watching eyes open beside it. The tiles drop back and the E0596 line types in.

## S4. Why the rule exists (~1.4 min)

**S4.1: What a data race is** *[pp. 20–21]*
> Rust lets you borrow in two ways. Any number of shared borrows, which don't change the data. Or one mutable borrow, with nobody else looking. Together, those rules rule out data races: one thread changing data while another is using it. A data race isn't just an odd result. It's undefined behaviour.

- *On screen:* *many `&T`* or *one `&mut T`*; *data race = one thread writes while another accesses*.

*Animation, slide S4-1* (*illustration*): A shopping list on the fridge reads `milk, 12 eggs`. A starts rewriting it as `flour, 3 lemons` while B is copying it down. Where pen and eye meet, the words swim with `turbulentDisplace`, and B's copy comes out as `milk, 3 eggs`, which nobody ever wrote. Then the two rules slide in as a pair of gates, and either the pen or the eyes get through, never both.

**S4.2: What the compiler does with your promise** *[p. 21]*
> Why so strict? Because the compiler builds on it. Here a is shared and b is mutable, so they can't be the same integer. Changing b can't change a. So before and after must be equal, and the call to x can never happen. Compile this, and the call isn't there. The whole if is gone.

- *On screen:* the `f(a: &i32, b: &mut i32)` listing on the left; on the right its real ARM64 code, four instructions: `ldr`, `add`, `str`, `ret` (`c1_alias`, `with_refs`).

*Animation, slide S4-2:* A doorway nobody will ever use is papered over: strips of wallpaper roll down across `let before`, `let after` and the whole `if`, matched at the seams until there's no sign of a door. The machine code on the right types out only for the line that's left showing, `*b += 1`, with a thin line from source to instruction.

**S4.3: Undefined behaviour travels** *[pp. 21–22]*
> Only unsafe code can break these rules. Unsafe doesn't mean wrong. It means the compiler isn't checking, so you must. If the rules are broken, the code is called unsound, and anything can happen. This reads an element without checking the index. The compiler may assume index is zero, one or two. It may use that assumption further up, where this last arm would then only ever see a two. Pass in a three, and code can go wrong before the unsafe line even runs. So before you call an unsafe function, read what it requires of you.

- *On screen:* the `match index` and `get_unchecked(index)` listing. Label on the effect: *what the compiler may do, not what it always does*.

*Animation, slide S4-3:* The `unsafe` line sits sharp at the bottom of the card. On "pass in a three", `radialProgressivePixelate` opens from that line and spreads outward in both directions. It reaches *upward* first, over `let a`, then the `_ => z(index)` arm, then the top of the card. An arrow labelled *time* points down the other side of the card, against the spread.

## S5. Changing what's shared (~2.1 min)

**S5.1: Shared and exclusive** *[p. 23]*
> Taken strictly, those rules would mean threads could never change anything they share. There's a way out, called interior mutability: types that let you change them through a shared reference, under conditions. So "immutable" and "mutable" are really the wrong names. Say shared, and exclusive. A shared reference usually can't change the data, but some types allow it. An exclusive one always means nobody else is there. That part never bends.

- *On screen:* `&T` *shared*; `&mut T` *exclusive*. Small: `Rc` and `Arc` already do this with their counter.

*Animation, slide S5-1:* Two enamel door signs read *immutable* and *mutable*. A screwdriver takes each one down, and the sign beneath it, older and better, reads *shared* and *exclusive*. Behind the *shared* door a small hatch opens in one wall. The *exclusive* door has no hatch, and when it's tested with a knock it doesn't give.

**S5.2: Cell, and a pause** *[pp. 23–24]*
> Cell is the simplest. You can't borrow what's inside. You can only copy it out, or replace it whole. Here's that function again, with two cells. Now can the if be true? {pause} Yes. Both references may point at the same cell, so setting b changes a. The compiler knows that, and this time the comparison stays in the machine code. To change something bigger, like a vector, take it out, change it, and put it back. And a Cell only works within one thread.

- *On screen:* the `&Cell<i32>` version; then its ARM64 code with the second `ldr`, `cmp` and `b.ne` highlighted; then `take`, `push`, `set`.

*Animation, slide S5-2:* Two kitchen hatches, `a` and `b`, each showing a jar marked `1`. **Countdown: both hatches still.** On "the same cell", the wall between them turns to glass: both hatches open onto one cupboard and one jar. A hand at hatch `b` swaps the jar for `2`, and the view through hatch `a` changes at the same instant. For the vector, the jar is lifted out whole, an empty one stands in its place, and the full one goes back.

**S5.3: RefCell** *[p. 24]*
> RefCell does let you borrow the contents. It keeps a count of who's borrowing, and checks it while the program runs. Borrow it mutably while it's already borrowed, and it panics. That's a crash, not undefined behaviour. It's for one thread only as well.

- *On screen:* `v.borrow_mut().push(1);`; then `RefCell already borrowed` from the real run.

*Animation, slide S5-3:* A signing-out sheet hangs beside the cupboard, its count ticking 0, 1, 0 as things are taken and returned. Someone reaches in while the sheet says 1. A stack of saucepans balanced behind the door comes down at once, and the panic message prints out as the last lid stops spinning. The cupboard's contents are untouched.

**S5.4: The same ideas, for threads** *[pp. 24–25]*
> Each of these has a version for threads. The atomic types are the concurrent Cell: copy in, copy out, a whole value at a time, and only for small sizes the processor supports. The reader-writer lock is the concurrent RefCell. It doesn't panic; it makes you wait your turn. A mutex is simpler still: exclusive access only. Underneath all of them is UnsafeCell, which hands you a raw pointer and makes no promises. The safe types are what's built around it.

- *On screen:* a two-column map. *One thread:* `Cell`, `RefCell`. *Many threads:* `AtomicU32`, `RwLock`, `Mutex`. Base: `UnsafeCell`.

*Animation, slide S5-4:* The house's floor plan seen from above. Single rooms on the left hold `Cell` and `RefCell`; shared rooms on the right hold their counterparts. A corridor draws across from each to its partner, and the words *copy whole*, *panics* → *waits* appear on it. The plan then tilts to show the side of the building: every room stands on the same course of bricks, `UnsafeCell`.

## S6. Send and Sync (~1.2 min)

**S6.1: Two questions about a type** *[p. 25]*
> How does the compiler know what's safe to share? Two traits. A type is Send if you can give it to another thread. It's Sync if you can share it: if a reference to it is Send. A plain integer is both. An Arc of an integer is both. An Rc is neither. And a Cell is the interesting one. You can give it away, so it's Send. But two threads can't both hold a reference to it, so it isn't Sync.

- *On screen:* the table below, from `c1_send_table`, which asks the compiler.

| | `Send` | `Sync` |
|---|---|---|
| `i32`, `bool`, `str` | yes | yes |
| `Arc<i32>`, `AtomicI32`, `Mutex<i32>` | yes | yes |
| `Cell<i32>`, `RefCell<i32>` | yes | no |
| `Rc<i32>`, `*mut i32` | no | no |

*Animation, slide S6-1:* Removal-day stickers. Each type is a packed box on the hall floor. A roll of stickers marked *can move* and a roll marked *can be shared* pass along the row, and each box gets one, both or neither, in step with the narration. On "Cell", the second sticker is offered and peels straight off again. The stickered boxes then settle into the table's rows.

**S6.2: Automatic, unless you say otherwise** *[pp. 25–26]*
> You rarely write these yourself. If every field of your struct is Send, so is the struct, and the same goes for Sync. To opt out, add a field that isn't. PhantomData acts like a field of some type but takes no space at all. To opt in, for example around a raw pointer, you write an unsafe impl. The compiler can't check that one. It's a promise, and it takes your word for it.

- *On screen:* `struct X { handle: i32, _not_sync: PhantomData<Cell<()>> }`; then `unsafe impl Send for X {}` and `unsafe impl Sync for X {}`.

*Animation, slide S6-2:* A shelf holds the struct: `handle` goes on, and the shelf bends by a marked 4 bytes. An empty box labelled `Cell<()>` goes on beside it, and the shelf doesn't bend any further. But X's *can be shared* sticker (callback to S6-1) lifts off at once. Then a raw pointer is put on, and a fountain pen signs the `unsafe impl` line by hand.

**S6.3: Caught at the door** *[p. 26]*
> This is what stopped our Rc earlier. Spawn asks for a closure that's Send. A closure is Send only if everything it captures is. One captured Rc is enough to refuse the whole thing. No unsafe, no luck, no testing for days. It doesn't compile.

- *On screen:* the Rc listing and the E0277 card: ``within this closure, the trait `Send` is not implemented for `Rc<i32>` `` (*output trimmed*).

*Animation, slide S6-3:* A stair gate stands at the bottom of the stairs, labelled `F: Send`. The closure comes along as a laundry basket holding three things. The gate doesn't look at the basket: a light passes over each item in turn, green, green, red on the `Rc`, and the gate stays shut. The `Rc` is swapped for an `Arc`, the third light turns green, and the gate swings.

## S7. Locks (~3.7 min)

**S7.1: Mutual exclusion** *[pp. 26–27]*
> The usual way to share data that changes is a mutex, short for mutual exclusion. It's either locked or unlocked. Lock it when it's free, and you go straight on. Lock it when it's taken, and you're put to sleep until it's released. Then one of the sleepers is woken to try again. The protection is an agreement: nobody touches the data without holding the lock.

- *On screen:* two states, *unlocked* and *locked*; *lock, use, unlock*.

*Animation, slide S7-1:* The bathroom door, with its little dial showing white or red. A goes in and the dial turns red. B tries the handle, sits down on the landing and nods off. The dial turns white; one sleeper of two wakes, tries the handle, and gets in. The other sleeps on.

**S7.2: The guard** *[p. 27]*
> In Rust the mutex holds the data, so you can't reach it without locking. Lock gives you a guard, which works like an exclusive reference. There's no unlock method. When the guard is dropped, the mutex unlocks. Here ten threads each add one, a hundred times. The result is always a thousand. And another thread looking in would only ever see multiples of a hundred. Behind the lock, a hundred steps have become one. At the end, into inner takes the number out. Nobody else can have a reference, so there's nothing to lock.

- *On screen:* the ten-thread listing; result `1000`; *multiples of 100 only* (checked: no other value was seen, `c1_interleaved_count`).

*Animation, slide S7-2:* The counter is behind a steamed-up shower door. Through the steam, blurred, the digits race through a hundred steps; in front, the clear readout changes only when a guard drops, 0, 100, 200, 300. Each guard is a coloured bolt in its thread's colour, which slides home at `lock()` and slides back at the closing brace.

**S7.3: How long do you hold it? And a pause** *[pp. 27–28]*
> Now each thread sleeps for one second before its guard is dropped. Ten threads. How long does it take? {pause} About ten seconds. Every thread sleeps while holding the lock, so they sleep one after another. Drop the guard first, and it takes about one second, because they all sleep together. Hold a lock longer than you need, and you've turned parallel code back into serial code.

- *On screen:* the listing with `thread::sleep(Duration::from_secs(1)); // New!`; then with `drop(guard);` above it. Measured: 10 s, 1 s.

*Animation, slide S7-3:* Ten one-second bars on a ruler. **Countdown: the bars are stacked at the left edge, unplaced.** They then lay themselves end to end across all ten seconds, each with its bolt showing. On "drop the guard first", `drop(guard)` slides up past the sleep in the code, and the ten bars slide left as one, until they sit in a stack one second wide.

**S7.4: Poisoned** *[p. 28]*
> What are all those unwraps for? If a thread panics while holding a lock, the data may be half changed. Say it stopped at thirty-seven, not a hundred. The mutex unlocks, but it's marked as poisoned, and from then on lock returns an error. You can still get at the data: the guard is inside the error, so you could repair it. In practice most code either ignores the poison or calls unwrap, so the panic spreads to everyone who uses that data.

- *On screen:* `poisoned: true`; `Err, and inside it the guard: 37` (real run, `c1_poison`, *for example*).

*Animation, slide S7-4:* The counter climbs behind the steam and stops dead at 37. The thread's lane ends in a red bar. The mutex card's clean border turns ragged with `roughenEdges` and stays that way. The next thread opens it and finds an envelope marked `Err`; it slides the guard out of the envelope, still reading 37.

**S7.5: When does the guard go?** *[p. 29]*
> You can lock, use and unlock in one line. The guard has no name, so it's dropped at the end of the statement. But look at this if let. It's one statement, all the way to its closing brace. So the list stays locked while you process the item. A plain if doesn't do this. Its condition is only true or false, so nothing needs to be kept. The fix is to pop on a line of its own. Then the guard is gone before the work begins.

- *On screen:* three forms, each with its real result from inside the body (`c1_guard_life`): `if let … {` *still locked*; `if … == Some(1) {` *unlocked*; `let item = …;` then `if let` *unlocked*.

*Animation, slide S7-5:* A bolt in the code card's margin shoots out at `lock()`. In the `if let` version it scrapes down the gutter beside every line of the body and only slides back at the brace. In the plain `if` it snaps back at the opening brace. In the fixed version it's out for exactly one line. The three margins are then shown side by side: one long bolt, two short ones.

**S7.6: Many readers or one writer** *[p. 30]*
> Often threads only want to look. A reader-writer lock knows the difference. It lets in any number of readers, or a single writer. You call read or write instead of lock, and get a matching guard. It suits data that's read a lot and changed now and then. One worry: if readers keep coming, a writer could wait forever. That's writer starvation, so most versions hold back new readers once a writer is waiting.

- *On screen:* three states, *unlocked*, *readers: n*, *one writer*. Small: `Mutex<T>` needs `T: Send`; `RwLock<T>` needs `T: Send + Sync` to be shared.

*Animation, slide S7-6:* The living-room television. Three readers sit on the sofa and watch together. The writer arrives wanting to move the furniture and waits in the doorway. A fourth reader comes in and is held at the door too, behind the writer. The sofa empties, the writer goes in alone and the door shuts. Then all the readers come back at once.

**S7.7: The lock and the thing it locks** *[p. 30]*
> If you read code in other languages, or talk to people who write it, one difference matters. In C plus plus, for example, a mutex stands on its own. It doesn't know what it protects, and you have to remember. In Rust the data lives inside. That's why Rust programmers say "wrap it in a mutex". If you need to guard something outside the program, like a piece of hardware, make a small type for it and put that in the mutex.

- *On screen:* left `std::mutex m; // protects list?`; right `Mutex<Vec<i32>>`.

*Animation, slide S7-7:* On the left, a padlock hangs on a hook next to an open cupboard, with a note, *please lock before use*; a hand takes something without looking at it. On the right, the lock is the cupboard's own door, and the same hand meets wood.

## S8. Waiting for something to happen (~2.4 min)

**S8.1: Park** *[p. 31]*
> A lock lets you wait until it's free. It doesn't let you wait for something to happen, like an item arriving in a queue. Without more, you'd have to keep locking and looking. Thread parking is one answer. A thread calls park and goes to sleep, using no processor time. Another thread calls unpark on it, and it wakes up. Here one thread takes items from a queue and parks when it's empty. The other adds an item each second and unparks it.

- *On screen:* the park listing: `thread::park();` and `t.thread().unpark();` highlighted.

*Animation, slide S8-1:* Two rooms, with the queue on a shelf between them. The consumer finds the shelf empty, and its room fades almost to black with `brightness`; its processor meter falls to zero. The producer puts down a `3` and knocks on the wall. The room comes back up to full brightness, the `3` is taken, and the room fades again.

**S8.2: The knock before you're asleep** *[p. 32]*
> There's a dangerous moment. The consumer sees an empty queue and unlocks it. Before it can park, the producer adds an item and calls unpark. If that knock were lost, the consumer would now go to sleep with work waiting. It isn't lost. The request is saved, and the next park returns at once.

- *On screen:* the eight steps as two lanes, steps 1 to 3 in the consumer, 4 to 7 in the producer, 8 in the consumer.

*Animation, slide S8-2:* The eight steps light one at a time, crossing between the lanes. At step 7 the producer knocks, finds nobody asleep, and slides a note under the door. At step 8 the consumer reaches for the light switch, sees the note, picks it up, and goes back to the shelf. The note is gone.

**S8.3: Where parking runs out** *[p. 32]*
> Two things to remember. Requests don't add up: unpark twice, and only the next park returns early. The one after it sleeps. And park can return for no reason at all, a spurious wake-up, so always check again. That's why our loop looks at the queue first and parks only if it's empty. The bigger limit is this: with several consumers, which one do you wake? The producer would have to know who is waiting, and for what.

- *On screen:* from the real run (`c1_unpark_token`): `park 1: returned at once`, `park 2: slept`.

*Animation, slide S8-3:* Two notes slide under the same door and, on the mat, turn out to be one note. One `park` uses it up; the next goes dark. Then the view widens to a corridor of four identical doors. The producer stands there with one note, looking from door to door, and the note's address line stays blank.

**S8.4: Condition variables** *[pp. 32–33]*
> A condition variable solves that. Threads wait on it, and others notify it. Nobody needs to know anyone's name. Its wait method takes your guard, unlocks the mutex and goes to sleep in a single step. So there's no gap for a notification to fall into. When you wake, the mutex is locked again and you get the guard back. Here the condition is "not empty". Notify one wakes one waiting thread. Notify all wakes every one.

- *On screen:* the Condvar listing, in two parts: the inner loop with `q = not_empty.wait(q).unwrap();`, then `not_empty.notify_one();`.

*Animation, slide S8-4:* A kettle on the hob, labelled `not_empty`. Three threads take the one lock in turn, and each gives it up and falls asleep in the same movement: the bolt slides back and the eyes close on one frame, with a bracket round both marked *one step*. An item lands on the shelf, the kettle whistles once for `notify_one`, and a single listener wakes with a guard in its hand. Then `notify_all`: a long whistle, and all three wake and queue for the one lock.

**S8.5: As many as you like** *[pp. 33–34]*
> Now you can add consumers without changing the producer. If different threads wait for different things, use one condition variable for each: one for "not empty", one for "empty". Keep each one with a single mutex, because waiting on it with two different ones may panic. Both park and wait also come with a time limit, for when you'd rather give up waiting than wait forever.

- *On screen:* `park_timeout`, `wait_timeout`. Real run with three consumers: `sum of 0..10 = 45`.

*Animation, slide S8-5:* Consumer lanes slide in from below, one, two, three, and the producer's lane doesn't change by a pixel. Ten numbered items share themselves out among them and fall into one total, 45. A second, smaller kettle labelled `empty` is set down beside the first, and a different thread turns its head. Beside one sleeper a bedside lamp on a timer comes on, and that thread wakes by itself.

## S9. Recap (~0.6 min)

**S9.1: Choose how to share** *[p. 34]*
> So, how should two threads share something? If only one needs it, move it. If the threads end soon, lend it, in a scope. If nobody knows who finishes last, count the owners with an Arc. If it changes, put it in a mutex, or a reader-writer lock if it's mostly read. And if you're waiting for a change, use a condition variable. You still have to choose well, and let go of your locks. But if two threads could race for the same data, your program won't compile.

- *On screen:* five rows: *one thread needs it* `move`; *ends soon* `thread::scope`; *nobody knows who's last* `Arc`; *it changes* `Mutex` / `RwLock`; *wait for a change* `Condvar`.

*Animation, slide S9-1* (callbacks): The house in cross-section once more, with its rooms lighting in step with the five rows: the box going upstairs (S1.4), the blanket (S2.1), the toothbrush mug (S3.3), the bathroom dial (S7.1), the kettle (S8.4). Last, main's shoes are the only pair left by the door. It puts them on, and the lights go out, this time with the terminal's output complete.

---

**Video (2026-12-17).** `out/rust-atomics-part1.mp4`, 17:01, 1920×1080 at 30 fps, 10 chapters, 38 scenes. It was voiced by Clyde on eleven_v4 (about 14,400 characters). The single-letter names in S3.5 (the shadowed clone), S4.2 and S5.2 are spoken as "the first" and "the second", because a lone "a" reads as the article. S2.1, S4.2 and S7.6 end on a reveal and hold 0.5 s longer. S7.7 brings its first picture in on the opening word, so it doesn't sit on a bare title. The three countdowns are silent, and only the ring moves during them. The transcript check found only spelling differences. It plays from `deck/`.

## Appendix A: Checks and corrections

1. **`../check/check.py`:** all `c1_*` cases match their recorded results.
2. **The cut-off output** (p. 14) is real here too: 1,696 of 2,000 runs lost at least part of it. In 17 of them, nothing from either thread appeared.
3. **Error messages differ from the source's** because the compiler has changed since. The video uses today's. E0499 for `numbers` now also prints lines about the scope's lifetime; trim them.
4. **"There may never be more than one mutable reference to any object"** (p. 22) is true of *active* references: a reborrow creates a second one while the first rests. S4.1 says "one mutable borrow, with nobody else looking".
5. **The `z(2)` example** (p. 22) says what the compiler *may* do. rustc 1.98.1 with `-O` does not do it for this exact snippet (`c1_ub_time_travel`), since `z` is external. The slide is labelled accordingly.
6. **The `if` / `if let` guard rule** (p. 29) still holds in edition 2024 for the body. The edition did change the `else` branch: the guard is now dropped before it (`c1_guard_life`). Not narrated.
7. **`thread::Builder::new().spawn().unwrap()`** (p. 16) is shorthand in the source; the real call takes the closure.
8. **S3.4's lost count** is what could happen without the compiler's check. It can't be run in safe Rust, so it is labelled *illustration*.

## Appendix B: Coverage

| PDF pages | Topic | Beats |
|---|---|---|
| 13 | processes, threads, shared memory | S1.1 |
| 13–15 | `spawn`, main returning, `join`, thread IDs, output locking | S0.1, S1.2, S1.3 |
| 15 | `move` closures, `'static` bound, returning values | S1.4, S1.5 |
| 16 | `thread::Builder` | S1.5 |
| 16–17 | scoped threads, E0499, the leaked guard (the episode's nickname is left out: no events by name) | S2 |
| 18 | statics, leaking, what `'static` means, references are `Copy` | S3.1, S3.2 |
| 18–20 | `Rc`, `Arc`, naming clones, no mutation through `Arc` | S3.3–S3.5 |
| 20–22 | borrowing rules, data races, the optimiser's assumption, undefined behaviour, `unsafe`, unsound | S4 |
| 23 | interior mutability; shared and exclusive; the caution on exclusive | S5.1 |
| 23–25 | `Cell`, `RefCell`, `Mutex`, `RwLock`, atomics, `UnsafeCell` | S5.2–S5.4 |
| 25–26 | `Send`, `Sync`, auto traits, `PhantomData`, raw pointers, `unsafe impl`, E0277 | S6 |
| 26–28 | mutex states, `MutexGuard`, `into_inner`, holding a lock too long | S7.1–S7.3 |
| 28 | lock poisoning | S7.4 |
| 29 | lifetime of the guard: `let`, temporaries, `if let`, `if` | S7.5 |
| 30 | `RwLock`, its guards, `Send + Sync`, writer starvation; mutexes in other languages; `Mutex<()>` | S7.6, S7.7 |
| 31–32 | parking, saved requests, no stacking, spurious wake-ups, limits | S8.1–S8.3 |
| 32–34 | `Condvar`: `wait`, `notify_one`, `notify_all`, several conditions, one mutex, time limits | S8.4, S8.5 |
| 34 | summary | S9.1 |

*Dropped:* that `RwLock`'s details depend on the operating system; the `DerefMut` and `Deref` names behind the guards ("works like an exclusive reference" is said instead); `get_unchecked`'s formal safety section.

## Appendix C: Pronunciation
- `Arc` "arc"; `Rc` "R C"; `Vec` "vec"; `RwLock` is spoken "reader-writer lock"; `Condvar` "condition variable"; `Mutex` "MEW-tex".
- `'static` "static"; `&T` "shared reference"; `&mut T` "exclusive reference"; `E0499` and other codes are never spoken.
- "println" "print line"; `into_inner` "into inner"; "unpark" needs a clear first syllable.
- "C plus plus" is written out.

## Appendix D: Device ledger

S0-1 a grid of 2,000 runs · S0-2 name strips by one bell · S1-1 a terrace in section · S1-2 `tvSignalOff` · S1-3 a shoe rack · S1-4 a string to a cleared shelf, then the box · S1-5 a basket over the banister · S2-1 a picnic blanket · S2-2 two pencils at the fridge door · S2-3 an alarm clock in a drawer · S3-1 the foundation stone · S3-2 `longShadows` on a wardrobe · S3-3 toothbrushes in one mug · S3-4 two hands, one tally · S3-5 a porch, and two watching eyes · S4-1 `turbulentDisplace` on a shopping list · S4-2 a papered-over doorway · S4-3 `radialProgressivePixelate`, upward · S5-1 door signs under door signs · S5-2 two hatches, one cupboard · S5-3 falling saucepans · S5-4 the floor plan and its bricks · S6-1 removal stickers · S6-2 a shelf that doesn't bend · S6-3 a stair gate · S7-1 the bathroom dial · S7-2 a steamed-up shower door · S7-3 ten bars on a ruler · S7-4 `roughenEdges` · S7-5 a bolt in the gutter · S7-6 the sofa · S7-7 a padlock on a hook · S8-1 `brightness` · S8-2 a note under the door · S8-3 four identical doors · S8-4 a kettle's whistle · S8-5 lanes added below · S9-1 callbacks.

**Rejected because earlier outlines use them:** a light switch for `main` returning, a whiteboard for shared memory, a doorbell for `notify`, a hotel key rack for the lock, coat hooks for `join`, a dumbwaiter for a returned value, an egg timer for the old guard, a dust sheet for removed code, a smoke alarm for a panic, kitchen scales for size, frosted glass for a locked value. **A cousin elsewhere:** padlocks appear in many outlines; S7-7's only job is to hang *beside* what it protects.
