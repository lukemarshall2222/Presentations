# Send, Wait, Time Out *(working title)*
### Channels, timekeepers and big messages in R-T-I-C: a wait queue between tasks, what happens when it fills or one end goes away, waiting for time with and without a limit, the queue of wake-up times inside, and passing a pointer instead of a buffer

*An outline for a presentation of part of the RTIC v2.x user documentation, read from `material/RTIC-docs.pdf` (a 102-page browser print of rtic.rs/2/book), pages 51–64 ("Communication over channels", "Delay and Timeout using Monotonics"), 71–74 ("Using indirection for faster message passing") and 80–81 ("The magic behind Monotonics"). Text extracted with pymupdf; every listing was compared with the extracted text by `check/check.py`. Bracketed page tags after each heading are for production only.*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final. Video 5 of a planned six on this source; it stands alone.
- **It is standalone.** It never says "the book", "the guide", "the documentation", "this chapter", "section", "page" or "figure", and never refers to another video. S0-2 re-teaches the four ideas it relies on (software task, await, init, hardware task) in a sentence each.
- **R-T-I-C is spelled out** whenever it's spoken ("R-T-I-C", user rule). On screen it is written RTIC. The narration below is already in spoken form (Appendix B).
- **Every value is checked.** The five channel programs' outputs are the source's own; `check/check.py` reproduces each one exactly from a model (a cooperative executor and a bounded channel). The timeout times, the drift numbers, the timer-queue order, the counter wrap periods, the read race and the copy counts come from the same file, which writes `check/values.json`. Values the source doesn't give (the drift example's 50 ms of work, the timer-queue arrivals, the 16-bit race) are labelled *illustration* on screen.
- **One correction the video makes plainly** (S8.2): the memory-pool listing declares blocks that hold one byte each, so `P.alloc(128)` boxes the number 128, not a 128-byte buffer, whatever its comments say. Appendix A.2 lists the source's other slips.
- **Short gaps between scenes:** about 0.6 s, no end holds. **Three pause beats** (S2.2, S4.2, S6.4), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.**
  - Each animation shows what the narration is on: one moving idea per slide, moving only while the narration is on it. During each countdown only the question, its listing and the ring show; nothing moves or hints.
  - **The world is a hill-top observatory's time service and message room,** used lightly and only where it shows the mechanism. Messages travel on a **canister line** (an overhead wire runway, like an old shop's cash railway) from launchers at the senders' counters to one receiving desk; time is kept by star transits and a time ball; the wake-up times wait in an **almanac**; big data lives in the plate-and-catalogue library. Everything drawn from this world is tagged *illustration*.
  - **Recurring elements** (not counted as devices):
    - **R1, the canister line:** a thin wire runway along the top of the frame, rising gently from left to right. On the left, one launcher per sender (a small brass mount with a pull cord, labelled with the sender's name); along the wire, a row of **cradles**, one per unit of capacity; on the right, the **receiving desk** with a catch-arm. Messages are small brass **canisters** with their value engraved on the side. Introduced in S1-1; its capacity changes with the program shown.
    - **R2, the time rule:** a horizontal ruler along the bottom third, marked in milliseconds, with a thin amber **now** needle that moves only in virtual time. Introduced in S5-1.
    - **R3, the console strip:** a dark mono strip along the bottom edge where program output prints line by line, each line in its task's colour.
    - **R4, task cards:** small rounded cards with the task's name: **mint** for software tasks, **signal orange** for hardware tasks, **steel blue** for init.
    - **R5, the countdown ring** (pause beats only).
  - **Heavy effects, each used once and for one meaning** (Appendix E):
    - `fractalNoise`: cloud cover drifting over an order nobody promised (S2-4);
    - `noise`: static on a line with nobody at the far end (S3-2);
    - `blur`: time finer than one tick, which the timer can't resolve (S5-1);
    - `colorCorrection`: nights and centuries passing over a timer that doesn't run out (S5-2);
    - `glow`: the almanac's top entry firing as the timer matches it (S7-1);
    - `rings`: a counter that goes round and round (S7-4).

    All six come from the least-used end of the ledger, and none is used by the other outlines of this source.
  - **First choices that collided with earlier outlines and were replaced** (grepped across every `OUTLINE.md` under `products/`):
    - **semaphore arms**, **pigeons**, **hourglasses**, a **pendulum** and an **orrery** (all used before), for messages and time: now the canister line, the star transit and the time ball;
    - a **telescope** as such (nine earlier outlines), now the transit wire seen through it, and the observing slots on the time rule;
    - a **funnel and spout** for the channel's two ends (used in twelve and eight outlines), now launchers and the receiving desk;
    - a **winch** and a **basket** at the receiving end, now the catch-arm;
    - an **iris** closing over a full line (nineteen outlines use irises), now a locked pull cord;
    - **survey stakes** and **dividers** for drift, now stepped and ruled marks;
    - **candles** and a **fuse** for the timeout race, now two water clocks;
    - a **tally** and an **odometer** for the wrap counter, now `rings` and a half-shaded dial;
    - a **tear-off strip** and a **paper chain** for the timer queue's nodes, now entry cards clipped to each waiting task;
    - a **photographic plate** for the big buffer (video 1 of this source uses one), now a star-catalogue volume and its shelfmark;
    - **turnstiles** and an **interlock** for the critical section, now a glove box;
    - **lights going out** for the program's exit (another outline of this source), now a knife switch.
  - **Other worlds of this source, avoided:** an instrument-maker's bench and thermometer, a servants' bell board with drop flags and a night porter, a depot yard with loading bays and vans, a kitchen brigade, and travel (passports, border posts, moving house).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 15.9 min: 10 parts, 32 beats, about 12,450 characters of narration at about 13.5 characters a second, plus three 4 s pauses and 0.6 s gaps (the checker prints its estimate). |
| **Assumed audience** | Someone who writes Rust (closures, `Result`, `async`/`.await` in outline) and knows what an interrupt and a hardware timer are, but hasn't used RTIC's channels or timers. No knowledge of async executors assumed. |
| **Thesis** | Tasks talk through a fixed-size wait queue and wait on a timekeeper, and both are built so nothing is allocated while the program runs: the queue's memory is set aside at start, and each wait carries its own place in the timer's list. Waiting is the default, with a limit when you want one, and a pointer travels where a big buffer would be slow. |
| **One-line answer** | Send into a queue that waits when full, wait on a clock measured from the plan, and pass big things by pointer. |

**Terminology.** Each term is said once, where it first appears, with a short definition on screen:
- **Channel** ("a wait queue between tasks"), **sender**, **receiver**, **capacity**.
- **Back-pressure** (said as "the sender waits"), **try** ("do it now or say why not").
- **Monotonic** ("a timekeeper: time since it started, never going backwards"), **tick**, **resolution**, **prescaler**.
- **Instant** ("a point in time"), **Duration** ("a span of time"), **drift**.
- **Timer queue**, **compare match** ("the timer fires an interrupt when its count reaches a set value").
- **Overflow**, **half period**.
- **Memory pool**, **owning pointer**.

### Notation on screen
- Code in a mono face on a dark slate card, Rust syntax colours, at most about 14 lines visible. The source shows several fragments with `...` lines; they are kept as fragments, and the `...` lines show as a dim ellipsis.
- Program output in the console strip (R3), exactly as printed. A `$ cargo xtask qemu --verbose --example …` line sits above each output in dim grey.
- Times in milliseconds on the time rule (R2), written `1000 ms`; model times are tagged *model*, not printed output.
- Never more than about four lines of text besides a diagram or a listing.

### Palette
- Background: night slate `#11161e`; brass `#c8a25a`; wire `#8c96a3`; ink `#e9eef4`.
- Task cards: software **mint** `#5fd1b5`, hardware **signal orange** `#ff8a3d`, init **steel blue** `#7aa2d6`.
- Now needle and wake-up marks: **amber** `#f0b54a`; timeouts and errors: red `#ff5a5a`; success ticks: green `#6fd18a`.

### Pause beats (4 s countdown ring each)
1. **S2.2:** *Capacity one. Which lines print before the first `Receiver got`?* `Sender 1 sending: 1`, `Sender 1 done`, `Sender 2 sending: 2`, `Sender 3 sending: 3`.
2. **S4.2:** *Why is there no `Receiver got: 1` line?* The receiver was woken, but sender1 still had the turn: its try fails on the full queue and it ends the program before the receiver runs again.
3. **S6.4:** *Each pass waits until a whole second, then gives the device half a second. It takes 350, 450, then 550 ms. Which pass times out?* The third (n = 2): 550 ms is past the 500 ms limit.

---

## S0. Cold open (~1.1 min)

**S0.1: Pass it on, and wait**
- *On screen:* the title *Send, Wait, Time Out*; two captions: *pass data between tasks* · *wait for time*.

*Voiceover:*
> Tasks that run on their own still need two things. One task produces data that another needs, so they need a way to pass it on. And a task often has to wait: for a tenth of a second, or for a reply that might never come. R-T-I-C gives you channels for the first and timekeepers for the second. Here's how both work, inside and out, and what to do when the data is too big to copy.

*Animation, slide S0-1*
- **A signal lamp across the valley, and a star on the wire.** A night scene in two halves, tagged *illustration*. Left: two small stations on facing hills; on "pass it on", a signal lamp on the left hill blinks three short flashes across the valley, and the right station's window answers with one. Right: the circular field of a transit instrument with one fine vertical wire; on "wait", a star drifts in from the edge and, at the exact moment it crosses the wire, a small amber mark appears beneath it.
- On "channels for the first and timekeepers for the second", the captions set under each half; the title sets across the top.
- End state: title, the two halves, the captions.

**S0.2: Four ideas to start**
- *On screen:* *software task: an async function, started by spawn* · *await: wait here, let other work run* · *init: runs first, interrupts off, sets things up* · *hardware task: runs when its interrupt fires*.

*Voiceover:*
> Four ideas first. A software task is an async function that other code starts by calling spawn. Inside it, await means: wait here, and let other work run until this is ready. Init runs before everything else, with interrupts off, and builds what the tasks will use. And a hardware task is a plain function that runs when its interrupt fires. It runs to the end and returns, so it never awaits.

*Animation, slide S0-2*
- **A duty roster.** A wooden roster board, tagged *illustration*, with four slots. On each idea, a card slides into its slot: a mint *software task* card with a small `spawn()` chit pinned to it; an *await* card showing a pocket watch set aside on a ledge while the next card slides past it; a steel-blue *init* card first in line, with *interrupts off* on a tab; an orange *hardware task* card wired to a small terminal on the board's edge. On "it never awaits", the orange card's corner gets a short red bar across an `.await` stamp.
- End state: the roster with four cards and the four captions.

## S1. A queue between tasks (~2.6 min) *[pp. 51–54]*

**S1.1: Made in init**
- *On screen:*

```rust
...
const CAPACITY: usize = 5;
#[init]
    fn init(_: init::Context) -> (Shared, Local) {
        let (s, r) = make_channel!(u32, CAPACITY);
        receiver::spawn(r).unwrap();
        sender1::spawn(s.clone()).unwrap();
        sender2::spawn(s.clone()).unwrap();
        ...
```

  and *a wait queue: many senders, one receiver; memory set aside at start*.

*Voiceover:*
> A channel is a wait queue between tasks. Any number of tasks may send into it, and exactly one receives. You make it in init, with make channel, giving the type of the values and the capacity: here, thirty-two-bit numbers, five at a time. Its memory is set aside when the program is built, not taken from a heap. You get back two ends, and init hands them to the tasks it spawns. The sender can be cloned, one per sending task; the receiver can't.

*Animation, slide S1-1*
- **Laying the canister line.** R1 draws in, tagged *illustration*: on "a wait queue", the wire runs from left to right; on "five at a time", five empty cradles drop onto it one by one, each numbered 1–5 under the wire, and the figure *capacity 5* sets at its midpoint. On "set aside when the program is built", a faint dotted outline around the five cradles is stamped *static*.
- On "two ends", a brass launcher appears at the left end and the receiving desk at the right, each tagged `s` and `r`. On "init hands them", the steel-blue *init* card slides the `r` tag to a mint *receiver* card at the desk.
- On "can be cloned", the `s` launcher is copied twice from a single pattern, *s.clone()*, and the copies slide down to mint *sender1* and *sender2* cards on the left; the receiving desk shakes its head slightly at a ghost second desk, which fades.
- End state: the line, five cradles, two launchers, the desk with its receiver card, the listing.

**S1.2: Send**
- *On screen:*

```rust
#[task]
async fn sender1(_c: sender1::Context, mut sender: Sender<'static, u32, CAPACITY>)
{
    hprintln!("Sender 1 sending: 1");
    sender.send(1).await.unwrap();
}
```

*Voiceover:*
> Sending is one call: send, then await. If there's room in the queue, the value goes in and the task carries on at once. If the queue is full, the sending task waits there, at the await, until a place frees up. Either way, the value is never dropped on the floor. Send returns a result, and here the task simply unwraps it; we'll see shortly when it can be an error.

*Animation, slide S1-2*
- **A pull on the cord.** The sender1 launcher, close up. On "send, then await", a brass canister engraved `1` is loaded into the launcher; on "goes in", sender1's card pulls the cord and the canister runs up the wire and drops into the first cradle with a small click; sender1's card gives a tick and moves on.
- On "If the queue is full", the frame shows a short ghost replay: all five cradles full, the canister loaded, the cord pulled, and nothing moves; the card's hand stays on the cord with a small `await` tag. On "never dropped on the floor", the ghost fades back to the real state.
- End state: one canister in the first cradle, the listing.

**S1.3: Receive**
- *On screen:*

```rust
#[task]
async fn receiver(_c: receiver::Context, mut receiver: Receiver<'static, u32,
CAPACITY>) {
    while let Ok(val) = receiver.recv().await {
        hprintln!("Receiver got: {}", val);
        ...
    }
}
```

*Voiceover:*
> The receiver awaits receive. If a value is waiting, it gets the oldest one straight away. If the queue is empty, it waits until a sender puts something in. Receive also returns a result, so a while let loop keeps taking values for as long as they come, and stops on the first error. The queue is first in, first out.

*Animation, slide S1-3*
- **The catch-arm.** The receiving desk, close up, with its hinged catch-arm over the end of the wire. On "gets the oldest one", the canister in the first cradle slides along to the desk, the catch-arm swings down and holds it, and the value `1` is read off onto a slip; the arm swings back up.
- On "If the queue is empty", the cradles are empty and the arm hangs up, still; the receiver card's `await` tag shows. On "until a sender puts something in", a canister arrives and the arm drops again.
- On "first in, first out", three canisters `3`, `4`, `5` queue on the wire and leave in that order, each one caught in turn.
- End state: the desk, its arm up, the listing.

**S1.4: Three senders, room for five**
- *On screen:* the full program `async-channel.rs` scrolls once (Appendix H); then its output:

```console
$ cargo xtask qemu --verbose --example async-channel
Sender 1 sending: 1
Sender 2 sending: 2
Sender 3 sending: 3
Receiver got: 1
Receiver got: 2
Receiver got: 3
```

*Voiceover:*
> Put it together: init spawns the receiver first, then three senders, each with its own sender and its own number. None of these tasks names a priority, so all four share priority zero and take turns. The receiver goes first, finds the queue empty, and waits. Each sender then prints, sends into a queue with room to spare, and finishes. Only then does the receiver get its turn back, and it takes one, two and three in the order they went in. When it gets three, it ends the program.

*Animation, slide S1-4*
- **A turn at the transit instrument.** Four task cards stand in a short line at the eyepiece of a transit instrument, tagged *illustration*: *receiver*, *sender1*, *sender2*, *sender3*. Each card that reaches the front takes one look, its line prints in R3, and it steps away.
- On "finds the queue empty, and waits", the receiver looks, sees the five empty cradles of R1 overhead, and steps to the side with its `await` tag. On "Each sender then prints", the three senders step up in turn; each prints its line and pulls its launcher, and canisters `1`, `2`, `3` fill the first three cradles. On "the receiver get its turn back", it steps up again and the three canisters slide to the desk in order, each printing its `Receiver got` line.
- End state: the six output lines, the empty line overhead.

## S2. When the queue is full (~2.6 min) *[pp. 54–56]*

**S2.1: Senders wait too**
- *On screen:*

```rust
    const CAPACITY: usize = 1;
```

```rust
    async fn sender1(_c: sender1::Context, mut sender: Sender<'static, u32,
CAPACITY>) {
        hprintln!("Sender 1 sending: 1");
        sender.send(1).await.unwrap();
        hprintln!("Sender 1 done");
    }
```

  and *full: the sender waits; nothing is lost*.

*Voiceover:*
> Now shrink the queue to a capacity of one, and have each sender print done after its send returns. With one place, the second sender finds the queue full, and its send doesn't fail: it waits, at the await, until the receiver takes a value out and a place frees up. That's how a channel protects data. A sender is held back rather than allowed to overwrite anything, so a fast producer slows to the pace of its consumer.

*Animation, slide S2-1*
- **The cords lock.** R1 rebuilds with a single cradle; *capacity 1* replaces *capacity 5*. A canister `1` sits in the cradle. On "finds the queue full", sender2's card pulls its cord and the cord goes rigid with a small brass collar snapping shut round it; canister `2` stays in the launcher. sender3's cord locks the same way.
- On "until the receiver takes a value out", the desk's arm catches `1`; at once the first collar springs open and canister `2` runs up into the free cradle. On "slows to the pace of its consumer", a small pace marker shows the senders' launch rhythm falling into step with the desk's catches.
- End state: one cradle with `2`, sender3's cord still locked, the two listings.

**S2.2: Pause: before the first receive**
- *On screen:* the question *Capacity one. Which lines print before the first* `Receiver got`*?*; the spawn order *receiver, sender1, sender2, sender3* beside it; the countdown ring.

*Voiceover:*
> Same order as before: the receiver is spawned first, then the three senders, and all four take turns at priority zero. Which lines are printed before the first receiver got line? <gap 4>

*Animation, slide S2-2 (pause)*
- **Still.** The question, the spawn order and the sender listing only; the ring (R5) runs for four seconds. Nothing else moves.

**S2.3: Answer: the full trace**
- *On screen:*

```console
$ cargo xtask qemu --verbose --example async-channel-done
Sender 1 sending: 1
Sender 1 done
Sender 2 sending: 2
Sender 3 sending: 3
Receiver got: 1
Sender 2 done
Receiver got: 2
Sender 3 done
Receiver got: 3
```

*Voiceover:*
> Four lines. The receiver waits on the empty queue. Sender one fits its value into the single place, so it's done straight away. Senders two and three each print, find the queue full, and wait. Then the receiver gets one, which frees the place, and it waits again on the empty queue. Sender two finishes its send and prints done, the receiver gets two, sender three finishes, and the receiver gets three. Every value arrives, in order.

*Animation, slide S2-3*
- **The night log, in two hands.** A ruled log page, tagged *illustration*, with two columns: *senders* in a mint hand on the left, *receiver* in a grey hand on the right. Each output line is written into its column as the VO reaches it, and printed in R3 at the same moment. On "Four lines", the first four entries are underlined together.
- Between entries, a small marginal note says why: *queue empty: wait* beside the receiver's first gap; *full: wait* beside senders two and three; *a place frees* as `Receiver got: 1` is written. On "Every value arrives, in order", the right column's three numbers `1`, `2`, `3` are joined by a single brace.
- End state: the full log, the console output.

**S2.4: No promised order**
- *On screen:* *Tasks at the same priority run asynchronously to each other: no strict order can be assumed. This order is the current implementation's.*

*Voiceover:*
> One caution. Tasks at the same priority run independently, and the order they take turns in is not a promise. That trace is how the current implementation happens to schedule them, and it may change. What is promised is that values come out of one channel in the order they went in, and that a full channel holds the sender back instead of losing the value.

*Animation, slide S2-4*
- **Cloud cover.** The night log from S2-3, shrunk to the left. Over the order of the *senders* and *receiver* entries, a slow cloud layer (`fractalNoise`, low amount, evolving) rolls in across the page, tagged *illustration*, softening the interleaving between the two columns.
- On "What is promised", two things stay sharp through the cloud: the receiver column's `1`, `2`, `3` in a clear band, and a small brass collar icon labelled *full: sender waits*. The rest stays veiled.
- End state: the clouded log with the two clear promises.

## S3. When the other end is gone (~1.4 min) *[pp. 56–58]*

**S3.1: No senders left**
- *On screen:*

```rust
    fn init(_: init::Context) -> (Shared, Local) {
        let (_s, r) = make_channel!(u32, CAPACITY);
        receiver::spawn(r).unwrap();
        (Shared {}, Local {})
    }
```

```rust
        hprintln!("Receiver got: {:?}", receiver.recv().await);
```

```console
$ cargo xtask qemu --verbose --example async-channel-no-sender
Receiver got: Err(NoSender)
```

*Voiceover:*
> A channel can lose one of its ends. Here init makes the channel but gives the sender to nobody; it's dropped as soon as init returns. When every sender is gone and the queue is empty, waiting would last forever, so receive returns an error instead: no sender. That lets a receiver notice that its producers have finished, and shut down cleanly.

*Animation, slide S3-1*
- **A blanking plate.** R1 with capacity 1 and no sender cards. The single launcher `_s` sits at the left end, unattached to any card. On "dropped as soon as init returns", the init card leaves, the launcher is lifted off its mount, and a round brass blanking plate is screwed over the empty mount, four screws turning in.
- On "returns an error instead", the desk's catch-arm, which had been waiting up, drops onto nothing, and a slip prints `Err(NoSender)` in red; the line prints in R3. On "shut down cleanly", the receiver card clips a hand-written card, *no senders*, to the catch-arm's hook and leaves.
- End state: the blanked mount, the sign, the slip, the listings and output.

**S3.2: No receiver: the value comes back**
- *On screen:*

```rust
        let (s, _r) = make_channel!(u32, CAPACITY);
        sender1::spawn(s.clone()).unwrap();
```

```rust
        hprintln!("Sender 1 sending: 1 {:?}", sender.send(1).await);
```

```console
$ cargo xtask qemu --verbose --example async-channel-no-receiver
Sender 1 sending: 1 Err(NoReceiver(1))
```

*Voiceover:*
> The other way round: init keeps the receiver to itself, so it's dropped when init returns. Now a send can never be delivered, and it returns the error no receiver. Notice what's inside the error: the value itself, one. The channel hands your data back, so the sender can keep it, store it, or try again later. Nothing is quietly thrown away.

*Animation, slide S3-2*
- **Static on the line.** The receiving desk at the right end is empty, its arm gone. sender1 pulls its cord; canister `1` runs up the wire towards the desk, and as it nears the empty end, the far half of the frame fills with fine static (`noise`, amount rising to about 0.3): a line with nobody on it.
- On "the value itself, one", the canister slides back down the wire into sender1's launcher, and the error `Err(NoReceiver(1))` prints with the `1` in brass, linked by a thin line to the canister's engraving. The static clears.
- End state: the canister back in the launcher, the listings and output.

## S4. Without waiting (~1.8 min) *[pp. 51, 58–61]*

**S4.1: Try, now or never**
- *On screen:*

```rust
        hprintln!("Sender 1 sending: 1");
        sender.send(1).await.unwrap();
        hprintln!("Sender 1 try sending: 2 {:?}", sender.try_send(2));
```

```rust
    #[task(binds = GPIOA, local = [sender])]
    fn hw_task(cx: hw_task::Context) {
        cx.local.sender.try_send(3).ok();
    }
```

```console
$ cargo xtask qemu --verbose --example async-channel-try
Sender 1 sending: 1
Sender 1 try sending: 2 Err(Full(2))
```

*Voiceover:*
> Sometimes waiting isn't allowed. A hardware task is a plain function, so it can't await at all. For that, the channel has a try version of each call: try send and try receive. They never wait. They do the job now if they can, and otherwise return an error saying why. Here a software task sends one into a queue of capacity one, then tries to send two at once, and gets full, holding two: the value comes back again. The hardware task below holds a sender of its own and uses only try send.

*Animation, slide S4-1*
- **A letter slot beside the cord.** Each launcher on R1 gains a small letter slot on its side, labelled *try*. On "never wait", sender1 drops canister `1` through its slot; with the cradle empty, it slides straight up the wire and settles.
- On "tries to send two at once", sender1 pushes canister `2` at the slot; the slot's cover stays shut against the full cradle and the canister is pushed back out into sender1's hand, stamped `Err(Full(2))`. No collar, no waiting.
- On "The hardware task below", an orange *hw_task* card appears at a third launcher that has a slot but no pull cord at all.
- End state: canister `1` in the cradle, `2` back with sender1, the orange card, the listings and output.

**S4.2: Pause: the missing line**
- *On screen:* the question *The receiver was spawned first, and it receives in a loop. Why is there no* `Receiver got: 1` *line?*; the output from S4-1; the countdown ring.

*Voiceover:*
> The receiver in this program was spawned first, and it loops on receive. So why is there no receiver got one in the output? <gap 4>

*Animation, slide S4-2 (pause)*
- **Still.** The question and the two output lines only; the ring (R5) runs for four seconds. Nothing else moves.

**S4.3: Answer: the switch was thrown first**
- *On screen:* the turn order *receiver: waits · sender1: send 1 (wakes receiver) · try send 2: Full · exit*; the line `debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator` from sender1.

*Voiceover:*
> Because the program ended first. The receiver ran, found the queue empty, and waited. Then sender one sent its value, which woke the receiver up. But being woken only puts the receiver back in line. Sender one still had the turn, so it tried to send two, got full, and then exited the simulator. The receiver never got to run again.

*Animation, slide S4-3*
- **A knife switch.** A large wall-mounted knife switch, tagged *illustration*, closed, beside a small queue of two cards: *sender1* at the front, *receiver* behind it with a fresh *woken* tag. On "Sender one still had the turn", sender1's card stays at the front through its two steps, each ticked off in the turn order. On "exited the simulator", sender1's card reaches up and throws the switch open with a spark; everything on screen dims to a dull grey at once, and the receiver card, still waiting in line, fades with it.
- End state: the open switch, the dimmed line, the turn order.

**S4.4: The small lock underneath**
- *On screen:* *channels guard their queue with a tiny global critical section* · *you provide it: for example* `cortex-m/critical-section-single-core` *or* `esp32c3/critical-section`.

*Voiceover:*
> Underneath, a channel's queue is shared by every task that holds an end, at whatever priority it runs. So each operation on it is guarded by a short global critical section: a moment in which nothing else can touch the queue. R-T-I-C doesn't pick it for you. You provide one, usually from a crate for your platform, such as the single-core one for Cortex-M chips.

*Animation, slide S4-4*
- **A glove box.** The cradles of R1 are enclosed in a small glass glove box, tagged *illustration*, with a single glove port on its front. On "each operation on it is guarded", a mint hand reaches into the port, moves a canister and withdraws; an orange hand waits outside the glass until the port is free, then reaches in. Only one hand is ever inside.
- On "You provide one", the glove port's brass ring is unscrewed and a choice of two rings is offered from below, labelled with the two crate names; one is screwed in.
- End state: the glove box with its ring fitted, the captions.

## S5. A timekeeper (~1.9 min) *[p. 62]*

**S5.1: Time since it started**
- *On screen:* *monotonic: time since it started, never going backwards* · *use it to delay, and to measure* · *resolution: the shortest delay it can time; often set with a prescaler*.

*Voiceover:*
> For waiting on time, R-T-I-C uses monotonics. Think of a monotonic as a timekeeper. It counts the time since it was started, usually since the program began, and its count only ever goes forward. You can use it to delay a task, and to measure how long something took. How finely it can time depends on the implementation: its resolution is the shortest delay it can tell apart. Many let you set that with a prescaler, which divides the hardware timer's clock.

*Animation, slide S5-1*
- **A graduated scale under a loupe.** R2, the time rule, draws in along the bottom with its amber *now* needle at 0, then advances steadily: *never going backwards*. On "resolution", a section of the rule is enlarged: ticks one unit apart, labelled *one tick*. A delay shorter than one tick is drawn as a small bracket between two ticks; inside the bracket everything is blurred (`blur`, radius about 6): the timer can't tell those moments apart.
- On "set that with a prescaler", a prescaler dial beside the rule turns from ÷1 to ÷8; the enlarged ticks spread eight times further apart, and the blurred band under each tick widens with them: coarser resolution, longer reach.
- End state: the rule with its needle, the enlarged section, the captions.

**S5.2: Longer than the hardware lasts**
- *On screen:* *guaranteed to keep working longer than the hardware's lifetime* · an illustration: *a 64-bit count of microseconds lasts about 584,542 years*.

*Voiceover:*
> Every monotonic in R-T-I-C is built to keep counting correctly for longer than the hardware will last, so in principle a task could delay for years and still wake on time. To give a sense of scale: a sixty-four bit count of microseconds wouldn't run out for about five hundred and eighty-five thousand years.

*Animation, slide S5-2*
- **A star-trail exposure.** A long-exposure photograph of the night sky, tagged *illustration*, its star trails drawing as concentric arcs around the pole as the shutter stays open. On "for longer than the hardware will last", the colour of the sky beneath the arcs cycles, night to dawn to day to dusk, faster and faster (`colorCorrection`, temperature and exposure swinging), while a small counter in the corner rolls up from *1 year* through *100* and *10,000*.
- On "five hundred and eighty-five thousand years", the counter settles at *584,542 years* and the cycling stops at night; the trails are still drawing.
- End state: the trails, the counter, the captions.

**S5.3: Start it, then delay**
- *On screen:*

```rust
...
    #[init]
    fn init(cx: init::Context) -> (Shared, Local) {
        hprintln!("init");
        Mono::start(cx.core.SYST, 12_000_000);
        ...
```

```rust
#[task]
async fn foo(_cx: foo::Context) {
    ...
    Mono::delay(100.millis()).await;
    ...
}
```

*Voiceover:*
> Using one takes two lines. In init, start the timekeeper on a hardware timer: here, the core's own system tick timer, told that it runs at twelve megahertz. Then, in any software task, await a delay: a hundred milliseconds. The task steps aside, and other tasks run until the time is up.

*Animation, slide S5-3*
- **The time ball.** A signal mast on a tower roof, tagged *illustration*, with a large ball on it, the old harbour time signal. On "start the timekeeper", the time rule's needle (R2) starts from 0 and the `Mono::start` line lights. On "await a delay", the ball is hoisted to the top of the mast and a pin marks *now + 100 ms* on the time rule; foo's mint card dims with an `await` tag.
- On "until the time is up", the needle reaches the pin and the ball drops down the mast in one sharp fall; foo's card brightens.
- End state: the ball at the foot of the mast, the pin on the rule, the two listings.

## S6. Waiting with a limit (~3.0 min) *[pp. 63–64]*

**S6.1: Race the reply against the clock**
- *On screen:*

```rust
        // Call hal with short relative timeout using `select_biased`
        select_biased! {
            v = hal_get(1).fuse() => hprintln!("hal returned {}", v),
            _ = Mono::delay(200.millis()).fuse() =>  hprintln!("timeout", ), // this will finish first
        }
```

  and *hal_get(n) takes 350 ms + n × 100 ms: hal_get(1) takes 450 ms* · *200 ms: timeout first* · *1000 ms: hal first*.

*Voiceover:*
> Waits can be combined, because futures compose. Take a request with a time limit. A pretend driver's get call takes three hundred and fifty milliseconds plus a hundred per unit of its argument, so get of one takes four hundred and fifty. Select biased waits on it and a delay at once, and takes whichever finishes first. Against two hundred milliseconds, the delay wins: timeout. Against a second, the driver wins. R-T-I-C also builds this pattern in.

*Animation, slide S6-1*
- **Two water clocks.** Two glass water clocks side by side, tagged *illustration*, each draining into a basin: the left one labelled `hal_get(1)`, filled to *450 ms*; the right labelled `delay`, filled to *200 ms*. On "takes whichever finishes first", both start draining at the same rate; the right one empties first, a small brass gong beside it is struck, and `timeout` prints in R3. The left clock stops where it is, a third of its water left.
- On "Against a second", the right clock is refilled to *1000 ms* and both restart: this time the left empties first, at *450 ms*, and `hal returned …` prints, with the value left as an ellipsis (the source doesn't show it).
- On "builds this pattern in", two small engraved labels appear on the rack: `delay_until`, `timeout_at`.
- End state: both clocks, the two results, the listing.

**S6.2: Measure from the plan, not from now**
- *On screen:* *delay(1000) after each pass: 1000, 2050, 3100, 4150 ms* · *delay_until(previous + 1000): 1000, 2000, 3000, 4000 ms* · *illustration: 50 ms of work per pass*.

*Voiceover:*
> For something that should happen once a second, how you measure matters. If each pass does some work and then delays a second from now, the work's time is added every time round. With fifty milliseconds of work, four passes leave it a hundred and fifty milliseconds late, and it keeps drifting. Instead, keep a point in time, add exactly one second each pass, and delay until that point. The passes stay on whole seconds.

*Animation, slide S6-2*
- **Stepped marks and ruled marks.** The time rule (R2) doubles into two parallel tracks. Upper track, *from now*: a mark at 1000; then a short mint bar of work (50 ms), and the next mark is stepped off a second after the bar's end, at 2050; then 3100, 4150. Each mark lands a little further right of the whole-second gridline beneath it, and the gaps between mark and gridline are shaded red and labelled *+50*, *+100*, *+150*.
- Lower track, *from the plan*: marks ruled straight down from the gridlines at 1000, 2000, 3000, 4000; each pass's work bar sits after its mark, and the next mark doesn't move.
- End state: both tracks, the four-and-four numbers, the captions.

**S6.3: The loop**
- *On screen:*

```rust
        // get the current time instance
        let mut instant = Mono::now();
        // do this 3 times
        for n in 0..3 {
            // absolute point in time without drift
            instant += 1000.millis();
            Mono::delay_until(instant).await;
            // absolute point in time for timeout
            let timeout = instant + 500.millis();
            hprintln!("now is {:?}, timeout at {:?}", Mono::now(), timeout);
            match Mono::timeout_at(timeout, hal_get(n)).await {
                Ok(v) => hprintln!("hal returned {} at time {:?}", v,
Mono::now()),
                _ => hprintln!("timeout"),
            }
        }
```

  and, taking the start as 0 ms (*model*): *instants 1000, 2000, 3000 · limits 1500, 2500, 3500*.

*Voiceover:*
> Here that is in code. Instant starts at now. Three times round, it moves forward one second and the task waits until then. It sets a limit half a second later, and timeout at runs get of n against that deadline: the result if the driver finishes in time, an error if not. An instant is a point in time and a duration is a span, and you add them like numbers. Taking the start as zero, the passes begin at one, two and three seconds.

*Animation, slide S6-3*
- **Observing slots.** On the time rule, three slots are shaded in at whole seconds, tagged *model*: each slot begins at an instant (amber tick, *1000*, *2000*, *3000*) and is half a second wide, its far edge a red line labelled with the limit (*1500*, *2500*, *3500*). On "Instant starts at now", the needle sits at 0; on "moves forward one second", an amber arrow of one second jumps from the previous instant to the next, three times, each landing on the slot's start.
- On "you add them like numbers", `instant + 500.millis()` is drawn as an amber point plus a grey span, and the span lies down exactly across one slot.
- End state: three empty slots, their limits, the listing.

**S6.4: Pause: which pass times out?**
- *On screen:* the question *The device takes 350, 450 and 550 ms on passes n = 0, 1, 2. Each pass gets 500 ms. Which pass times out?*; the three slots from S6-3; the countdown ring.

*Voiceover:*
> On the three passes, the driver takes three hundred and fifty, four hundred and fifty, and five hundred and fifty milliseconds. Each pass allows five hundred. Which pass times out? <gap 4>

*Animation, slide S6-4 (pause)*
- **Still.** The question and the three empty slots only; the ring (R5) runs for four seconds. Nothing else moves.

**S6.5: Answer: the third**
- *On screen:* *n = 0: done at 1350 ms · n = 1: done at 2450 ms · n = 2: timeout at 3500 ms* (*model*).

*Voiceover:*
> The third. The first pass finishes at one thousand three hundred and fifty, inside its limit; the second at two thousand four hundred and fifty, still inside. The third would need five hundred and fifty milliseconds, but the limit comes at three thousand five hundred, so timeout at gives up there and returns an error, and the loop prints timeout. The next pass, if there were one, would still start on the next whole second.

*Animation, slide S6-5*
- **A bar that's clipped.** Into each slot from S6-3, a mint work bar grows from the slot's start at the driver's speed: the first stops at *1350* with a green tick, well inside; the second stops at *2450*, close to its red edge, green tick. The third grows to the red edge at *3500* and is cut off clean there; the 50 ms it would have needed beyond the edge shows as a faint ghost, and a red `timeout` tag hangs from the cut.
- On "would still start on the next whole second", a fourth amber tick appears at *4000*, on the gridline.
- End state: the three slots with their bars and results.

## S7. Inside the timekeeper (~3.0 min) *[pp. 80–81]*

**S7.1: A queue of wake-up times**
- *On screen:* *timer queue: every pending wait, earliest first* · *the timer is set to fire at the first one* · *illustration: waits arrive at 1000, 1500, 1200 ms*.

*Voiceover:*
> Inside, every monotonic keeps a timer queue: the moments when waiting futures should be woken, earliest first. The hardware timer is set to fire at the first. Say three waits arrive, for one thousand, fifteen hundred and twelve hundred milliseconds. Twelve hundred is slotted in between the others, and the timer is set for one thousand. When it fires, that waiter is woken, the entry comes off the list, and the timer is set for the next one: twelve hundred.

*Animation, slide S7-1*
- **The almanac.** A printed almanac page, tagged *illustration*, headed *predicted events*, with ruled rows. On "Say three waits arrive", entries are written in as they arrive: *1000 ms: blink*, then *1500 ms: timeout* below it, then *1200 ms: sensor*, which is slotted between the two, the lower row sliding down to make room.
- On "set to fire at the first", a thin amber line runs from the top row to a small compare register drawn beside the page, which reads `1000`. On "When it fires", the needle on the time rule reaches 1000, the top entry glows (`glow`, warm amber) and is struck through, the row lifts away, and the register changes to `1200`.
- End state: the page with two entries left, the register at 1200, the captions.

**S7.2: Nothing to run out of**
- *On screen:* *each list entry lives inside the waiting future itself* · *so the list never fills and never allocates* · *a global critical section guards it, as with channels*.

*Voiceover:*
> Where does that list keep its entries? Not in a table of fixed size, and not on a heap. Each entry lives inside the future that's waiting: the task's own suspended state carries its place in the list, and the list just links those places together. So the timer queue can't run out of room while the program runs. Its size is settled when the program is built. Like a channel, it's protected by a short global critical section that you provide.

*Animation, slide S7-2*
- **Entry cards clipped to their tasks.** The almanac's two remaining entries lift off the page and turn out to be index cards, each clipped by a brass clip to the bottom of a mint task card: *sensor* with *1200*, *timeout* with *1500*. A fine thread links the cards in order, from a small *head* tag through *1200* to *1500*.
- On "can't run out of room", a third task card arrives with its own card already clipped on, *2000*, and the thread simply extends to it; no new page or shelf appears. On "protected by a short global critical section", the glove-port ring from S4-4 is recalled as a small icon in the corner, *callback*.
- End state: three cards on a thread, the captions.

**S7.3: Any timer with a compare**
- *On screen:* *to drive scheduling, a timer needs a compare match (and, optionally, an overflow interrupt)* · *implement the* `Monotonic` *trait* · *references:* *SysTick: fixed tick rate, simple, some overhead, only while the core runs* · *RP2040 timer: long waits without interrupts* · *nRF52: the RTC and ordinary timers* · *new ones: in the main repository behind a feature flag, or in your own crate*.

*Voiceover:*
> Almost any hardware timer can be a timekeeper. It needs a compare match, an interrupt when its count reaches a value you set, and may also offer an overflow interrupt. You implement the monotonic trait for it. There are references to copy: the system tick, simple but at a fixed rate and only while the core runs; the R-P twenty forty's timer, which can wait long with no interrupts; and the N-R-F fifty-two. A new one can go into the main repository behind a feature flag, or live in your own crate.

*Animation, slide S7-3*
- **A specimen board.** A glass-fronted specimen board, tagged *illustration*, with three timers pinned in it like specimens, each with a handwritten label: *SysTick*, *RP2040 timer*, *nRF52 RTC*. On "It needs a compare match", each specimen's compare register is ringed in amber, one after another. On "an overflow interrupt", the RP2040 and nRF52 specimens get a second, dashed ring.
- On "only while the core runs", a little moon icon appears by the SysTick specimen and its tick marks stop; on "wait long with no interrupts", the RP2040 specimen shows one long arc with no ticks along it.
- On "behind a feature flag", an empty fourth pin on the board gets a small flag-shaped label, *feature*; a second, free-standing specimen box beside the board is labelled *your crate*.
- End state: the board with three specimens and an empty fourth pin, the box, the captions.

**S7.4: Counters wrap**
- *On screen:* at 1 MHz: *16-bit: wraps every 65.536 ms* · *32-bit: every 71.6 minutes*; *so the software counts overflows too*.

*Voiceover:*
> Hardware counters are often only sixteen or thirty-two bits wide, so they wrap round to zero. At a million counts a second, a sixteen-bit counter wraps every sixty-five and a half milliseconds, and a thirty-two-bit one every seventy-one and a half minutes. To keep time past that, the implementation counts the wraps in software, with an atomic counter, and puts the two together: the number of wraps, and the counter's current value.

*Animation, slide S7-4*
- **Rings.** A round counter dial, tagged *illustration*, its hand sweeping round once per wrap. Behind it, concentric rings (`rings`) grow outwards from its centre, one new ring added each time the hand passes zero, with the ring count shown at the side: *wraps: 1, 2, 3…*. The 16-bit hand sweeps fast; on "thirty-two-bit", a second dial beside it barely moves, its first ring not yet drawn, and the label *71.6 min per ring* sets under it.
- On "puts the two together", the wrap count and the hand's reading slide together into one long number: *wraps × 65,536 + count*.
- End state: the two dials, the rings, the captions.

**S7.5: Reading across the wrap**
- *On screen:* *16-bit counter, 1 MHz (illustration)* · *read wraps: 3, then 10 µs later read counter: 6* · *naive: 3 × 65,536 + 6 = 196,614 µs: one whole wrap too early* · *true: 262,150 µs* · *count half periods instead: 7 → 262,150 µs*.

*Voiceover:*
> Putting them together has a trap. The two readings are taken one after the other, and the counter can wrap in between. Say you read three wraps just before the fourth, then read the counter just after zero: six. Three wraps plus six is one whole wrap too early, so time seems to jump back sixty-five milliseconds. The fix is to count half periods: an interrupt at zero and another halfway. The half-count says which half the counter should be in, and if it disagrees, you know it crossed an edge in between, and which way to correct.

*Animation, slide S7-5*
- **A half-shaded dial.** The 16-bit dial from S7-4, alone, with its lower half shaded blue and upper half amber. On "Say you read three wraps", a slip prints *wraps: 3* while the hand stands just before zero; the hand crosses zero; a second slip prints *counter: 6*. On "one whole wrap too early", the two slips combine into *196,614*, and a red arrow on the time rule shows it landing 65,536 µs behind the true *262,150*.
- On "count half periods", a second hand-mark appears at the halfway point, and the wrap slip is replaced by *half periods: 7*. On "which half", the odd count lights the amber half as *expected*; the hand is in the blue half; the mismatch is corrected, and the combined reading lands on *262,150*, exactly under the needle.
- End state: the shaded dial, the two readings, the corrected number.

## S8. Big messages (~1.9 min) *[pp. 71–74]*

**S8.1: Two copies, or one pointer**
- *On screen:* *by value: sender → channel → receiver = 2 copies × 128 bytes = 256 bytes* · *by pointer: 2 copies of a 4-byte pointer (32-bit chip)* · *a global allocator, or a fixed memory pool*.

*Voiceover:*
> Every message is copied twice: into the channel's memory, and out again to the receiver. For a number, that costs nothing. For a buffer of a hundred and twenty-eight bytes, it's two copies of the whole buffer. Instead, send an owning pointer, and only the pointer is copied: four bytes on a thirty-two-bit chip. It comes from a global allocator, or a memory pool set aside in advance. Either way you step outside R-T-I-C's resource model, and rely on that allocator being correct.

*Animation, slide S8-1*
- **A catalogue and its shelfmark.** A thick star-catalogue volume, tagged *illustration*, its spine marked *128 bytes*. On "copied twice", a clerk's hand copies it out page by page into a second volume at the channel, then again into a third at the receiver; a counter beside the copies reads *128*, then *256 bytes*.
- On "send an owning pointer", the volume stays on its shelf and a small card with its shelfmark, *P·017*, is passed along the canister line instead; the counter reads *8 bytes* for the two copies of the card. On "outside R-T-I-C's resource model", the shelf the volume sits on is outlined in a dashed line labelled *the allocator's*.
- End state: the shelved volume, the card at the receiver, the two counts, the captions.

**S8.2: A pool of blocks**
- *On screen:*

```rust
        // Declare a pool containing 8-byte memory blocks
        box_pool!(P: u8);
        const POOL_CAPACITY: usize = 512;
```

```rust
            #[init(local = [memory: [BoxBlock<u8>; POOL_CAPACITY] = [BLOCK; POOL_CAPACITY]])]
            fn init(cx: init::Context) -> (Shared, Local) {
                for block in cx.local.memory {
                    // Give the 'static memory to the pool
                    P.manage(block);
                }
                rtic::pend(Interrupt::I2C0);
                (Shared {}, Local {})
            }
            #[task(binds = I2C0, priority = 2)]
            fn i2c0(_: i2c0::Context) {
                // Claim 128 u8 blocks
                let x = P.alloc(128).unwrap();
                // .. send it to the `foo` task
                foo::spawn(x).ok().unwrap();
                // send another 128 u8 blocks to the task `bar`
                bar::spawn(P.alloc(128).unwrap()).ok().unwrap();
            }
            #[task]
            async fn foo(_: foo::Context, _x: Box<P>) {
                // explicitly return the block to the pool
                drop(_x);
                debug::exit(debug::EXIT_SUCCESS); // Exit QEMU simulator
            }
```

  and *as written, each block holds one byte (`u8`): `P.alloc(128)` boxes the number 128* · *for real buffers, the block type is the buffer:* `[u8; 128]`.

*Voiceover:*
> Here's the pool version. Init hands five hundred and twelve blocks to a pool named P. A hardware task takes two boxes from it and spawns two tasks with them; each spawn moves only a pointer. Dropping a box returns its block to the pool. One thing to read closely: as written, each block holds a single byte, so alloc of a hundred and twenty-eight stores the number one hundred and twenty-eight, whatever the comments say. For real buffers, make the block type the buffer itself.

*Animation, slide S8-2*
- **A cupboard of blank notebooks.** A tall cupboard, tagged *illustration*, with 512 identical slim notebooks on its shelves (drawn as fine spines, counted in a label: *512 blocks*). On "Init hands five hundred and twelve blocks", the steel-blue init card slides the shelves into the cupboard, one stack at a time, each stack's spines lighting as `P.manage(block)` runs.
- On "takes two boxes", the orange *i2c0* card takes two notebooks out; each is wrapped in a thin brass band marked *Box* and handed to a mint card, *foo* and *bar*. Only the bands' tags travel, along a short canister line between them. On "returns its block", foo's notebook slides back into its gap on the shelf; bar's follows when bar's card fades.
- On "read closely", one notebook is opened: it has a single page, with `128` written on it. Beside it, a second notebook opens to show 128 ruled pages, labelled `[u8; 128]`.
- End state: the cupboard full again, the two open notebooks, the listings and captions.

## S9. Outro (~0.5 min)

**S9.1: Three tools**
- *On screen:* *channel: a fixed queue; senders wait when full; ends report when the other is gone* · *monotonic: wait for a span, until an instant, or with a deadline; measured from the plan* · *pointer: send the address, not the buffer*.

*Voiceover:*
> So: a channel is a fixed queue made at the start, whose senders wait when it's full and whose ends say when the other side has gone. A monotonic lets a task wait for a span, until an instant, or with a deadline, and everything waiting on it sits in one ordered list that can't overflow. And when the data is big, send where it is, not what it is.

*Animation, slide S9-1*
- **Three lamps on the signal mast.** The signal mast from S5-3, without its ball, now carries three lamps one above another, tagged *illustration*. On "a channel", the top lamp lights brass and its caption sets beside it; on "A monotonic", the middle lamp lights amber; on "send where it is", the bottom lamp lights mint. The title *Send, Wait, Time Out* sets at the foot of the mast.
- End state: the lit mast, the three captions, the title.

---

## Appendix A: Corrections and checks

### A.1 Values checked by `check/check.py`
- **Channel outputs.** A cooperative executor (one priority level, tasks polled in spawn order, a woken task joins the back of the line) and a bounded channel (sender count, receiver alive, waiting senders, waiting receiver) reproduce all five printed outputs exactly: capacity 5, capacity 1 with *done* lines, no sender, no receiver, and try. The checker also confirms each expected output is the source's own text, in order.
- **Pause answers.** The four lines before the first `Receiver got` at capacity 1; the try program prints no `Receiver` line because it exits first; only pass n = 2 times out.
- **Timeouts.** `hal_get(n)` = 350 + 100n ms; select_biased: 200 ms limit → timeout at 200, 1000 ms → hal at 450. The loop: instants 1000/2000/3000, limits 1500/2500/3500, finishing at 1350, 2450 and the timeout at 3500.
- **Drift.** With 50 ms of work per pass (illustration): from now 1000, 2050, 3100, 4150; from the plan 1000, 2000, 3000, 4000; 150 ms behind after four passes.
- **Timer queue.** Arrivals 1000, 1500, 1200 → order 1000, 1200, 1500; compare register 1000 → 1200 → 1500; 200 random sets stay sorted.
- **Wraps.** 16-bit at 1 MHz: 65.536 ms; 32-bit: 71.6 min; 64-bit: 584,542 years (365.25-day years).
- **Race.** True time 262,150 µs; wraps read 3, counter read 6 → naive 196,614 µs, one wrap (65,536 µs) early; half periods read 7 → 262,150 µs. The half-period reading is exact for every read delay under half a period (exhaustive on an 8-bit counter), and the naive reading is wrong in some of those cases.
- **Copies.** 2 × 128 = 256 bytes by value, 2 × 4 = 8 by pointer; the pool's 512 blocks of `u8`.
- **The outline.** Every ```rust listing appears in the source text in order (whitespace collapsed, page furniture removed); every ```console block equals a model output; the narration has no forbidden words, spells R-T-I-C and never writes RTIC; three pause beats; the runtime estimate is 14–17 minutes.

### A.2 Slips and gaps in the source
1. **The pool example's types.** `box_pool!(P: u8)` declares a pool of one-byte blocks, so `P.alloc(128)` stores the value 128 in one block (heapless 0.8: `alloc(value) -> Result<Box<P>, T>`; outside knowledge, consistent with the listing's own `BoxBlock<u8>`). The comments "8-byte memory blocks" and "Claim 128 u8 blocks", and the prose "box buffers of 128 bytes", don't match the code. The video shows the code as written and says so (S8.2).
2. **"Mono::delay_until and Mono::timeout_after"** introduce an example that uses `delay_until` and `timeout_at`; `timeout_after` doesn't appear. The video names `timeout_at` only.
3. **The `Mono` type is never declared** in the shown fragments (its creation is off the page). The video treats `Mono` as "the timekeeper" without showing its declaration.
4. **"miniminal timing requirements"**, **"hal_get will to complete first"**, **"The send method post a message"**, and a dangling **"chapter!"** at the top of p. 63 (a broken link sentence, "Check out the Implementing a Monotonic chapter!").
5. **"which requires using the nightly channel as of Rust v1.37.0"** (p. 71): long out of date as advice; the video says only "a global allocator".
6. **The pool example prints nothing**, and its `thumbv6` branch replaces the whole app with a copy of the smallest app; the video shows the main branch only.
7. **Default priority.** The channel tasks are bare `#[task]`, so they run at priority 0 (RTIC's macro source: 0 for software tasks, 1 for hardware tasks). The source's own statements on the default disagree elsewhere; this video only needs "no priority named: all four share priority zero" (S1.4).
8. **Two "A complete example" headings** (pp. 62, 64) introduce examples the print shows only as fragments.

### A.3 Added for the video (not in the source)
- The 50 ms of work in the drift comparison; the timer-queue arrivals (1000, 1500, 1200 ms, *blink*, *timeout*, *sensor*); the 16-bit, 1 MHz counter and the 262,150 µs race; the 584,542-year figure for a 64-bit microsecond count; the 4-byte pointer on a 32-bit chip. All are labelled *illustration* or *model* on screen.
- The explanation of the try program's missing receiver line (S4.3), derived from the scheduling model and consistent with the printed output.
- The half-period method is described by its idea (which half the counter should be in); the source names `rtic_time::half_period_counter` without giving its formula.

## Appendix B: Spoken forms (ElevenLabs)

| Written | Spoken |
|---|---|
| RTIC | R-T-I-C |
| `make_channel!` | make channel |
| `send(1).await` | send, then await |
| `recv` | receive |
| `try_send`, `try_recv` | try send, try receive |
| `Err(NoSender)` | the error no sender |
| `Err(NoReceiver(1))` | no receiver, with the value one |
| `Err(Full(2))` | full, holding two |
| `select_biased!` | select biased |
| `hal_get(n)` | the driver's get, get of n |
| `Mono::delay(100.millis())` | a delay of a hundred milliseconds |
| `delay_until`, `timeout_at` | delay until, timeout at |
| `SYST`, SysTick | the system tick timer |
| RP2040 | R-P twenty forty |
| nRF52 | N-R-F fifty-two |
| ESP32-C3 | E-S-P thirty-two C-three |
| `[u8; 128]` | a buffer of a hundred and twenty-eight bytes |
| `P.alloc(128)` | alloc of a hundred and twenty-eight |
| µs | microseconds |
| 12_000_000 | twelve megahertz |

Numbers are written as words in the narration; check that "two hundred millisecond" and "four hundred and fifty" are read naturally.

## Appendix C: Build plan
- Kit: the series' Remotion kit (chrome, countdown ring, console strip, task cards, `fx.tsx` wrappers for the heavy effects, `timeline.mjs`, `tools/timing.mjs`, `tools/stills.mjs`).
- `src/values.json` is a copy of `check/values.json`; scenes read every output line, time, count and number from it. Add a values-check that the copy equals the checker's file.
- The canister line (R1) is one component with a `capacity` prop and canister positions driven by the model's event list; the time rule (R2) takes a virtual-time range.
- Effects: read each `.d.ts` before use; `blur` and `noise` wrap only their window or band, not the whole frame; `rings` draws its own pattern (use it as a backdrop behind the dial, masked to a disc).

## Appendix D: Decisions and cuts
- **The full channel listings** (`async-channel.rs` and the others) are shown as excerpts, except `async-channel.rs`, which scrolls once in S1.4; the prelude lines fold away.
- **`rtic-time` and `fugit`** are not named in the narration: "a time library that does the unit arithmetic" is enough; `Instant` and `Duration` are named.
- **The half-period formula** is described, not written out.
- **The `thumbv6` branch of the pool example** is cut (A.2, item 6).
- **The `select_biased` listing's long-timeout half** is described in words (S6.1) rather than shown as a second listing.

## Appendix E: Effects

| Effect | Slide | Meaning | Notes |
|---|---|---|---|
| `fractalNoise` | S2-4 | an order nobody promised | low `amount` (about 0.25) over the log only, `evolution` animated slowly; clear bands drawn above it |
| `noise` | S3-2 | a line with nobody on the other end | `amount` rising to about 0.3 on the right half only |
| `blur` | S5-1 | time finer than one tick | inside each sub-tick bracket only, `radius` about 6 |
| `colorCorrection` | S5-2 | nights and centuries passing | `temperature` and `exposure` swinging under the star trails |
| `glow` | S7-1 | the earliest entry firing | warm amber, on the top almanac row only |
| `rings` | S7-4 | a counter going round and round | masked to a disc behind the 16-bit dial; a ring per wrap |

Ledger row (not added; REMOTION_GUIDE.md is the coordinator's): `blur`, `colorCorrection`, `fractalNoise`, `glow`, `noise`, `rings`.

## Appendix F: Coverage of the source

| Pages | Content | Where |
|---|---|---|
| 51 | channels: wait queue, multi-producer single receiver, init, static, endpoints, try from hardware tasks | S1.1, S4.1 |
| 51–52 | sending, receiving | S1.2, S1.3 |
| 52 | the global critical section you provide | S4.4 |
| 53–54 | `async-channel.rs` and output | S1.4 |
| 54–56 | awaiting the sender, capacity 1, output, same-priority notice | S2.1–S2.4 |
| 56–58 | error handling: no sender, no receiver | S3.1, S3.2 |
| 58–61 | Try API | S4.1–S4.3 |
| 62 | monotonics, stability, resolution, prescaler, delay | S5.1–S5.3 |
| 63 | timeouts with `select_biased`; built-in support | S6.1 |
| 64 | `Instant`, `Duration`, drift, the loop, `timeout_at`, the three passes | S6.2–S6.5 |
| 71–74 | indirection, two copies, allocator or pool, the pool example | S8.1, S8.2 |
| 80 | timer queue; implementing `Monotonic`; reference implementations; overflow and the half-period counter | S7.1, S7.3–S7.5 |
| 81 | contributing; the timer queue's static nodes; its critical section | S7.2, S7.3 |

## Appendix G: Device ledger

| Slide | Device |
|---|---|
| S0-1 | a signal lamp across a valley; a star crossing a transit wire |
| S0-2 | a wooden duty roster with four cards |
| S1-1 | laying the canister line: cradles dropped on a wire, launchers cast from one pattern |
| S1-2 | a pull cord shooting a canister up the wire |
| S1-3 | the receiving desk's catch-arm |
| S1-4 | task cards taking turns at a transit instrument's eyepiece |
| S2-1 | pull cords locked by brass collars |
| S2-2 | (pause) |
| S2-3 | a night log written in two hands, with marginal notes |
| S2-4 | cloud cover over the log (`fractalNoise`) |
| S3-1 | a blanking plate over the empty launcher mount; a hand-written card clipped to the hook |
| S3-2 | static on a line with no desk at the end (`noise`); the canister sliding back |
| S4-1 | a letter slot beside each pull cord |
| S4-2 | (pause) |
| S4-3 | a knife switch thrown before the woken card's turn |
| S4-4 | a glove box with one glove port |
| S5-1 | a graduated scale under a loupe; sub-tick blur (`blur`); a prescaler dial |
| S5-2 | a star-trail exposure over cycling skies (`colorCorrection`) |
| S5-3 | a time ball dropping on its mast |
| S6-1 | two water clocks racing |
| S6-2 | stepped marks against ruled marks |
| S6-3 | observing slots on the time rule |
| S6-4 | (pause) |
| S6-5 | work bars, one clipped at its slot's edge |
| S7-1 | an almanac page; the top entry firing (`glow`); a compare register |
| S7-2 | entry cards clipped to their task cards, on a thread |
| S7-3 | a glass-fronted specimen board of timers |
| S7-4 | a counter dial with rings growing behind it (`rings`) |
| S7-5 | a half-shaded dial and two reading slips |
| S8-1 | a star-catalogue volume copied twice, or its shelfmark sent |
| S8-2 | a cupboard of blank notebooks lent and returned |
| S9-1 | three lamps lit on the signal mast |

Recurring: R1 the canister line, R2 the time rule, R3 the console strip, R4 task cards, R5 the countdown ring. Callback: the glove-port ring (S4-4) as a corner icon in S7-2.

## Appendix H: Listings shown
- S1.1: the init fragment (p. 51), with its `...` lines.
- S1.2: `sender1` (p. 51). S1.3: `receiver` (p. 52), with its `...` line.
- S1.4: `async-channel.rs` in full (pp. 53–54), scrolled once; not reprinted here, and checked against the source with the rest.
- S2.1: `const CAPACITY: usize = 1;` and `sender1` from `async-channel-done.rs` (p. 55).
- S3.1: `init` and the receive line from `async-channel-no-sender.rs` (p. 57). S3.2: two lines of `init` and the send line from `async-channel-no-receiver.rs` (p. 58).
- S4.1: three lines of `sender1` and `hw_task` from `async-channel-try.rs` (pp. 60–61).
- S5.3: the `init` and `foo` fragments (p. 62). S6.1: the short-timeout `select_biased!` (p. 63). S6.3: the loop (p. 64).
- S8.2: the pool declaration, `init`, `i2c0` and `foo` from `pool.rs` (pp. 72–73).
