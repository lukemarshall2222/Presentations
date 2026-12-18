# Send It Once *(working title)*
### Channels in Rust, built four ways: a queue behind a lock, then a one-shot channel whose rules move from the user, to run-time checks, to the type system

*An outline for one video on Chapter 5, "Building Our Own Channels", of `material/Rust-Atomics-and-Locks.pdf`: PDF pp. 76–91 (printed pp. 75–90). Tags like *[p. 78]* are PDF pages, for the builder only. Every program, panic and compiler message was compiled, and run where it compiles, with rustc 1.98.1, edition 2024: `../check/check.py`, cases `c5_*` (19/19 match). Measurements and notes are in `check/MEASURED.md`.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "chapter", "section", "listing" or a page number, names no people, and promises no sequel. Mutexes, condition variables, release and acquire, `Arc`, parking and `Send`/`Sync` are each recapped in one sentence where they're used.
- **Code and output are exact.** Panics and compiler messages are shown as rustc 1.98.1 prints them, cropped to the lines being discussed and labelled *output trimmed*. The panic line's thread number changes every run; the one shown is from one run. Anything drawn that isn't real output is labelled *illustration*. The one undefined-behaviour result (S2.5) is labelled *measured on one ARM64 laptop; undefined behaviour can do anything*.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S2.5, S3.6, S5.4), each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, and it moves only while the narration is on it. During a countdown nothing moves but the ring. No device is used twice; the only repeats are the recurring elements below and two callbacks named as callbacks (S4-5 to S0-1, S7-2 to S0-2).
- **The world is a dead drop in a city park.** One party leaves a package in a hiding place, and another collects it later; they never meet. That is a one-shot channel. The hiding place is a hollow behind a loose brick in a garden wall: the cell. A red-headed drawing pin pushed into the lamp post beside it means *loaded*: the ready flag. Courier and collector are roles, shown only as a gloved hand (orange, the sending thread) and a bare hand (cream, main, which receives); nobody is drawn or named. It is used lightly: where the code explains itself, the code carries the slide. Everything from the park is *illustration*.
- **Animation sources.** Seven slides adapt scenes from `JS_ANIMATION_CAPABILITIES.md`, rebuilt from this video's material: D10 Chords (S1-1), D09 Bundle (S1-4), Rapier balloon (S1-5, untried), three.js Flow along a curve (S3-5, untried), Matter.js magnetism (S4-6, untried), P04 CutSheet (S5-2), T03 Flythrough (S7-1). Each gallery ID is used once. A few more use the libraries for devices invented here (Matter.js hiding places S0-1, Matter.js race for a ribbon S3-3, Rapier ropes S4-2, Matter.js swing S6-3); the rest are SVG. The block header of each animation names its source.
- **Libraries.** *(Out of date: since 2026-12-17 all five are in the shared `node_modules`.)* three.js, D3, Matter.js, Rapier and Rough.js are **not** in the shared `node_modules` the Rust Atomics parts link to (`two-ways-to-write-a-seven/video/node_modules`). The storyboard needs its own `node_modules` for this part, as *Free to Be Wrong* had, or the user's go-ahead to add them to the shared one. 3D scenes render with `--gl=angle`.
- **Storyboard built 2026-12-17:** 34 scenes, about 19 min with pauses, in `storyboard/index.html` and `video/`; see STORYBOARD_NOTES.md.
- **Heavy effects** (`@remotion/effects`), **each used once, for one meaning:**
  - `lightning`: undefined behaviour striking three misuses (S2.5);
  - `linearProgressivePixelate`: a second copy of the message that must never exist (S3.2);
  - `filmBurn`: the unread message destroyed when the channel goes (S3.4);
  - `invert`: `PhantomData`, the negative image of a raw pointer that isn't there (S6.2);
  - `irisWipe`: only the thread that split the channel may receive (S6.4).

---

## 0. Production frame

- **Target runtime:** about 16.5 min (13,500 characters of narration at about 14 a second, plus three pauses and short gaps). 8 sections, 34 beats. If it must split, the natural cut is after S3: "a lock, then a one-shot channel made safe at run time" and "making the types enforce it" each stand alone with a one-slide recap of the checked channel.
- **Audience:** writes Rust and knows ownership, borrowing, `Arc` and threads by name. Has seen an atomic boolean and heard "release and acquire", but has never designed an interface around `unsafe` code.
- **Thesis:** a channel is easy with a lock. A faster one from atomics is also short. The hard part is the rules its user must follow: send once, receive once, receive only when ready. Each rule can be left to the user (`unsafe`), checked at run time (a panic), or enforced by the types (a compile error), and each choice costs something: speed, an allocation, a lifetime, or flexibility.
- **One-line answer:** every rule you leave to the user can be checked when the program runs, or made impossible to break before it does, and each costs something different.

**Terminology** (say each once, where it first appears): channel; message; sender, receiver; blocking; throughput, latency; queue; mutex; condition variable; one-shot channel; unsafe cell; maybe uninit, uninitialized; release, acquire, relaxed (recap); undefined behaviour; leak; panic; swap; compare and exchange (recap); one order of changes (total modification order, not named); drop implementation; take by value, move; arc (recap); allocation; lifetime; exclusive and shared borrow; split; thread handle; park, unpark; spurious wake-up (as "wake for no reason"); the `Send` and `Sync` traits; phantom data.

