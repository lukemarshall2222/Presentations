# Spinning in Place *(working title)*
### A spin lock in Rust, from one atomic boolean to a lock you can't misuse: spinning or sleeping, release and acquire, an unsafe cell, and a guard that unlocks when it's dropped

*An outline for one video on Chapter 4, "Building Our Own Spin Lock", of `material/Rust-Atomics-and-Locks.pdf`: PDF pp. 69–75 (printed pp. 68–74), including Figure 4-1, read from the page image. Tags like *[p. 70]* are PDF pages, for the builder only. Every program, compiler message and piece of machine code was compiled, and run where it compiles, with rustc 1.98.1, edition 2024: `../check/check.py`, cases `c4_*` (20/20 match). Measurements are in `check/MEASURED.md`.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "chapter", "section", "figure", "listing" or a page number, names no people, and promises no sequel. Atomics, acquire and release, and happens-before are each recapped in a sentence where they're used.
- **Code and output are exact.** Compiler messages are shown as rustc 1.98.1 prints them, cropped to the lines being discussed and labelled *output trimmed*. Anything drawn that isn't real output is labelled *illustration*. Numbers that vary are labelled *measured on one ARM64 laptop*. Those lines (S0.1, S2.3, S4.5) are printed by the cases to stderr, so they aren't in `../check/expected/`: copy them from `check/MEASURED.md` and list them with the storyboard's illustrations. S3.4's where-clause isn't Rust and is tagged so.
- **The measurements are this video's own.** The source says that spinning *can* lower latency and *can* waste the processor, and that you should measure. The video measures: the cold open (S0.1) and S2.6 use `c4_hold_cpu` and `c4_short_holds`. One pause (S2.3) adds a broken lock that the source doesn't have, to show why the lock needs `swap`.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S2.3, S3.2, S4.6), each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, and it moves only while the narration is on it. During a countdown nothing moves but the ring. No device is used twice; the only repeats are the recurring elements below and one named callback (S5-1 to S0-1).
- **Animation sources.** Eight slides adapt a scene or an untried idea from the gallery in `JS_ANIMATION_CAPABILITIES.md`, rebuilt from this video's own material: T12, T16, K04, D01, and the untried Matter.js "seesaw retry", "jelly label" and "reverse gravity", and the three.js robot arm. Each is used once, and each animation block names its source. The rest are invented here.
- **Libraries.** three.js (with `@remotion/three`), D3, Matter.js, Rapier and Rough.js are **not** in the shared `node_modules` that the Rust Atomics parts link to (`two-ways-to-write-a-seven/video/node_modules`). The storyboard stage needs its own `node_modules` for this part, as *Free to Be Wrong* had, or the user's go-ahead to add them to the shared one. Render 3D with `--gl=angle`; bake the physics; seed every random choice.
- **The world is a radio studio,** and it is used lightly. The red ON AIR lamp over the studio door is the lock's one boolean: lit means locked. Going on air is locking; switching the lamp off is unlocking. Someone standing outside, eyes on the lamp, trying the handle again and again, is spinning. The studio is the data the lock protects. The guard is a door that switches the lamp off whenever you leave. No real station, programme or person is shown. Where the code explains itself, the code carries the slide.
- **Heavy effects, each used once, for one meaning:**
  - `chromaticAberration`: two threads inside the lock at once, two signals over each other (S2.3);
  - `cornerPin`: a safety rule that's only a notice on the door (S3.5);
  - `colorKey`: the guard, see-through, so the data shows through it (S4.3);
  - `duotone`: the code after the guard has gone (S4.6).

---

## 0. Production frame

- **Target runtime:** about 9.5 min (about 7,400 characters of narration at about 14 a second, plus three 4-second pauses and the gaps). 6 sections, 23 beats. It is too short to split. The source is short; the extra depth comes from measuring and compiling, not from padding.
- **Audience:** writes Rust and has used `std::sync::Mutex`; knows what an atomic is, at least roughly. Has never written a lock.
- **Thesis:** the lock itself is tiny: one atomic boolean, `swap` with acquire to lock, store with release to unlock. Spinning can beat sleeping, or waste a whole core, so measure. The real work is the interface. Unsafe code goes inside the lock, with its reasons written down, and the user gets a guard: a value that acts like a reference to the data and unlocks when it's dropped. Then the compiler enforces the rule that a comment could only ask for.
- **One-line answer:** one atomic boolean to lock, and a guard so you can't forget to unlock.

**Terminology** (say each once, where it first appears): spin lock; busy-looping, spinning; spin loop hint; acquire, release; happens before; interior mutability; `UnsafeCell`; `Sync`, `Send`; `unsafe impl`; lifetime elision (said as "the lifetimes are left out"); unsafe function; safety comment; guard; `Deref`, `DerefMut`; `Drop`.

**Palette and roles** (the Rust series' kit): ground #16181d, panel #1f232b, text #f3efe6. Keywords violet, types and traits teal, values gold, functions blue, compiler errors red, successful runs green. **Threads:** main is cream #f3efe6, thread A orange #e08a5b, thread B blue #6aa9ff, others slate #9aa3b5. **Orderings** (as in the series): acquire green #5fd99a, release gold #ffbf5e, relaxed slate. **The ON AIR lamp** is lit in a deeper red, #ff4d3d with a soft glow, on the lamp's glass and on lit bands only, never on text, so it can't be mistaken for an error. Unlit, it is #3b2a28. The studio is drawn in warm greys with acoustic-panel texture; it stays behind the code.

**Recurring elements:**
1. the Rust code card;
2. the terminal card;
3. the compiler message card;
4. **thread lanes:** one horizontal track per thread, time running left to right;
5. **the ON AIR lamp:** wherever the lock's state matters, the lamp shows it, lit or dark;
6. the countdown ring.

### Pause beats (4 s each)
1. **S2.3:** a lock that waits while `locked` is true, then stores true. Four threads each add one to a counter 250,000 times through it. What goes wrong? *(Two threads can both see `false` before either stores `true`, and both go in. It counted 547,994 to 628,609, not 1,000,000.)*
2. **S3.2:** `unsafe impl<T> Sync for SpinLock<T> where T: …`. What must the data's type be: `Send`, `Sync`, or both? *(Only `Send`.)*
3. **S4.6:** `drop(g);` is put between the two `push(2)` lines. What happens? *(It doesn't compile: E0382, borrow of moved value.)*

---

## S0. Cold open (~0.5 min)

**S0.1: A second of nothing** *[p. 69; `c4_hold_cpu`]*
> Two threads, one lock. The first takes it and holds it for one second, doing nothing at all. The second waits its turn. With the standard library's mutex, the program used no measurable processor time during that second. With the lock we're about to build, it used a full second of it. The waiting thread never stopped checking.

- *On screen:* the terminal card with the two real lines from `c4_hold_cpu`:
  ```
  spin lock:  wall 1.010 s, processor 0.999 s
  std Mutex:  wall 1.010 s, processor 0.000 s
  ```
  Label: *measured on one ARM64 laptop, rustc 1.98.1; three runs: 0.998 to 1.001 s, and 0.000 s*.

*Animation, slide S0-1 · Two ways to wait* *(K04 Boil, Rough.js)*
- A corridor with two studio doors side by side, both lamps lit. Everything is hand-drawn in Rough.js on the dark ground.
- Outside the left door a figure sits on a bench, eyes closed, drawn with a still line. Outside the right door a second figure stands with one hand on the handle and its eyes on the lamp. Its outline boils, its seed changing every 5 frames: the only line on screen that never rests.
- Under each door a processor-time counter runs beside a one-second clock sweep. The left one stays at 0.000. The right one climbs with the sweep to 0.999.
- At one second both lamps go out and both figures go in. The terminal card lands with the two real lines, and the boiling stops.

**S0.2: Title**
> So why would anyone want that? Sometimes it's exactly the right thing. Let's build one, and find out when.

- *On screen:* "Spinning in Place"; subtitle "building a spin lock in Rust".

*Animation, slide S0-2 · The lamp comes on* *(invented, SVG)*
- A dark lamp housing over a studio door, ON AIR stencilled on its glass.
- It flickers twice and comes on, and the stencilled words are now the title. Its red glow falls on the subtitle below.

## S1. Spin or sleep (~0.8 min)

**S1.1: Sleeping or spinning** *[p. 69]*
> A normal mutex puts a waiting thread to sleep, and the operating system wakes it when the lock is free. That saves the processor. A spin lock doesn't sleep. It tries to lock, fails, and tries again, over and over, until it gets in. That's called busy-looping, or spinning. It wastes processor time. But if the lock is only ever held for a moment, and the waiting thread has a core to itself, spinning can get it in sooner.

- *On screen:* *mutex: sleep until woken* / *spin lock: try, and try again*; the words *busy-looping*, *spinning*.

*Animation, slide S1-1 · Shading the wait* *(invented, Rough.js)*
- A strip at the top shows when the lock is held. Below it, two thread lanes, cream and orange, both waiting through the same stretch.
- The cream lane's wait is a thin dashed outline, empty: asleep, using nothing.
- The orange lane's wait is a sketched band that fills with hachure as time passes, the strokes packing tighter and tighter. Every stroke is one more try.
- When the held strip ends, the orange lane steps straight into the lock. The cream lane first shows a short sketched tick marked *woken*, then follows. Tagged *illustration*.

**S1.2: A little of both** *[p. 69]*
> Many real mutexes, including the standard library's on some platforms, do a little of both. They spin for a short while, and only then ask the operating system to put the thread to sleep. Whether that helps depends entirely on how the lock is used.

- *On screen:* *spin briefly, then sleep*.

*Animation, slide S1-2 · Spin, then lie down* *(invented, Rapier)*
- A spinning top on the studio desk, under the lit lamp, baked in Rapier: a cone on a rounded tip, started with a fast spin.
- It spins upright, slows, starts to wobble, and tips onto its side, still. A label follows it: *spinning*, then *asleep*.
- The lamp stays lit throughout. Whether the spin was worth it would have depended on when the lamp went out.

## S2. One atomic boolean (~2.9 min)

**S2.1: The whole state** *[p. 69]*
> Here's the most minimal version. All it needs is one boolean: locked, or not. It has to be an atomic bool, because several threads use it at the same time. It starts out false.

- *On screen:* from `c4_minimal`:
  ```rust
  pub struct SpinLock {
      locked: AtomicBool,
  }

  impl SpinLock {
      pub const fn new() -> Self {
          Self { locked: AtomicBool::new(false) }
      }
  ```

*Animation, slide S2-1 · One bulb* *(T12 Toon, three.js)*
- The ON AIR lamp as a comic 3D object beside the code card: a chunky housing in toon shading with ink outlines.
- It turns a quarter-turn, and its back panel swings open. Inside there's a single bulb, and nothing else. A label on it: `locked: AtomicBool`, unlit, *false*.
- Three small toon hands, cream, orange and blue, reach in from three sides towards the one bulb: why it has to be atomic.

**S2.2: Lock and unlock** *[pp. 69–70]*
> To lock it, swap in true. Swap hands back the old value. If that was false, the lock was free, and now it's ours. If it was true, someone else has it, so we try again, and again. To unlock, store false.

- *On screen:* from `c4_minimal`:
  ```rust
      pub fn lock(&self) {
          while self.locked.swap(true, Acquire) {
              std::hint::spin_loop();
          }
      }

      pub fn unlock(&self) {
          self.locked.store(false, Release);
      }
  ```

*Animation, slide S2-2 · Rolled back* *(Matter.js, gallery "seesaw retry", untried)*
- An orange ball, thread A, rolls along a track towards the studio door and up a short seesaw ramp.
- While the lamp is lit, the far end of the seesaw is held down, and the ball rolls back to the start. Each time, a tag beside `swap(true, Acquire)` reads *true: try again*.
- On the third roll, the unlock line lights, the lamp goes off, and the seesaw tips the other way. The ball runs through the door, and as it passes, the lamp comes on again: *false: ours*. Seeing it was free and taking it were one movement.

**S2.3: Look, then set, and a pause** *[added; `c4_load_then_store`]*
> Why swap? Here's a lock that looks first, then sets. It waits while locked is true, and then stores true. Four threads each use it to add one to a counter, a quarter of a million times. What goes wrong? {pause} Two threads can both see false before either one stores true. Then both go in. Three runs counted between five hundred and forty-eight thousand and six hundred and twenty-nine thousand, not a million. Swap looks and sets in one step, so only one thread can ever see the false.

- *On screen:* from `c4_load_then_store`:
  ```rust
      pub fn lock(&self) {
          while self.locked.load(Acquire) {
              std::hint::spin_loop();
          }
          self.locked.store(true, Release);
      }
  ```
  The question *What goes wrong?*; after the answer, the terminal line `count = 547994 of 1000000`. Labels: *three runs: 547,994; 621,373; 628,609*; *a data race: undefined behaviour; measured on one ARM64 laptop*.

*Animation, slide S2-3 · Two on air* *(invented, SVG, with `chromaticAberration`)*
- The lamp is dark. Two presenters, orange and blue, look up at it at the same instant.
- **Countdown: both frozen mid-glance, their hands not yet on the switch.**
- Then both reach the switch, the lamp lights once, and both are inside at the one microphone. The studio monitor's picture splits into colour fringes with `chromaticAberration`, two signals over each other, and the counter beside it stops short of a million.
- The scene rewinds to the glance. With `swap`, looking and switching are one movement: one hand reaches the switch, and the other finds the lamp already lit.

**S2.4: Or compare and exchange** *[p. 70; `c4_cas_variant`, `c4_asm_*`]*
> You could also use compare and exchange: if it's false, make it true. It's a little longer, but it reads like what it is, an attempt that can fail. The machine code differs slightly. On this laptop each is one instruction, but a different one. On an x86 processor, they become exchange, and lock compare-exchange.

- *On screen:* from `c4_cas_variant`:
  ```rust
          while self.locked.compare_exchange_weak(
                  false, true, Acquire, Relaxed).is_err()
  ```
  Two small machine-code cards from `c4_asm_arm` and `c4_asm_x86`: *this laptop (ARM64)*: `swpab` / `casab`; *x86-64*: `xchg` / `lock cmpxchg`.

*Animation, slide S2-4 · Push in, or check first* *(invented, SVG)*
- The `locked` boolean is drawn as a single cell.
- `swap`: a 1 slides in from the right and pushes out whatever was there. What drops out below the cell is the answer: *0: got it*, or *1: try again*.
- `compare_exchange_weak`: a small gate in front of the cell looks for a 0 before letting the 1 in. Shown a 1, the gate stays shut and the 1 bounces back: *Err*.
- Each motion leaves its instruction stamped beside it, first for this laptop, then a second stamp for x86-64.

**S2.5: A hint while you wait** *[p. 70; `c4_asm_*`]*
> Inside the loop, we call spin loop. It's a hint for the processor: I'm only waiting for something to change. On most processors it becomes a special instruction. On this laptop it's I-S-B, and on x86 it's pause. The core might slow down a little, or give its resources to other useful work. Unlike sleep or park, it doesn't call the operating system. The thread keeps running.

- *On screen:* `std::hint::spin_loop();` and the loop from both machine-code cards, with the hint lit: `isb` (ARM64), `pause` (x86-64).

*Animation, slide S2-5 · Ease off* *(T16 SvgSolid, three.js)*
- A flat icon of a processor core, drawn as a gear, sits beside the loop's code.
- On "special instruction", it gains depth and becomes a solid gear, meshed with a second solid gear labelled *other work*.
- While the loop runs without the hint, the core's gear turns fast and the other barely moves. On `spin_loop()`, the core's gear eases down and the other picks up: the same engine, its effort shifted. The core's gear never stops; nothing goes to sleep. Tagged *illustration*.

**S2.6: Is it quicker?** *[p. 70, tip; `c4_short_holds`]*
> So is spinning faster? It depends, and the only real answer is to measure. I timed a million very short locks. With one thread, this lock took about a millisecond, and the standard mutex about four or five. With four threads all fighting over it, the spin lock took between a third of a second and nearly six tenths. The mutex took under fifty milliseconds. And on other hardware, the answer can change again.

- *On screen:* a small table, *1,000,000 × lock, add one, unlock, per thread*:

  | | spin lock | `std::sync::Mutex` |
  |---|---|---|
  | 1 thread | 1.2–1.3 ms | 4.3–5.3 ms |
  | 4 threads | 321–586 ms | 42–47 ms |

  Label: *five runs, measured on one ARM64 laptop*.

*Animation, slide S2-6 · Two meters* *(invented, SVG)*
- Two studio level meters with swinging needles, *spin lock* and *std Mutex*, on one logarithmic scale of milliseconds. The top of each dial is marked red.
- *One thread*: the spin needle flicks to just over 1, the mutex needle to about 4.5. The spin lock wins.
- *Four threads*: the spin needle swings hard into the red, past 300, and twitches between 321 and 586 as the five runs are read off. The mutex needle settles under 50.
- The needles move only on the words that give their numbers.

**S2.7: Release and acquire** *[pp. 70–71, Figure 4-1]*
> Now the orderings. Lock uses acquire, and unlock uses release. So each unlock happens before the next lock that takes over. Whatever one thread did while it held the lock, the next one to lock it is guaranteed to see. This is the classic use of the pair, and where their names come from: you acquire a lock, and later you release it.

- *On screen:* Figure 4-1 redrawn as two columns of boxes. Thread A: *swap locked from false to true (acquire)* → *access protected data* → *store false in locked (release)*. Thread B: *swap true to true (acquire)* twice, faint; then *swap false to true (acquire)* → *access protected data* → *store false (release)*. One arrow, *happens before*, from A's release to B's successful acquire. Acquire boxes edged green, release boxes gold.

*Animation, slide S2-7 · Two columns, one queue* *(D01 LayoutMorph, D3)*
- The figure is built in its two columns, B's two failed swaps faint.
- On "happens before", the arrow from A's release to B's acquire is drawn.
- Then D3 re-lays the same boxes as one vertical chain, in the order the lock imposes: A's lock, access, unlock, then B's lock, access, unlock. The arrow becomes a straight link in that chain.
- B's two failed swaps drop out to one side and fade. They never held the lock.

## S3. Putting the data inside (~2.4 min)

**S3.1: The data moves in** *[p. 71]*
> On its own, this lock is perfectly safe. But you almost always use a lock to protect some data, and with this one, touching that data still takes unsafe code from the user. It's better if lock hands back a mutable reference to the data. For that, the lock has to hold the data itself. The data changes even though the lock is shared, so it goes in an unsafe cell, Rust's building block for interior mutability.

- *On screen:* first, the user's side, from `c4_minimal`:
  ```rust
                      lock.lock();
                      unsafe { *n.get() += 1 };
                      lock.unlock();
  ```
  then from `c4_unsafe_lock`:
  ```rust
  pub struct SpinLock<T> {
      locked: AtomicBool,
      value: UnsafeCell<T>,
  }
  ```

*Animation, slide S3-1 · The unsafe block moves house* *(invented, SVG)*
- Two code cards, the lock's on top and the user's below. In the user's card, `unsafe { *n.get() += 1 };` is boxed in red: the user is doing the unchecked work.
- The red box lifts out of the user's card and travels up into the lock's card. As it arrives, the struct gains its second field, `value: UnsafeCell<T>`, and becomes generic.
- The user's card is left with nothing unsafe in it. From here on, the lock makes the promises.

**S3.2: Send, Sync, or both? And a pause** *[pp. 71–72; `c4_no_sync`, `c4_not_send`, `c4_sync_not_needed`]*
> There's a catch. An unsafe cell isn't Sync, so now our lock can't be shared between threads at all. We have to promise the compiler that sharing it is fine, with an unsafe impl. But not for every kind of data. What must the data's type be: Send, Sync, or both? {pause} Only Send. Through the lock, a value can move from one thread to another, so it has to be safe to send. But only one thread can reach it at a time, so it never needs to be Sync. A Cell, which is Send but not Sync, works fine. A reader-writer lock, which lets many readers in at once, would need both.

- *On screen:* the compiler message from `c4_no_sync` (output trimmed): ``error[E0277]: `UnsafeCell<Vec<i32>>` cannot be shared between threads safely``. Then:
  ```rust
  unsafe impl<T> Sync for SpinLock<T> where T: Send {}
  ```
  with `Send` hidden behind the question *Send, Sync, or both?* After the answer: from `c4_not_send` (trimmed), ``error[E0277]: `Rc<i32>` cannot be sent between threads safely`` with `unsatisfied trait bound introduced here` under `T: Send`; and the terminal line from `c4_sync_not_needed`, `Cell is Send, not Sync; shared under the lock: 40000`.

*Animation, slide S3-2 · The sound lock* *(invented, SVG)*
- A studio's sound lock: a small lobby between two heavy doors, big enough for one person.
- Three candidates wait outside it: a `Vec`, an `Rc` and a `Cell`. **Countdown: all three wait at the outer door; nothing moves.**
- Then they try it in turn. Above the outer door a sign lights, *can it be sent?* The `Rc` is turned back, and its compiler message lands beside it. The `Vec` goes through. The `Cell`, which can't be shared, also goes through: it's always alone in the lobby.
- Last, the lobby widens into a gallery where several readers stand at once, and a second sign lights over it, *can it be shared?* A caption: *a reader-writer lock: not this one*.

**S3.3: Handing out the reference** *[p. 72; `c4_unsafe_lock`, `c4_explicit_lifetime`]*
> Now lock can return a mutable reference to the data. The cell's get method gives a raw pointer, and inside an unsafe block we turn that into a reference. The lifetimes are left out, so they're the same. Written out, it says the reference lives as long as the borrow of the lock.

- *On screen:* from `c4_unsafe_lock`:
  ```rust
      pub fn lock(&self) -> &mut T {
          while self.locked.swap(true, Acquire) {
              std::hint::spin_loop();
          }
          unsafe { &mut *self.value.get() }
      }
  ```
  then the signature from `c4_explicit_lifetime`: `pub fn lock<'a>(&'a self) -> &'a mut T {`.

*Animation, slide S3-3 · Reach, then grip* *(three.js robot arm with `CCDIKSolver`, untried)*
- Inside a glass-walled booth sits the data. A jointed arm is mounted on the lamp's housing outside.
- On `get()`, the solver bends the arm's joints so that its open hand arrives at the data: a raw pointer, which points and holds nothing.
- On `&mut *`, the hand closes on it.
- On the written-out signature, a gold band marked `'a` runs along the arm from its mount on the lock to the closed hand: the grip lasts as long as the mount.

**S3.4: A lifetime you can't write** *[pp. 72–73]*
> If there were no unlock, this would be completely sound. Lock it once, and it stays locked for good, so the reference really is the only one. But we do want to unlock. Then the reference would have to end at the next unlock, even if another thread makes that call, and also when the lock is dropped. You can say that in English. You can't say it in Rust.

- *On screen:* the source's joke, shortened, tagged *not real Rust*:
  ```
  pub fn lock<'a>(&self) -> &'a mut T
  where
      'a ends at the next call to unlock() on self,
      even if that's done by another thread.
  ```

*Animation, slide S3-4 · A clause that won't set* *(Matter.js, gallery "jelly label", untried)*
- The English where-clause is printed on a soft slab made of `softBody` points.
- It's lowered into the signature, into the slot where a where-clause goes, cut in hard Rust syntax.
- It sags, bulges round the slot's corners, and slumps out of it onto the floor of the card, wobbling. The slot is left empty.

**S3.5: Tell the user instead** *[p. 73; `c4_unlock_misuse`]*
> So the rule goes to the user instead. Unlock becomes an unsafe function, with a note: the reference from lock must be gone, and no keeping references to parts of the data, either. Break that rule, and the compiler won't say a word. This program breaks it, and it compiles with no error and no warning.

- *On screen:* from `c4_unsafe_lock`:
  ```rust
      /// Safety: The &mut T from lock() must be gone!
      /// (And no cheating by keeping reference to fields of that T around!)
      pub unsafe fn unlock(&self) {
          self.locked.store(false, Release);
      }
  ```
  then from `c4_unlock_misuse`:
  ```rust
      let a = x.lock();
      unsafe { x.unlock() }; // breaks the rule: `a` is still in use below
      let b = x.lock();
      b.push(1);
      a.push(2);
  ```
  and an empty compiler panel: *compiler output: none*. Label: *compiles; running it is undefined behaviour*.

*Animation, slide S3-5 · A notice on the door* *(invented, with `cornerPin`)*
- The doc comment is typed onto a card, and `cornerPin` pins it flat onto the studio door in perspective, a drawing pin at each corner.
- The misuse code plays out at the door: `a` goes in holding the data, the lamp goes out on `unlock()` while `a` is still inside, and `b` walks in past the notice too. Two hands on one `Vec`.
- Below, the compiler's panel stays empty the whole time.

## S4. A guard (~2.1 min)

**S4.1: A reference with an end** *[pp. 73–74; `c4_guard_no_lifetime`, `c4_guard_outlives`]*
> To make it safe, the unlock has to happen when the reference ends. So we wrap the reference in a type of our own: one that acts like a reference, and does something when it's dropped. That's called a guard. It holds a reference to the lock. The compiler wants that reference's lifetime named, and once it is, a guard can never outlive its lock.

- *On screen:*
  ```rust
  pub struct Guard<T> {
      lock: &SpinLock<T>,
  }
  ```
  then the compiler message from `c4_guard_no_lifetime` (output trimmed), ``error[E0106]: missing lifetime specifier`` with `expected named lifetime parameter` and its two suggested lines; then
  ```rust
  pub struct Guard<'a, T> {
      lock: &'a SpinLock<T>,
  }
  ```
  and, from `c4_guard_outlives` (trimmed), ``error[E0597]: `x` does not live long enough``.

*Animation, slide S4-1 · Brackets in the gutter* *(invented, SVG)*
- In `c4_guard_outlives`'s code, the left gutter shows two brackets: a gold one for how long the lock `x` lives, and a green one for how long the guard `g` lives.
- The guard's bracket reaches further down. At the inner closing brace, its end sticks out below the lock's. The overhang turns red, and the E0597 card slides in exactly there.
- Then the guard's bracket is drawn back inside the lock's, and the red goes.

**S4.2: Only lock makes one** *[p. 74; `c4_guard`, `c4_guard_as_printed`, `c4_guard_private`]*
> Lock now returns a guard. Its field is private, and there's no constructor, so locking is the only way to get one. That means: if a guard exists, the lock is held. Today's compiler also asks you to mark the guard's lifetime in the signature, with a placeholder, so you can see at a glance that it borrows the lock.

- *On screen:* from `c4_guard`:
  ```rust
      pub fn lock(&self) -> Guard<'_, T> {
          while self.locked.swap(true, Acquire) {
              std::hint::spin_loop();
          }
          Guard { lock: self }
      }
  ```
  A small note with the warning from `c4_guard_as_printed` (trimmed): ``warning: hiding a lifetime that's elided elsewhere is confusing`` and ``help: use `'_` for type paths``. Then, from `c4_guard_private` (trimmed): ``error[E0451]: field `lock` of struct `Guard` is private``.

*Animation, slide S4-2 · Only from inside* *(invented, SVG)*
- The lock's module is drawn as a walled yard with the lock in it.
- Inside, a guard is assembled at the lock, and only once the swap succeeds and the lamp lights. It then walks out of the yard.
- Outside, a user tries to build a guard of their own from the struct's name and a reference. The `lock` field is a socket on the far side of the wall; the user's plug can't reach it, and the E0451 card fills the gap.

**S4.3: Acting like a reference** *[p. 74; `c4_guard`]*
> To make the guard act like a mutable reference, we implement Deref and DerefMut. Each one is a line of unsafe code, but the reason is now one sentence: the very existence of the guard means the lock is held.

- *On screen:* from `c4_guard`:
  ```rust
  impl<T> Deref for Guard<'_, T> {
      type Target = T;
      fn deref(&self) -> &T {
          // Safety: The very existence of this Guard
          // guarantees we've exclusively locked the lock.
          unsafe { &*self.lock.value.get() }
      }
  }
  ```
  and the `DerefMut` impl beside it.

*Animation, slide S4-3 · See-through* *(invented, with `colorKey`)*
- The guard is a flat card in green-screen green, held up in front of the data, with `Guard` printed along its edge.
- On "Deref", `colorKey` keys out the green, and the `Vec` behind shows straight through it.
- A `push` reaches through the guard to the vector as though the guard weren't there. Only the card's edge, and its name, stay visible.

**S4.4: Unlocking on drop** *[p. 74; `c4_guard`]*
> Last, Drop. When the guard is dropped, it stores false, with release. And now the unsafe unlock function can go. The lock is released whenever the guard goes: at the end of its scope, or when you drop it yourself.

- *On screen:* from `c4_guard`:
  ```rust
  impl<T> Drop for Guard<'_, T> {
      fn drop(&mut self) {
          self.lock.locked.store(false, Release);
      }
  }
  ```
  and `pub unsafe fn unlock(&self)` struck through.

*Animation, slide S4-4 · Up and off* *(Matter.js, gallery "reverse gravity on a cue", untried)*
- The second thread's block from the example sits on the card, each token a Matter.js body resting on its line: `let mut g = x.lock(); g.push(2); g.push(2); }`. The lamp above the card is lit.
- On the closing brace, gravity reverses for the guard alone. `g` lifts off its line, rises out of the block, and knocks the lamp's switch on the way up. The lamp goes dark.
- The other tokens stay where they are. Nobody wrote an unlock.

**S4.5: Using it** *[pp. 74–75; `c4_guard`]*
> Here it is in use. One thread pushes a one. The other locks once and pushes two twos. So the vector is one, two, two, or two, two, one, but never mixed. Push works straight through the guard, and nobody unlocks anything by hand. I ran it two thousand times. Both orders happened, though the thread spawned first usually won.

- *On screen:* the example from `c4_guard`:
  ```rust
      let x = SpinLock::new(Vec::new());
      thread::scope(|s| {
          s.spawn(|| x.lock().push(1));
          s.spawn(|| {
              let mut g = x.lock();
              g.push(2);
              g.push(2);
          });
      });
      let g = x.lock();
      assert!(g.as_slice() == [1, 2, 2] || g.as_slice() == [2, 2, 1]);
  ```
  The terminal: `the assert held in 2000 runs` and `[1, 2, 2]: 1924   [2, 2, 1]: 76`. Label: *measured on one ARM64 laptop; four runs of 2,000: 29 to 86 came out as `[2, 2, 1]`*.

*Animation, slide S4-5 · Lit bands* *(invented, SVG)*
- Two thread lanes, orange and blue, time running right. While a thread holds the lock, its lane carries a band lit in the lamp's red.
- The orange band holds one tile, `1`. The blue band holds two tiles, `2 2`, inside a single band.
- The bands play out in both possible orders, one after the other. They never overlap, and the vector at the right fills as each band ends.
- Then 2,000 tiny tiles pour into two piles, 1,924 and 76.

**S4.6: Drop it too early, and a pause** *[p. 75; `c4_drop_early`]*
> Now put a drop of the guard between the two pushes. What happens? {pause} It doesn't compile. Drop takes the guard by value, so it's gone, and the second push uses a value that has moved. You can't touch the data after you've unlocked it, and you find out before the program ever runs.

- *On screen:* from `c4_drop_early`:
  ```rust
              let mut g = x.lock();
              g.push(2);
              drop(g);
              g.push(2);
  ```
  The question *What happens?* Then the compiler message (output trimmed): ``error[E0382]: borrow of moved value: `g` `` with `value moved here` under `drop(g)` and `value borrowed here after move` under the second push.

*Animation, slide S4-6 · After the drop* *(invented, with `duotone`)*
- The four lines, the lamp lit above them. **Countdown: still.**
- Then the lamp goes dark at `drop(g);`, and every line below it turns to flat `duotone`, two dull tones: code with no guard.
- The second `g.push(2)` is underlined, and the E0382 card rises under it with its two pointers, *value moved here* and *value borrowed here after move*.

## S5. Recap (~0.5 min)

**S5.1: What we built** *[p. 75]*
> So a spin lock is one atomic bool: swap it with acquire, store it back with release, and give a hint while you wait. Spinning can save time, or burn a whole core, so measure. The hard part was the interface. The unsafe code goes inside, with its reasons written down. Outside, there's a guard. It acts like a reference, and it unlocks when it's dropped. The compiler checks the rest.

- *On screen:* three rows: `AtomicBool` · `swap(true, Acquire)` · `store(false, Release)` · `spin_loop()`; `UnsafeCell<T>` · `unsafe impl<T> Sync … where T: Send`; `Guard`: `Deref`, `DerefMut`, `Drop`.

*Animation, slide S5-1 · The corridor again* *(callback to S0-1)*
- The cold open's right-hand door, the lamp lit, the boiling figure outside.
- The presenter inside finishes and walks out. The door closes behind them, and the lamp goes off by itself as it shuts.
- In the same frame, the waiting figure's line stops boiling, and they step in. The lamp lights again, for them.

**Storyboard notes (2026-12-17)** The storyboard (`video/`, 23 scenes, 145 stills, about 10:33 at the estimate) follows this outline slide for slide, with the devices it names: Rough.js boil for the corridor, Rapier for the top, T12 toon shading for the lamp, a Matter.js seesaw, T16 extruded gears, D3 layouts for the queue, three.js `CCDIKSolver` for the arm, a Matter.js soft slab and reverse gravity, and `chromaticAberration`, `cornerPin`, `colorKey` and `duotone` once each (S0203, S0305, S0403, S0406). The narration is the outline's own, with spoken forms "x eighty-six", "I-S-B" and "Deref Mut", and 0.5 s holds on seven scenes. Main departures: the S2-5 gears stand apart, since meshed gears can't turn at different speeds; the S2-2 seesaw's far end is held up rather than down; S2-6 shows the run range, as MEASURED.md keeps no single runs; the S3-5 door notice carries the doc comment in short lines while the card stays readable. `series.tsx` needed nothing. See `STORYBOARD_NOTES.md`.

---

## Appendix A: Checks and corrections

1. **`../check/check.py`:** all twenty `c4_*` cases match their recorded results: the minimal lock in both forms (`c4_minimal`, `c4_cas_variant`), the unsafe lock and its lifetime (`c4_unsafe_lock`, `c4_explicit_lifetime`), the trait bounds (`c4_no_sync`, `c4_not_send`, `c4_sync_not_needed`), the misuse that compiles (`c4_unlock_misuse`), the guard (`c4_guard`, `c4_guard_as_printed`, `c4_guard_no_lifetime`, `c4_guard_outlives`, `c4_guard_private`, `c4_drop_early`), machine code (`c4_asm_arm`, `c4_asm_arm_v8`, `c4_asm_x86`), and the measurements (`c4_hold_cpu`, `c4_short_holds`, `c4_load_then_store`).
2. **`-> Guard<T>` now draws a warning.** As printed, `pub fn lock(&self) -> Guard<T>` compiles with rustc 1.98.1 but warns, `hiding a lifetime that's elided elsewhere is confusing` (`mismatched_lifetime_syntaxes`, on by default), and suggests `Guard<'_, T>` (`c4_guard_as_printed`). Every listing in the video uses `Guard<'_, T>`, which compiles cleanly, and S4.2 says why in one sentence.
3. **Compiler messages.** E0106 is the same as printed, in today's layout with `~` lines. E0382 gains a note, *if `Guard<'_, Vec<i32>>` implemented `Clone`, you could clone the value*; trim it. E0277 for the missing `Sync` now explains the chain (*required because it appears within the type `SpinLock<Vec<i32>>`*); show the first line and the `help` line.
4. **Machine code** (`c4_asm_*`, exact in `check/MEASURED.md`). The source says only that the two forms "might result in slightly different instructions". On this laptop (Apple M4 Pro, which has the newer single-instruction atomics) `swap` is `swpab` and `compare_exchange_weak` is `casab`. On a baseline ARMv8 target both are load-exclusive/store-exclusive loops. On x86-64 they are `xchg` and `lock cmpxchg`. `spin_loop()` is `isb` on ARM64 and `pause` on x86-64; unlocking is `stlrb` and a plain `mov`. In every version the compiler makes the first attempt before the loop, so the hint runs only after a failure. The video shows only the instruction names, in S2.4 and S2.5; the full listings are for the builder.
5. **Measurements are this machine's**, in `check/MEASURED.md`: S0.1 (`c4_hold_cpu`), S2.3 (`c4_load_then_store`), S2.6 (`c4_short_holds`) and S4.5 (`c4_guard`). They show what happened, not a rule. The source's claim that spinning "can sometimes result in lower latency" holds here only without contention: with four threads the spin lock was 7 to 14 times slower than `std::sync::Mutex`. The narration says "it depends" and "measure", as the source does. The probable reason, that every failed `swap` is a write the cores have to pass between them, isn't in the source and isn't spoken.
6. **S2.3 is added.** The source never shows a look-then-set lock. It's used as a pause because it shows why `swap` matters. That program has a data race, so it's undefined behaviour; the counts are what this machine did, and the slide says so.
7. **"`std::sync::Mutex` on some platforms" spins first** (p. 69): the source's claim, not tested. On this Mac, the standard mutex used no measurable processor time during a one-second wait, which is consistent with it sleeping.
8. **"A reader-writer lock would need `T: Sync` as well"** (p. 72): the source's claim, not built here. The `Send`-only half is checked: `Rc` is refused (`c4_not_send`) and `Cell` is accepted (`c4_sync_not_needed`).
9. **`c4_unlock_misuse` compiles with no error and no warning.** Running it is undefined behaviour: two `&mut` to one `Vec` at once. The video claims only that it compiles.
10. **The test harness in `c4_minimal`** reaches the counter through a method (`n.get()`), because since edition 2021 a closure captures `n.0` alone, which is an `UnsafeCell` and not `Sync`. That line appears on screen in S3.1 as the user's side; it is real, compiled code.
11. **S3.4's where-clause** is the source's joke, shortened to its first two lines, and tagged *not real Rust*.
12. **Not checked:** what the spin-loop hint does inside the processor ("slow down or prioritise other useful things"), which is the source's description.

## Appendix B: Coverage

| PDF pages | Topic | Beats |
|---|---|---|
| 69 | mutexes sleep; spin locks spin; latency against waste | S0.1, S1.1 |
| 69 | real mutexes that spin briefly first | S1.2 |
| 69 | the minimal `SpinLock`: one `AtomicBool`, `new`, `lock` with `swap`, `unlock` | S2.1, S2.2 |
| 70 | the `compare_exchange_weak` form; different instructions | S2.4 |
| 70 | the spin loop hint; not a call to the operating system; benchmark it | S2.5, S2.6 |
| 70–71 | acquire and release; unlock happens before the next lock; Figure 4-1 | S2.7 |
| 71 | an interface that still needs unsafe; returning `&mut T`; `UnsafeCell` | S3.1 |
| 72 | `UnsafeCell` isn't `Sync`; `unsafe impl Sync where T: Send`; why not `T: Sync` | S3.2 |
| 72 | `new(value)`; `lock` returning `&mut T`; lifetime elision written out | S3.3 |
| 72–73 | sound without `unlock`; the lifetime that can't be written | S3.4 |
| 73 | `unsafe fn unlock` and its safety comment | S3.5 |
| 73–74 | the guard; E0106 and the named lifetime; can't outlive the lock | S4.1 |
| 74 | `lock` returns a `Guard`; private field, no constructor | S4.2 |
| 74 | `Deref`, `DerefMut` | S4.3 |
| 74 | `Drop`; `unlock` removed | S4.4 |
| 74–75 | the usage example | S4.5 |
| 75 | `drop(g)` too early; E0382 | S4.6 |
| 75 | summary | S5.1 |

*Added:* the measurements (S0.1, S2.6, S4.5's counts), the look-then-set lock (S2.3), the machine code (S2.4, S2.5), the `Rc`/`Cell` checks (S3.2), the misuse that compiles (S3.5), the E0597 and E0451 checks (S4.1, S4.2).

*Dropped:* the cross-references to earlier and later material, and the pointer to another book about lifetime elision; the source's parenthetical "(Thanks!)" and "Oh, and it also ends when self is dropped" lines of the joke, which the narration says plainly instead.

## Appendix C: Pronunciation

- `AtomicBool` "atomic bool"; `UnsafeCell` "unsafe cell"; `spin_loop` "spin loop"; `compare_exchange_weak` "compare and exchange" (the "weak" isn't spoken; it's on screen); `Deref` "deref", `DerefMut` "deref mut"; `Rc` isn't spoken; `Cell` "a Cell".
- `isb` is spelled out, "I-S-B". `pause` and "lock compare-exchange" are said as words. `x86` "x eighty-six"; check the transcript.
- Avoid lone letters: the type parameter `T` is "the data", "the data's type"; `g` is "the guard"; `x` is "the lock". `'a` and `'_` aren't spoken: "the lifetime", "a placeholder".
- "a quarter of a million"; "five hundred and forty-eight thousand"; "six hundred and twenty-nine thousand"; "a third of a second and nearly six tenths"; "two thousand".
- "busy-looping" with a short pause at the hyphen. "mutex" MEW-tex.

## Appendix D: Device ledger

S0-1 two ways to wait, one line boiling (K04) · S0-2 the lamp comes on · S1-1 a wait shaded in hachure · S1-2 a spinning top that lies down (Rapier) · S2-1 one bulb in a toon lamp (T12) · S2-2 a ball rolled back by a seesaw (Matter.js seesaw retry) · S2-3 `chromaticAberration`, two on air · S2-4 a cell that swaps, a cell with a gate · S2-5 a core's gear easing off (T16) · S2-6 two level meters · S2-7 two columns re-laid as one queue (D01) · S3-1 the unsafe block moves house · S3-2 the sound lock · S3-3 an arm that reaches, then grips (three.js IK) · S3-4 a jelly clause that won't set (Matter.js jelly label) · S3-5 `cornerPin`, a notice on the door · S4-1 two brackets in the gutter · S4-2 a walled yard and an unreachable socket · S4-3 `colorKey`, a see-through guard · S4-4 the guard rises and knocks the switch (Matter.js reverse gravity) · S4-5 lit bands that never overlap · S4-6 `duotone` after the drop · S5-1 callback to the corridor.

**Gallery IDs and untried ideas used, once each:** K04 (S0-1) a waiting thread burning cycles; T12 (S2-1) the whole lock is one bulb; Matter.js seesaw retry (S2-2) the `swap` loop; T16 (S2-5) the spin hint shifting the core's effort; D01 (S2-7) two threads' operations as one queue; three.js robot arm (S3-3) raw pointer, then reference; Matter.js jelly label (S3-4) a lifetime Rust can't express; Matter.js reverse gravity (S4-4) `Drop` unlocking at the end of scope.

**Rejected because earlier outlines use them:** a spinning coin for "spin, then sleep" (*Two Thirds Sure*) → a spinning top; vinyl, a record press and a studio door as the record label's (*Pressed for Good*) → this studio is a radio studio, and only its lamp, desk, sound lock and doors appear; toggle switches and push-buttons for `swap` against compare-and-exchange (several outlines) → the bit cell and its gate; faders for the two measurements (*Typed and Sewn*'s rejects) → level meters with needles; a patch bay for the instruction names (*Say What You Expect*, *Write, Measure, Replay*) → stamps beside each motion; a lanyard or press pass for the guard (*Fill In the Type* and others) → the guard as a green-screen card; a key on a cord for the guard's lifetime (*Share Without Racing* and others) → brackets in the gutter; a running order or logger tape for the example (several) → lit bands on the thread lanes; a hatch for "only from inside" (*While You Wait*) → a walled yard. **Cousins elsewhere:** a seesaw (*Pass the Dictionary*), there a balance of two costs, here a ball that rolls back until the lamp goes off; soft jelly blocks (*Good Enough to Steer By*, Rapier P05), there three stiffnesses, here a 2D soft label that won't hold a shape.