**Palette and roles** (the Rust series' kit): ground #16181d, panel #1f232b, text #f3efe6. Keywords violet, types and traits teal, values gold, functions blue, compiler errors red, successful runs green. **Threads:** main is cream #f3efe6 (in every test, main receives), the sending thread is orange #e08a5b, others slate #9aa3b5. Release gold #ffbf5e and acquire green #5fd99a on the two flag operations, as in the rest of the series. **Park:** evening greens #2c3a2f and #3f5a43, brick #8a4b3a with mortar #c9b79c, lamp-post iron #4a5058, the pin's head red #e0524a.

**Recurring elements** (not counted as devices):
1. the Rust code card, the terminal card and the compiler message card;
2. **thread lanes:** one horizontal track per thread, time running left to right;
3. **the drop site:** the wall with its loose brick and hollow (the cell), and the lamp post where the red pin means *ready*. Its state always matches the code's: pin in only after the message is inside;
4. **the two tokens** (from S4.1): a brass pin token for the sender, which becomes the pin when used, and a cut key for the receiver, which breaks in the brick when turned;
5. the countdown ring.

### Pause beats (4 s each)
1. **S2.5:** four misuses of the unsafe channel: send twice; send from two threads at once; receive twice; send and never receive. Three can cause undefined behaviour. Which can't? *(Never receiving: the message is leaked, which is safe. Sending twice races with a receiver that's reading; receiving a non-`Copy` value twice makes two owners.)*
2. **S3.6:** the same channel with two flags, or with one state byte, carrying a `u64`. How many bytes does each take? *(16 and 16: alignment rounds both up. With a one-byte message it's 3 and 2.)*
3. **S5.4:** a second `channel.split()` before the scope (halves no longer used), inside it, or after it. Which compile? *(Before and after. Inside is error E0499.)*

---

## S0. Cold open (~0.6 min)

**S0.1: Same mistake, three fates** *[pp. 78–86]*
> Here's one mistake: sending a second message on a channel built to carry exactly one. We'll build that channel several times. In the first version, this mistake can be undefined behaviour, and then anything at all could happen. In the second, the program stops with a clear message. In the third, it doesn't even compile. The same two lines each time. The difference is all in the design.

- *On screen:* three columns, each with the two `send` lines as that version writes them (`channel.send(…)` twice; in the third, `sender.send(…)` twice), and its fate under it: *undefined behaviour*; the terminal line `can't send more than one message!`; the compiler line ``error[E0382]: use of moved value: `sender` ``.

*Animation, slide S0-1 · Three hiding places* *(invented, Matter.js)*
- Three dead-drop hiding places in a row, one per column: a gap behind a loose brick, the hollow leg of a bench, a bird box on a post. Two paper slips, each carrying one `send` line, drop from above into each in turn, as physical bodies.
- The brick gap swallows both slips; the mortar round it shows a faint crack and a grey question mark. The bench leg takes the second slip and spits it straight back out with the panic line printed across it. The bird box's hole is cut to the size of one slip: the second hits the rim and bounces off; it never gets in, and the compiler line is written on the post below.
- Each column's fate lights only as the narration names it.

**S0.2: Title**
> One message, one sender, one receiver. Let's see how much of that the compiler can check for us.

- *On screen:* "Send It Once"; subtitle "building channels in Rust".

*Animation, slide S0-2 · The drop is loaded* *(invented, SVG)*
- The drop site's first appearance, at dusk: the wall, the loose brick, the lamp post with its light coming on.
- A gloved hand slides a folded note behind the brick, sets the brick flush, and pushes the red pin into the post. The note's edge, still visible in the mortar line, carries the title; the subtitle is on the pin's little paper flag.

## S1. A queue behind a lock (~2.1 min)

**S1.1: Many kinds of channel** *[p. 76]*
> A channel carries data from one thread to another. There are many kinds. Some connect exactly one sender to one receiver. Some accept messages from any number of threads, and some let several threads receive. Some make you wait, and some don't. Some are built for throughput, others for low latency. There's no single design that suits every use.

- *On screen:* *one to one*; *many to one*; *many to many*; then *blocking or not*; *throughput or latency*.

*Animation, slide S1-1 · Who sends to whom* *(D10 Chords, D3)*
- A ring of thread arcs in the series' colours. One arrow ribbon runs cream to orange: *one to one*. Three ribbons converge on one arc: *many to one*. Then ribbons cross in every direction: *many to many*. Each pattern holds for its phrase.
- Ribbons are drawn with `ribbonArrow`, so the direction reads. On "no single design", the ring slowly cycles through all three patterns once and stops on none.

**S1.2: A queue behind a lock** *[pp. 76–77]*
> The simplest channel needs no atomics at all. Take a queue that's quick to add to at the back and take from at the front: a vec deck. Put it in a mutex, so only one thread touches it at a time. Sending pushes a message onto the back. Receiving pops one off the front. If the queue is empty, the receiver waits on a condition variable, and each send wakes one waiting receiver. That's the whole channel: a struct with two fields and three short functions.

- *On screen:* the `Channel<T>` listing from `c5_mutex_channel`: the struct, `send` and `receive`.

*Animation, slide S1-2 · The notice case* *(invented, SVG)*
- The park's glass-fronted notice case on a post, with one padlock on its door: the mutex. Inside is a letter rack.
- A send: the padlock opens, an envelope slides into the back of the rack, the padlock closes, and a small bell on the case rings once (`notify_one`). A receive: the padlock opens and the front envelope comes out.
- The code lines light as their part happens.

**S1.3: Nothing to prove** *[p. 77]*
> Notice what's missing. No atomics, no unsafe code, and no thinking about the Send and Sync traits. A mutex and a condition variable can both be shared between threads, so the compiler works out that the channel can be too. And a waiting receiver doesn't hold the lock. Waiting unlocks the mutex, and locks it again before it returns.

- *On screen:* *no atomics · no `unsafe` · no `unsafe impl`*; `Mutex<VecDeque<T>>: Sync` and `Condvar: Sync` ⇒ `Channel<T>: Sync` (*illustration*: worked out by the compiler, never written).

*Animation, slide S1-3 · Tags that add up* *(invented, SVG)*
- Each field type in the struct carries a small teal `Sync` tag. The two tags slide up the struct and fuse into one tag on `Channel<T>`'s name, the way an automatic trait is worked out from the fields.
- On "a waiting receiver", the padlock from S1-2 is seen from the side: the receiver's key hangs back on its hook, and the padlock stays open while the bell is silent.

**S1.4: One lock for everyone** *[p. 77]*
> It's flexible: any number of threads can send and receive. But every send and every receive takes the same lock, so each one briefly holds up all the others, even when plenty of messages are ready. And if the queue has to grow its buffer, every sender and receiver waits while that one thread copies it.

- *On screen:* *every operation takes the same lock*; `push_back` ⇒ *grow and copy*.

*Animation, slide S1-4 · Pulled through one point* *(D09 Bundle, D3)*
- Twelve thread dots round a circle, eight senders and four receivers, with a loose curve from every sender to every receiver: a hairball.
- On "the same lock", the bundle tension rises from 0 to about 0.9, and every curve is pulled through one point in the middle, a padlock icon, into a single cable.
- On "grow its buffer", the cable pinches to a hairline at the padlock while a ghost rack beside it doubles in length, then the cable relaxes again.

**S1.5: No limit** *[p. 77]*
> One more thing. Nothing stops senders from sending faster than receivers can keep up, and nothing tells them to slow down. The queue just keeps growing, with no limit. Sometimes that's fine. Sometimes it's how a program runs out of memory.

- *On screen:* *the queue has no bound*; a counter of messages waiting (*illustration*).

*Animation, slide S1-5 · The swelling rack* *(Rapier balloon, untried)*
- The rack inside the glass notice case is now a rubber bag. Envelopes go in at four a second and come out at one; the bag swells with `setVolumeFactor`, set from the computed queue length, not from the physics.
- The bag presses against the glass and bulges between the frame's bars; the case's frame leans out of square. The counter beside it climbs. Nothing pops: the slide ends with the bag still growing.

## S2. One message, no safety net (~2.9 min)

**S2.1: A one-shot channel** *[p. 77]*
> From here on, one particular case: exactly one message, from one thread to another. That's called a one-shot channel. It's common: one thread starts some work, and waits for a single answer. You could keep the mutex and hold an option instead of a queue. That avoids allocating, but keeps the lock. Instead, build it from two tools you'd also use for a simple lock made of atomics. An unsafe cell, which lets you change data behind a shared reference if you can promise nobody else is touching it. And an atomic boolean, which here means: the message is ready.

- *On screen:* *one-shot channel: one message, one sender, one receiver*; `Mutex<Option<T>>`, struck through; `UnsafeCell` + `AtomicBool`.

*Animation, slide S2-1 · The hollow and the pin* *(invented, SVG)*
- The drop site in daylight. The loose brick slides out, and the camera looks into the hollow behind it: empty, dry, just big enough. Label: `UnsafeCell`.
- The red pin hovers beside the lamp post, not in it. Label: `ready: AtomicBool`.
- Off to the side, the notice case from S1, padlock and all, is wheeled out of frame.

**S2.2: Room for a message that isn't there** *[pp. 77–78]*
> Before anything is sent, there's no message. An option could say so, but the flag already does that job, and an option can cost space: for a sixty-four-bit number, it doubles the size. So use maybe uninit instead. It's an option without its own flag. You keep track of whether it holds a value, and almost all of its methods are unsafe. Then tell the compiler the channel can be shared between threads, as long as the message type can be sent between them.

- *On screen:* `pub struct Channel<T> { message: UnsafeCell<MaybeUninit<T>>, ready: AtomicBool }`; `unsafe impl<T> Sync for Channel<T> where T: Send {}`; `pub const fn new()`. Side note from `c5_sizes`: `Option<u64>`: 16 bytes; `MaybeUninit<u64>`: 8 bytes.

*Animation, slide S2-2 · Two hollows to scale* *(invented, SVG)*
- Two hollows side by side behind two bricks, drawn to scale, one byte per mortar course. The left one is `Option<u64>`: at its front sits a small wedge card marked *empty / full*, and behind it packing straw fills seven more bytes, sixteen in all.
- The right one is `MaybeUninit<u64>`: just the cavity, eight bytes deep. The red pin on the lamp post beside it lights up: the job the wedge card did is done outside the hollow.

**S2.3: Send: write, then release** *[p. 78]*
> To send, write the message into the cell, then store true in the ready flag. That store is a release. When the receiving thread loads true with acquire, everything written before the store, so the whole message, is visible to it. Sending twice would be dangerous: the receiver might be reading while the second write lands. For now, that's the caller's problem. Send is an unsafe function, with a note: only call this once.

- *On screen:* `/// Safety: Only call this once!` `pub unsafe fn send(&self, message: T)` with its two lines. Small badge: *edition 2024 warns: give the body its own `unsafe { }`*, with the cropped first line of the real warning, `warning[E0133]: dereference of raw pointer is unsafe and requires unsafe block`.

*Animation, slide S2-3 · Parcel first, then the pin* *(invented, SVG; thread lanes)*
- Two thread lanes along the bottom: orange (the sender) and cream (main). On the orange lane, the gloved hand pushes a parcel into the hollow, then pushes the pin into the lamp post; the pin's click is tinted gold (release).
- On the cream lane, a glance at the post is tinted green (acquire). When the glance finds the pin, a thin line runs back from the pin to the parcel, and the parcel is shown whole inside the hollow, never half in.

**S2.4: Receive, on trust** *[pp. 78–79]*
> Receiving has two parts. Is ready loads the flag with acquire. Receive reads the message out with assume init read, which simply believes there's a value there and copies it out. So receive is unsafe as well: call it only once, and only after is ready has said true. Hold it right, and it does exactly what it should. It's also easy to use, but only for someone who never makes a mistake. And there are many ways to hold it wrong.

- *On screen:* `pub fn is_ready(&self) -> bool { self.ready.load(Acquire) }` and `pub unsafe fn receive(&self) -> T` with its two-line doc comment.

*Animation, slide S2-4 · A hand that doesn't look* *(invented, SVG)*
- The bare hand reaches into the hollow without a glance at the lamp post. First time the parcel is there, and it comes out with it. Second time the hollow is empty, and the hand comes out holding a parcel-shaped outline in dashed line, stamped *assumed*.
- The word `unsafe` on `receive` is tinted red as the hand withdraws.

**S2.5: Four mistakes, and a pause** *[p. 79]*
> Here are four ways to misuse it. Send twice. Send from two threads at once. Receive twice. Or send, and never receive. Three of these can cause undefined behaviour. Which one can't? {pause} Never receiving. The message is simply never dropped, because maybe uninit doesn't know it holds anything. That's a leak, and leaking is safe in Rust, though it shouldn't happen without a reason. The other three really can. Send while the receiver is reading, and that's a data race. Receive a string twice, and two owners free one allocation. On this laptop the second drop crashed the program every time.

- *On screen:* four cards: *send twice*; *send from two threads at once*; *receive twice*; *send, never receive*. Answer: the first three are tagged *can be undefined behaviour*, the fourth *leak (safe)*. Then: *receive twice with a `String`: the second `drop` crashed the program, 200 of 200 runs* (*measured on one ARM64 laptop; undefined behaviour can do anything*).

*Animation, slide S2-5 · Three strikes* *(invented, SVG, with `lightning`)*
- Four cards on the wall, each with a tiny drawing of its misuse at the drop site. **Countdown: four cards, unmarked.**
- On the answer, `lightning` strikes the first three cards, one bolt each, in the order they were read; each is left scorched with its tag. The fourth card is untouched: its drawing shows the parcel still in the hollow, with a few leaves drifting onto the brick.
- Last, the measured line appears under the third card.

## S3. Panics instead of undefined behaviour (~3.3 min)

**S3.1: Check the flag first** *[pp. 79–80]*
> A clear panic is much better than undefined behaviour. Start with the easy one. Receive checks the flag itself, though it's still unsafe to call twice for now, with acquire, and panics with "no message available" if it's false. Now that check does the synchronizing, so is ready can drop to relaxed. It's only a hint. And it can't say true and then have receive find false: each atomic variable has one order of changes, so once this thread has seen true, it can't read the older false.

- *On screen:* from `c5_checked_step1`: `receive`, still `pub unsafe fn` with `/// Safety: Only call this once!`, now starting `if !self.ready.load(Acquire) { panic!("no message available!"); }`; then `is_ready` with `Relaxed`.

*Animation, slide S3-1 · Look before you reach* *(invented, SVG)*
- The bare hand now stops at the lamp post before it goes near the brick. No pin: a small enamel sign flips down over the brick reading *no message available!*, and the hand withdraws.
- On "relaxed", the separate glance from across the path (the `is_ready` hint) dims from green to slate: a glance, not a check.

**S3.2: Receive only once** *[p. 80]*
> Receiving twice is just as easy to stop. Instead of loading the flag, swap it to false. The first receive gets true and takes the message. Any later one gets false, and panics. And now receive isn't unsafe at all. The unsafe block moves inside it, with a comment that says why it's fine. The channel takes on the responsibility, instead of its user.

- *On screen:* `receive` with `if !self.ready.swap(false, Acquire)`, the function no longer `unsafe`, and `// Safety: We've just checked (and reset) the ready flag.`

*Animation, slide S3-2 · The copy that never forms* *(invented, SVG, with `linearProgressivePixelate`)*
- The first receive is one motion: the pin comes out of the post as the parcel comes out of the hollow.
- A second hand reaches in. A ghost copy of the parcel starts to form in its palm, and `linearProgressivePixelate` takes it apart from left to right as the enamel sign flips down.
- Then the word `unsafe` lifts off the function's signature and settles on the block inside, beside its comment.

**S3.3: Send only once** *[pp. 80–81]*
> Sending is harder. The ready flag only says that a send has finished. To stop a second send that starts while the first is still writing, you need to know that one has started. So add a second flag: in use. Send swaps it to true before it touches the cell, and panics if it was already true. Relaxed is enough here. There's only one order of changes to in use, so exactly one swap can ever see false, and only that send touches the cell.

- *On screen:* the struct with `in_use: AtomicBool, // New!`; `send` with `if self.in_use.swap(true, Relaxed) { panic!("can't send more than one message!"); }`.

*Animation, slide S3-3 · One ribbon* *(invented, Matter.js)*
- A single white ribbon hangs from the railing beside the wall: the in-use flag. Two gloved hands, orange and slate, reach for it from either side at the same moment, drawn as Matter.js bodies on short arms.
- The orange hand catches the ribbon and ties it round the railing: in use. The slate hand closes on the bare railing a frame later, swings past, and its parcel drops into a red tray marked `can't send more than one message!`. Which hand wins is fixed in the script; the physics is only for the swing.
- Under the railing, the ribbon's whole history is one short strip: *untied ⇒ tied*. One change, so only one hand can ever have seen it untied.

**S3.4: Clean up what's left** *[p. 81]*
> Last, the message that's sent and never received. The ready flag already says whether there's one in the cell, so give the channel a drop implementation that checks it, and drops the message. No atomic operation is needed. Drop gets a mutable reference, which proves that no other thread can be looking, so get mut reads the flag and the cell directly. Now the channel is fully safe to use, and it doesn't leak.

- *On screen:* `impl<T> Drop for Channel<T>` with `*self.ready.get_mut()` and `self.message.get_mut().assume_init_drop()`. Two terminal lines from `c5_drop_unread`: the first channel prints nothing; the checked one prints `dropped: sent on the checked channel`.

*Animation, slide S3-4 · Closing time* *(invented, SVG, with `filmBurn`)*
- Two drop sites side by side at nightfall, each with a parcel in the hollow and the pin in: on the left the first, unsafe channel; on the right the checked one.
- The park gate swings shut across both (the end of the channel's scope). On the right, before it closes, the parcel burns away from its edges with `filmBurn`, and the pin drops out. On the left, the gate closes on a parcel that is still there, and stays there.

**S3.5: Try it** *[pp. 81–82]*
> Time to try it. Main starts a scoped thread that sends hello world, then unparks main. Main parks until the message is ready, then receives it. Parking puts a thread to sleep until another thread unparks it, and it can wake early, so it checks in a loop. This runs cleanly. Now duplicate the send line. The second send panics with our message. Then main panics as well, because one of its scoped threads did.

- *On screen:* the test program; the terminal card, empty, with a green clean exit; then the duplicated `channel.send("hello world!");` and the real output of `c5_checked_send_twice`, *output trimmed*: `thread '<unnamed>' (83130652) panicked at …:28:13:` / `can't send more than one message!` / `thread 'main' (…) panicked at …:62:5:` / `a scoped thread panicked`.

*Animation, slide S3-5 · Hello along the curve* *(three.js Flow along a curve, untried)*
- Two thread lanes become two rails in shallow perspective: orange (the scoped thread) low, cream (main) high, joined by one smooth S-curve.
- `hello world!` is a ribbon of 3D letters that bends along the curve as it slides up (`Flow` from `CurveModifier`), and settles on main's rail at `receive`.
- For the second run, a second copy of the letters starts up the curve, jams at the first bend and stops, the letters piling into each other and turning red, while the first copy has already arrived.

**S3.6: One byte smaller, and a pause** *[p. 83]*
> One variation. Two booleans really encode four states: empty, writing, ready, and reading. So use a single atomic byte, and compare and exchange it from the state you expect to the next one. Send moves it from empty to writing, then stores ready. Receive moves it from ready to reading. That saves a byte. For a channel that carries a sixty-four-bit number, how many bytes does each version take? {pause} Sixteen, and sixteen. The number needs eight-byte alignment, so both versions round up to sixteen, and the saved byte becomes padding. With a one-byte message, it's three against two. Whether a byte is saved depends on what's next to it.

- *On screen:* `const EMPTY: u8 = 0; const WRITING: u8 = 1; const READY: u8 = 2; const READING: u8 = 3;`, then the two `compare_exchange` calls (`EMPTY, WRITING` and `READY, READING`). Question: *two flags* vs *one state byte*, carrying a `u64`. Answer from `c5_sizes`: `16` and `16`; with a `u8` message, `3` and `2`.

*Animation, slide S3-6 · Byte strips* *(invented, SVG)*
- First, the four states as four positions of one brick on a dial: flush and empty; half out with a gloved hand (*writing*); flush with the pin in (*ready*); half out with a bare hand (*reading*). The dial steps round as each name is said.
- **Countdown: two empty strips of byte cells, one per version.**
- Answer: each strip fills in turn: eight gold cells of message, then two slate flag cells or one, then grey padding up to sixteen. The byte the second version saved turns grey too. Then both strips shrink to the one-byte message: three cells and two, no padding.

## S4. Let the types say "once" (~2.5 min)

**S4.1: Spend it to use it** *[p. 84]*
> We've made misuse safe. Better would be a compiler error. To let something happen only once, take it by value. If the type isn't copy, calling the method moves it away, and it can't be called again. So split the channel into two objects. A sender, whose send takes self, and a receiver, whose receive takes self. Calling channel gives you one of each. You can move them anywhere, but you can never duplicate them.

- *On screen:* `pub fn channel<T>() -> (Sender<T>, Receiver<T>)`; `impl<T> Sender<T> { pub fn send(self, message: T) }`; `impl<T> Receiver<T> { pub fn is_ready(&self) -> bool; pub fn receive(self) -> T }`.

*Animation, slide S4-1 · Tokens that are spent* *(invented, SVG)*
- The two tokens' first appearance: a brass pin token (`Sender`) in the gloved hand, a cut key (`Receiver`) in the bare one.
- The pin token is pushed into the lamp post, where it *becomes* the red pin; the hand is empty. The key turns in the brick, the brick opens, and the key's bow snaps off in the lock; that hand is empty too. Neither hand can reach for its token a second time: there's nothing left to reach for.

**S4.2: Two owners** *[pp. 84–85]*
> Now there are two objects, and either one might outlive the other. So who owns the cell and the flag? Both of them. Put the channel in an arc: a shared allocation that counts its owners, and is freed when the last one lets go. The channel type becomes private, just a detail. And the in use flag is gone. The types already guarantee a single send.

- *On screen:* `pub struct Sender<T> { channel: Arc<Channel<T>> }`, `pub struct Receiver<T>` likewise, `struct Channel<T> { // no longer pub`; then `channel()` with `Arc::new(Channel { … })` and `(Sender { channel: a.clone() }, Receiver { channel: a })`. `in_use` struck through.

*Animation, slide S4-2 · Held by two ropes* *(invented, Rapier ropes)*
- The brick, hollow and all, is lifted out of the wall and hangs in the air, held by two Rapier ropes: one to the pin token's ring, one to the key's ring. It sways and settles. A small counter on the brick reads `2`.
- On "the in use flag is gone", the white ribbon from S3-3 unties itself from the railing and blows out of frame.

**S4.3: Send can't fail** *[p. 85]*
> The methods barely change. They move onto the type that should have them, and send and receive take self by value. Send can no longer panic: its one rule is now checked before the program ever runs. Receive can still panic, if it's called before the message is ready. And it still swaps the flag back to false, so the drop implementation knows whether a message was left behind.

- *On screen:* `impl<T> Sender<T> { /// This never panics. :) pub fn send(self, message: T) { … } }` and `impl<T> Receiver<T>` with `is_ready` and `receive` (`swap(false, Acquire)` and its panic).

*Animation, slide S4-3 · The sign comes down* *(invented, SVG)*
- A small enamel sign is bolted to the lamp post: *can't send more than one message!*. Its four bolts turn out one by one, and the sign is lifted away: the pin token can only be used once anyway.
- The other sign, *no message available!*, stays on the brick, and a short pulse runs over it on "receive can still panic".

**S4.4: The last owner tidies up** *[pp. 85–86]*
> Dropping works through the arc. When the sender or the receiver goes away, the count goes down by one. When the second one goes, the count reaches zero. The channel itself is dropped, and its drop implementation gets rid of any message that was sent and never received. The test program barely changes. It still parks and unparks by hand, for now.

- *On screen:* `c5_typed`'s three lines, in order: `sender gone` / `unread message dropped` / `receiver gone`.

*Animation, slide S4-4 · Lights out, last one leaving* *(invented, SVG)*
- The park gate's lodge has a small counter in its window reading `2`. The pin token's holder leaves through the gate: `1`, and the first terminal line prints.
- The key's holder leaves: the counter turns to `0`, the lodge light goes out, and as it does the hollow is emptied and the brick returns flush to the wall. The second line prints exactly at the `0`, then the third.

**S4.5: Caught before it runs** *[p. 86]*
> Now try sending twice. This time there's no panic, because there's no program. The compiler says the sender was moved by the first call, since send takes ownership of it, and it can't be used again. The mistake that was undefined behaviour, and then a panic, is now an error message.

- *On screen:* the compiler card, *output trimmed*: ``error[E0382]: use of moved value: `sender` ``, the two source lines with `` `sender` moved due to this method call `` and `value used here after move`, and the note `` `Sender::<T>::send` takes ownership of the receiver `self`, which moves `sender` ``.

*Animation, slide S4-5 · The bird box* *(callback to S0-1)*
- The three hiding places return, frozen as they ended. The camera moves to the bird box, and the compiler line on its post is replaced by the real E0382 card, which unfolds downward.
- The `----` underline beneath the first call is drawn as the pin token being carried away; the `^^^^^^` beneath the second is an empty glove.

**S4.6: The price** *[pp. 86–87]*
> Making misuse impossible removed a flag and a check. But it brought in something new. Two owners need an arc, and an arc is a heap allocation. Safety, convenience, flexibility, simplicity, performance. Making one of these better often costs another.

- *On screen:* *safety*; *convenience*; *flexibility*; *simplicity*; *performance*; then *`Arc::new` allocates*.

*Animation, slide S4-6 · Five tiles and a magnet* *(Matter.js magnetism, untried)*
- Five word tiles lie loose on a park table. The `Sender`/`Receiver` pair sits in the middle as a magnet: every step, each tile gets a force towards it or away from it.
- *Safety* and *convenience* slide in and click against the pair. *Performance* drifts the other way, towards a small heap icon at the table's edge marked *allocation*, and stops there. *Flexibility* and *simplicity* barely move. The forces are scripted per tile; only the sliding is simulated.

## S5. Borrow it instead (~2.2 min)

**S5.1: Let the caller provide it** *[p. 87]*
> To avoid the allocation, trade away a little convenience. Let the user own the channel, as a local variable for example, and have the sender and the receiver borrow it. The channel type is public again. The sender and the receiver each hold a reference to it, with a lifetime, so the compiler knows how long they may use it. The channel lives in the caller's own variable, and each half is just one reference.

- *On screen:* `pub struct Channel<T>` again; `pub struct Sender<'a, T> { channel: &'a Channel<T> }`; `pub struct Receiver<'a, T> { channel: &'a Channel<T> }`.

*Animation, slide S5-1 · Back into a wall you own* *(invented, SVG)*
- The brick that hung from two ropes in S4-2 is lowered back into a wall again, but this time it's the low front wall of one house's own garden, with its gate and house number: the caller's local variable, not a shared allocation.
- The two ropes shorten into two short leads from the tokens to the brick, each with a small tag reading `'a`. A heap icon in the corner is crossed out.

**S5.2: One exclusive borrow, cut in two** *[pp. 87–88]*
> They come from split. Split borrows the channel exclusively, through a mutable reference, and returns a sender and a receiver that share it, for the same lifetime. While either one exists, the channel is still borrowed, so nothing else can touch it or move it. And before it hands them out, split overwrites the channel with a fresh, empty one.

- *On screen:* `pub fn split<'a>(&'a mut self) -> (Sender<'a, T>, Receiver<'a, T>) { *self = Self::new(); (Sender { channel: self }, Receiver { channel: self }) }`.

*Animation, slide S5-2 · The sheet on the rod* *(P04 CutSheet, Rapier)*
- One violet sheet hangs from a rod labelled `channel`, the whole width of the rod: `&'a mut`, the exclusive borrow.
- A blade runs down the sheet's middle, top to bottom, along the cloth's grid, so the cut edge is jagged. Unlike a falling cut, both halves stay pinned to the same rod and swing gently apart: the left tinted orange, `Sender<'a>`; the right cream, `Receiver<'a>`.
- A third hook slides along the rod looking for room and finds none while the halves hang there.

**S5.3: Why the reset** *[p. 88]*
> Why the reset? Once both halves are gone, the borrow ends, and split can be called again on the same channel. If the last message was never received, the ready flag is still set, and a new receiver could read the old message while a new sender writes over it. Overwriting the channel drops the old one, message and all, through the same drop implementation. One more detail: you can leave the lifetimes out of split's signature. Today's compiler accepts that, but warns that hiding them is confusing.

- *On screen:* `*self = Self::new();` highlighted; `c5_borrow`'s lines: `halves gone, message still inside` / `old unread message dropped` / `split again`. Small card: `pub fn split(&mut self) -> (Sender<T>, Receiver<T>)` with the real warning, *output trimmed*: `warning: hiding a lifetime that's elided elsewhere is confusing` and its help line ending `(Sender<'_, T>, Receiver<'_, T>)`.

*Animation, slide S5-3 · Pushed out by a fresh brick* *(invented, SVG)*
- The garden wall in the late afternoon: a parcel left in the hollow, the pin still in, both leads gone.
- `split` slides a brand-new, empty brick into the front of the gap. It pushes the old brick out of the back of the wall whole, parcel and pin with it, into a skip, where the second terminal line prints. Only when the new brick sits flush are two new leads tied to it.

**S5.4: Try it, and a pause** *[pp. 88–89]*
> The test needs one extra line: the channel is created first, before the scope, so it outlives both halves. Now, where could a second call to split go? Before the scope, once the first halves aren't used any more. Inside the scope. Or after it. Which of these compile? {pause} Before and after are fine. Inside the scope, the sender and the receiver still borrow the channel, and the compiler refuses a second mutable borrow. Compared with the arc version, the cost to the user is that one line.

- *On screen:* the test with `let mut channel = Channel::new();` above `thread::scope`; three marked positions for `channel.split()`. Answer: ✓ before; ✗ inside, with ``error[E0499]: cannot borrow `channel` as mutable more than once at a time`` (`c5_borrow_split_inside`, *output trimmed*); ✓ after (`c5_borrow_split_outside`).

*Animation, slide S5-4 · Wet cement* *(invented, SVG)*
- The listing is drawn as a park path running down the screen, one paving slab per line.
- **Countdown: three ghost `split()` markers stand on three slabs (before, inside, after); nothing else.**
- Answer: from the first `split()` down to the scope's closing brace, the slabs turn to freshly laid cement, dark and glossy, with a *keep off* sign at the top: the borrow. The marker on the wet stretch sinks and leaves a red footprint, and the E0499 card appears beside it; the two on dry slabs turn green.

## S6. Wait for it (~2.0 min)

**S6.1: Who to wake?** *[p. 89]*
> Every test so far did the waiting by hand: park until ready, and unpark after sending. Let's build that in. To unpark the receiver, the sender needs to know which thread to wake. A thread handle says exactly that, so the sender stores one: the receiving thread. But there's a catch. If the receiver were moved to another thread, the sender would still wake the old one.

- *On screen:* `pub struct Sender<'a, T> { channel: &'a Channel<T>, receiving_thread: Thread, // New! }`.

*Animation, slide S6-1 · The wrong bench* *(invented, SVG)*
- The pin token now carries a small brass tag on a chain engraved *bench 3*: the receiving thread. The bare hand's key waits on bench 3.
- Then, as a "what if" in dashed outline, the key is carried to bench 7. The tag still says *bench 3*: a bell rings over the empty bench 3, while on bench 7 the key waits, and the light around it slowly goes from evening to night.

**S6.2: Keep the receiver at home** *[pp. 89–90]*
> So keep the receiver on the thread that created it. A type that doesn't implement Send can't be moved to another thread. Raw pointers aren't Send, so the receiver gets a phantom data of a raw pointer: a marker that takes up no space, but makes the type act as if it held one. Split fills in the new fields: the current thread, for the sender to wake, and the marker, for the receiver. That's right, because the receiver is handed out on this thread, and now it can never leave.

- *On screen:* `pub struct Receiver<'a, T> { channel: &'a Channel<T>, _no_send: PhantomData<*const ()>, // New! }`; the new `split` with `receiving_thread: thread::current(), // New!` and `_no_send: PhantomData, // New!`. From `c5_blocking`: `Receiver<u64>`: 8 bytes; `Sender<u64>`: 16 bytes.

*Animation, slide S6-2 · A negative of a pointer* *(invented, SVG, with `invert`)*
- The key token hangs from a paper size tag reading *8 bytes*. Beside it, a raw pointer appears as a photographic negative (`invert`): an outline present in the picture with no substance to it.
- The negative is laid on the key's back, and the tag doesn't change. But a short chain clicks onto the key's bow and locks to bench 3: *not `Send`*.
- Below, the pin token's tag reads *16 bytes*: the reference plus the thread's brass tag.

**S6.3: Park in a loop** *[p. 90]*
> Send now stores the message, sets the flag, and then unparks the receiving thread. Receive no longer panics. It swaps the flag, and if there's no message yet, it parks, and tries again. It has to loop. A parked thread can wake for no reason, or because something else unparked it. So after waking, it checks the flag again.

- *On screen:* the new `send` ending `self.receiving_thread.unpark(); // New!`; `receive` with `while !self.channel.ready.swap(false, Acquire) { thread::park(); }`.

*Animation, slide S6-3 · The swing that looks over the wall* *(invented, Matter.js)*
- A park swing hangs just behind the garden wall: a cream seat on two chains (Matter.js constraints), still: parked. Only from the top of its arc can it see over the wall to the lamp post; that look is the `swap`.
- A grey gust nudges it (woken for no reason). It rises, looks at the top of its arc, finds no pin, swings back down, and its arcs die away until it hangs still again.
- Then an orange push, `unpark()`. The pin has gone in meanwhile, so at the top of this arc the swing stops dead in the air (the swap returned true) and the parcel lifts out of the hollow onto its seat.
- The gust and the push are scripted impulses; when each arc peaks, and what it finds there, is computed from the script. The physics only swings and damps the seat.

**S6.4: What it cost** *[pp. 90–91]*
> Now the test is short: send on one thread, receive on the other. That's clearly nicer. But it traded some flexibility. Only the thread that called split can receive. Swap the two lines, so the spawned thread does the receiving, and the program no longer compiles: the raw pointer in the phantom data can't be sent between threads. Depending on what you need, that's fine, useful, or very inconvenient. Removing it would cost more complexity.

- *On screen:* the test from `c5_blocking`; then the swapped version from `c5_blocking_swapped` and the compiler card, *output trimmed*: ``error[E0277]: `*const ()` cannot be sent between threads safely``, ``note: required because it appears within the type `PhantomData<*const ()>` `` and ``note: required because it appears within the type `Receiver<'_, &str>` ``.

*Animation, slide S6-4 · Chained to its thread* *(invented, SVG, with `irisWipe`)*
- Two thread lanes hold the test's two lines. The lines trade places: the receive line tries to move down to the spawned thread's lane, carrying the key token with it.
- The key's chain, fixed to main's lane, pulls taut and holds. An `irisWipe` closes in on main's lane until only the key, its chain and the receive line are inside the circle. The E0277 card lands outside it.

## S7. Every version traded something (~1.1 min)

**S7.1: The walk back** *[pp. 76–91]*
> Look back at what we built. A mutex and a queue: flexible and simple, but every operation takes the lock, and the queue can grow forever. A one-shot channel with no checks: fast, and easy to misuse. Run-time checks: misuse becomes a panic. Two owning types: misuse becomes a compile error, at the cost of an allocation. Borrowing: no allocation, but lifetimes to deal with. And blocking: convenient, but the receiver can't move. Each step made one thing better, and paid for it with something else.

- *On screen:* six arches, each with its version's key line and its trade, gains in gold, costs in slate.

*Animation, slide S7-1 · The covered walk* *(T03 Flythrough, three.js)*
- The camera flies along the park's covered walk, a pergola tunnel of climbing roses, through six arches, one per version, and pauses at each on its cue.
- Each arch carries a plaque with the version's key line (`Mutex<VecDeque<T>>`; `unsafe fn send`; `in_use.swap`; `send(self, …)`; `split(&mut self)`; `PhantomData<*const ()>`) and, beneath it, the trade: gold for what it gained, slate for what it paid. Fog hides the arches still ahead.

**S7.2: Choose for a use** *[p. 91]*
> You could build twenty more one-shot channels, each with slightly different trade-offs. That's the point. There's no best channel, only the best one for a particular use. But the tools we used travel well. Panic, rather than allow undefined behaviour. Take by value, to allow something once. Split an exclusive borrow, to share safely. And leave out Send, to keep a value on its thread.

- *On screen:* four lines: *panic, not undefined behaviour*; *take by value: only once*; *split an exclusive borrow*; *not `Send`: stays on its thread*.

*Animation, slide S7-2 · Four drops along the wall* *(callback to S0-2)*
- Back at the drop site from S0-2, at dusk. The pin is pulled, the brick slides flush: this drop is done.
- Along the rest of the wall, four other bricks are loose. As each lesson is said, a folded note with that lesson printed on it is slipped behind one of them, and a pin goes into a lamp post above it. The last frame holds the wall with four notes in place and four pins lit.

---

## Appendix A: Checks and corrections

1. **`../check/check.py`:** all 19 `c5_*` cases match their recorded results: every version of the channel (mutex, unsafe one-shot, the first run-time check, run-time checked, single state byte, `Arc`, borrowing, blocking) with the source's test programs; every panic and compiler message the outline shows; sizes; and stress runs (20,000 rounds each of the checked, `Arc` and blocking channels with a fresh `String` per round, all intact; two threads sending at once on the checked channel: exactly one panicked in 5,000 of 5,000 rounds). Details in `check/MEASURED.md`.
2. **The first, unsafe channel warns in edition 2024.** As printed, `unsafe fn send` and `unsafe fn receive` do unsafe things in their bodies without an `unsafe { }` block: three `warning[E0133]` (`unsafe_op_in_unsafe_fn`). It still compiles and runs (`c5_unsafe_oneshot`; the same three warnings for the first checked `receive`, `c5_checked_step1`). S2.3 shows the printed code with a badge and the warning's first line. The later versions already put their unsafe operations in blocks.
3. **The panic looks different today.** The source prints `thread '<unnamed>' panicked at 'can't send more than one message!', src/main.rs`. rustc 1.98.1 prints the location line with a thread number (`thread '<unnamed>' (83130652) panicked at …:28:13:`) and the message on its own line. The source doesn't mention what follows: main also panics, `a scoped thread panicked`, exit code 101 (`c5_checked_send_twice`). S3.5 says so. Main doesn't hang, even though the panicking thread never calls `unpark`: the scope wakes main when its last thread ends.
4. **The E0382 note** reads today `` `Sender::<T>::send` takes ownership of the receiver `self`, which moves `sender` `` (the source: "this function takes ownership of the receiver `self`…"). S4.5 shows today's.
5. **Eliding the lifetime of `split`** (p. 88) is still allowed and still means the same thing, as the source says, but rustc 1.98.1 now warns: `hiding a lifetime that's elided elsewhere is confusing` (`mismatched_lifetime_syntaxes`) and suggests `Sender<'_, T>` (`c5_borrow_elided`). S5.3 mentions it.
6. **"The compiler will helpfully suggest adding them"** (p. 88) is true: `error[E0726]: implicit elided lifetime not allowed here`, `help: indicate the anonymous lifetime` (`c5_borrow_no_lifetime`). Not shown in the video.
7. **"An `Option` could waste valuable space"** (p. 77) depends on the message type. For `u64` it's 16 bytes against 8; for `String`, which has room for "nothing" already, both are 24 (`c5_sizes`). S2.2 uses `u64`.
8. **"Save one byte"** (p. 83) depends on alignment. Carrying a `u64`, both versions are 16 bytes; carrying a `u8`, 3 and 2; `[u8; 7]`, 9 and 8 (`c5_sizes`). This is pause 2.
9. **"`VecDeque::push`"** (p. 77) is a slip for `push_back`, which the code uses. The narration says "grow its buffer".
10. **The mutex channel notifies after unlocking**, as the source says: the guard in `send` is a temporary, dropped at the end of its statement.
11. **The double-receive crash** (S2.5) is not a check case, because it's undefined behaviour: a scratch program receiving a `String` twice from the unsafe channel printed both copies, then died with a trace trap at the second `drop`, 200 of 200 runs (`check/MEASURED.md`). The slide labels it as one machine's outcome.
12. **Not demonstrated:** the data race from two concurrent `send`s on the unsafe channel (nothing here detects it), and the cost of the mutex channel (S1.4 is the source's argument, not a measurement).
13. **"Can cause", in S2.5.** Sending twice is a data race only when the second write overlaps a receive, and receiving twice is only a problem for a message that isn't `Copy` (a `&str` copied twice is harmless; a `String` is freed twice). The source says "might" for the first and names non-`Copy` types for the second; the pause question says "can cause" for that reason.
14. **`PhantomData<*const ()>` also makes `Receiver` not `Sync`.** The source doesn't say so, and it doesn't matter here: `receive` takes `self`. Not in the video.

## Appendix B: Coverage

| PDF pages | Topic | Beats |
|---|---|---|
| 76 | kinds of channel; trade-offs | S1.1 |
| 76–77 | `Mutex<VecDeque>` + `Condvar` channel; inferred `Sync`; `wait` unlocks | S1.2, S1.3 |
| 77 | costs: one lock, reallocation, no bound | S1.4, S1.5 |
| 77 | one-shot channels; `Mutex<Option>`; `UnsafeCell` + `AtomicBool` | S2.1 |
| 77–78 | `MaybeUninit`; struct; `unsafe impl Sync`; `new` | S2.2 |
| 78 | unsafe `send`, release | S2.3 |
| 78–79 | `is_ready`, unsafe `receive` | S2.4 |
| 79 | misuses; leaking | S2.5 |
| 79–80 | receive checks; `is_ready` relaxed; one order of changes | S3.1 |
| 80 | `swap`; safe `receive` | S3.2 |
| 80–81 | `in_use`; relaxed swap | S3.3 |
| 81 | `Drop` with `get_mut` | S3.4 |
| 81–82 | test with park/unpark; the double-send panic | S3.5 |
| 83 | one `AtomicU8` with four states | S3.6 |
| 84 | taking `self` by value; `Sender`/`Receiver` interface | S4.1 |
| 84–85 | `Arc`; private `Channel`; `channel()` | S4.2 |
| 85 | methods; `send` can't panic | S4.3 |
| 85–86 | `Drop` through `Arc`; test | S4.4 |
| 86 | E0382 | S4.5, S0.1 |
| 86–87 | trade-offs; the allocation | S4.6 |
| 87 | borrowing: `Sender<'a, T>`, `Receiver<'a, T>` | S5.1 |
| 87–88 | `split`, the reset, elision | S5.2, S5.3 |
| 88–89 | test; second `split` calls | S5.4 |
| 89 | `Thread` handle in `Sender` | S6.1 |
| 89–90 | `PhantomData<*const ()>`; new `split` | S6.2 |
| 90 | `unpark` in `send`; `park` loop in `receive` | S6.3 |
| 90–91 | test; swapped lines don't compile; flexibility | S6.4 |
| 91 | summary | S7.1, S7.2 |

*Dropped:* the remark about spending "an unhealthy number of hours" on twenty more variants (kept only as "twenty more"); the tip that `split`'s signature can be written without `'a` is kept only as the warning in S5.3.

## Appendix C: Pronunciation

- `VecDeque`: "vec deck". `Condvar`: always "condition variable". `Mutex`: "mutex".
- `MaybeUninit`: "maybe uninit" (MAY-bee un-IN-it). Test it in the voice; if it's unclear, say "maybe uninitialized" throughout. `assume_init_read`: "assume init read". `assume_init_drop` isn't spoken.
- `UnsafeCell`: "unsafe cell". `get_mut`: "get mut". `is_ready`: "is ready". `in_use`: "in use".
- `PhantomData`: "phantom data". `*const ()`: "a raw pointer"; never read out as symbols.
- `Arc`: "arc", lower-key, like the word. `Send` and `Sync` as traits: "the Send trait" where "send" could be heard as the verb.
- `u64` is spoken "a sixty-four-bit number" and `u8` "a one-byte message"; neither name is read out.
- The type parameter `T` and the lifetime `'a` are never spoken ("the message type", "a lifetime").
- "hello world" plainly. Error codes are never spoken.

## Appendix D: Device ledger

S0-1 three hiding places: brick, bench leg, bird box (Matter.js) · S0-2 a note behind a brick, a pin in the post · S1-1 D10 Chords, who sends to whom · S1-2 the locked notice case with a bell · S1-3 `Sync` tags that add up · S1-4 D09 Bundle, every link pulled through one padlock · S1-5 Rapier balloon, a rack that swells against the glass · S2-1 the hollow and the hovering pin · S2-2 two hollows to scale, with packing straw · S2-3 parcel first, then the gold pin · S2-4 a hand that doesn't look, holding an assumed parcel · S2-5 `lightning` on three cards, leaves on the fourth · S3-1 an enamel sign flips down · S3-2 `linearProgressivePixelate`, the copy that never forms · S3-3 one ribbon, two hands (Matter.js) · S3-4 `filmBurn` at closing time · S3-5 three.js Flow, hello along the curve · S3-6 a brick dial and byte strips · S4-1 tokens that are spent · S4-2 a brick held by two ropes (Rapier) · S4-3 a sign unbolted · S4-4 the lodge counter, lights out · S4-5 callback to the bird box · S4-6 Matter.js magnetism, five tiles · S5-1 back into a garden wall you own · S5-2 P04 CutSheet, cut down the middle, both halves on one rod · S5-3 a fresh brick pushes the old one out · S5-4 wet cement on the path · S6-1 the wrong bench · S6-2 `invert`, a negative of a pointer · S6-3 a swing that looks over the wall (Matter.js) · S6-4 `irisWipe` on a chained key · S7-1 T03 Flythrough, the covered walk · S7-2 callback to the drop site.

**Gallery IDs and untried ideas used** (each once): D10 Chords (S1-1); D09 Bundle (S1-4); Rapier balloon, `setVolumeFactor` (S1-5); three.js Flow along a curve (S3-5); Matter.js magnetism (S4-6); P04 CutSheet (S5-2); T03 Flythrough (S7-1).

**Rejected because earlier outlines use them:** a pneumatic tube or dumbwaiter for the channel, left-luggage lockers for the one-shot cell, a cloakroom or coat check for tokens, a relay baton for handing over (all in earlier outlines); a chalk mark for the ready signal (*While You Wait*, *What Runs Next* and others), replaced by a drawing pin in a lamp post; a lifetime drawn as a bar beside the code (*Model-Checked Rust* part 4), and then a rope barrier (*Why3* parts 7 and 17), replaced by wet cement on a path; letterboxes in a wall (*Share Without Racing*, *Why3* part 4), replaced by three hiding places; a trowel (*Why3* part 10), replaced by a new brick pushing out the old; a gate letting balls through for the in-use check (M05, in the ledger), replaced by one ribbon and two hands; a marble run for the receive loop (*More Than an Address*, *Pause and Try*; the gallery's untried idea), and then a leaf circling a fountain basin (a fountain in *Proofs That Last*, rejected again in *Why3* part 14; a leaf riding a swirl in *Close Enough*), both replaced by a swing that looks over the wall.
