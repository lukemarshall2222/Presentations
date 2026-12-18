# What Runs Next *(working title)*
### Tasks that share memory, state machines five ways, a watchdog worth having, and six kinds of main loop: how a small device decides what to do now, without an operating system

*An outline for one video on Chapter 6, "Managing the Flow of Activity", of Elecia White,* Making Embedded Systems, *2nd ed. (O'Reilly, 2024): `material/Making-Embedded-Systems-2e.pdf`, PDF pp. 169–201. The printed page number is one less. Figures 6-1 to 6-12 were read from the rendered pages. Bracketed page tags are for the builder only. `check/check.py` checks the models and numbers (62 checks pass).*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

**Video (2026-12-17).** Rendered: 40 scenes, 17:32, voiced by Clyde on eleven_v4. The MP4 is `out/what-runs-next.mp4`, with `chapters.txt` and captions (`what-runs-next.srt`) beside it. The player page is `deck/index.html` and the storyboard is `storyboard/index.html` (its stills were deleted after the render).

- **It is standalone.** It assumes no other video and never mentions one. S0.2 re-teaches the two things it leans on: an interrupt, and a main loop.
- **It never points at its source.** Not "the book", "chapter", "section", "page", "figure", "the author" or "interview question". No forward references.
- **No people.** Anecdotes are told without their owners: "one company", "a toy with thirty buttons".
- **Nothing is compiled or run.** All code is the source's pseudocode, or C corrected by reading (Appendix A). The behaviour shown is checked with small Python models.
- **Invented numbers are labelled.** Anything the source doesn't give (loop times, task lengths) is tagged *for example* on screen.
- **Short gaps between scenes,** about 0.6 s. **Four pause beats** (S1.3, S2.3, S4.3, S6.1), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below.
- **The world is a small town at night, with one night watch on duty.** The watch is the processor: one pair of hands, many jobs. The watch is drawn only as a **lantern** that moves through the streets, never as a figure. The town is used where it shows the mechanism; code, sequence diagrams and the stoplight itself stay plain. Everything from the town is tagged *illustration*.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **The lantern** | Where the processor is right now. There is only one, and it is never in two places |
| R2 | **The stoplight** | The running example: three lamps and the current state's name under them |
| R3 | **Time rails** | Vertical lines with time running down and arrows between them, for every sequence diagram in S5 |
| R4 | **The dog at the gate** | The watchdog, with a bowl that empties as its timer runs |
| R5 | **The countdown ring** | Pause beats only |

**Heavy effects, each used once for one meaning**

| Effect | Slide | Meaning |
|---|---|---|
| `lut` | S0-1 | Dusk falls: the town goes from day to night |
| `turbulentDisplace` | S1-4 | A chalk mark half written and half wiped: the race's outcome isn't settled |
| `cylinder` | S3-6 | The state table wrapped around a drum that turns |
| `lightLeak` | S4-1 | The reset: sunrise, and the whole town starts again |
| `uvTranslate` | S5-2 | The street slides by while the watch sits out a delay |
| `vignette` | S5-4 | The processor closes its eyes between interrupts |

All six are at the low end of the guide's ledger. Known quirk: run `lightLeak` on a copy layer at reduced opacity behind a soft mask.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 19 min: 8 parts, 40 beats, four 4 s pauses |
| **Audience** | Someone who can read a little C and has blinked an LED, and whose program now has more than one thing to do |
| **Thesis** | A processor does one thing at a time, so every embedded program contains a decision about what runs next. Without an operating system that decision is yours. Guard what tasks share, write the behaviour down as states and events, let a watchdog judge the whole system, and choose the simplest main loop that answers in time |
| **One-line answer** | Know your tasks, protect what they share, draw the states, and grow the main loop only as far as you need |

**Terms, each explained once where it first appears**
- **Task** (something the processor does), **thread** (a task plus some memory of its own), **process** (a complete program with its own memory space), **scheduler** (what picks the next one).
- **Race condition**, **critical section**, **mutual exclusion** (**mutex**), **atomic** (can't be interrupted).
- **Latency** (time to respond), **real-time** (must respond within a fixed time), **priority inversion**.
- **State**, **event**, **transition**, **housekeeping**.
- **Watchdog**, **fail-safe**.
- **Blocking**, **asynchronous**, **preemptive**, **run to completion**.
- **Active object** (also *actor*), **message pump**, **inversion of control**.

**Palette.** Night blue `#0e1524`; street stone `#26314a`; lantern amber `#f2b950`; ink `#e8edf6`; dim `#8793ad`. Stoplight red `#e5534b`, yellow `#f0c23c`, green `#4fb477`; these three are used only for the light. Main loop teal `#4fc3c7`; interrupts violet `#a98bf0`; faults rose `#ff6f91`.

**On screen.** At most about 12 lines of code, with the rest dimmed. Pseudocode keeps the source's wording. No more than four lines of prose beside a diagram.

---

## S0. Cold open (~0.8 min) *[p. 169]*

**S0.1: One lantern, many doors**
- *On screen:* title, *What Runs Next*.

> A small device has a lot to do. Watch a button. Blink a light. Read a sensor, send a message. But there is usually one processor, and it does one thing at a time. So somewhere in every program there's a decision, made thousands of times a second: what runs next? On a computer, an operating system decides. On a small device, it may well be you.

*Animation, slide S0-1 · Dusk*
- A toy-town street in plain daylight, six doors, each with a sign: *button*, *light*, *sensor*, *message*, *clock*, *display*. On "a lot to do", the signs pop on one by one.
- On "one processor", night falls over the whole street with `lut`, and one lantern (R1) lights up. It is the only light.
- On "what runs next?", the lantern swings towards one door, then another, then stops between them.
- The title is written in the lamplight on the wall behind it.

**S0.2: Two ideas to start**
- *On screen:* *main loop: go round forever* · *interrupt: stop, handle this, carry on*.

> Two ideas first. A main loop is code that goes round and round for as long as the device is on. An interrupt is the hardware tapping the processor on the shoulder. It stops what it was doing, runs a short function, called a handler, and then carries on from exactly where it was.

*Animation, slide S0-2 · The round and the knock*
- Seen from above, the street closes into a ring, and the lantern walks it at an even pace.
- On "tapping the processor on the shoulder", a window beside the ring flashes violet. The lantern stops, leaving a small glowing **footprint**, and darts to the window and back.
- On "exactly where it was", it lands on the footprint, which goes out, and the walk goes on.

---

## S1. Sharing is dangerous (~4.0 min) *[pp. 169–174, Figures 6-1 and 6-2]*

**S1.1: Tasks, threads, processes**
- *On screen:* *task: something the processor does* · *thread: a task plus some memory* · *process: a whole program, its own memory space*.

> Three words get mixed up. A task is something the processor does. A thread is a task plus some overhead, such as memory of its own. A process is a complete program with its own memory space. People swap these around, so check what your system means by them. We'll say task. And whatever knows about all the tasks and picks the one to do right now is the scheduler. The simplest scheduler has one task: on, wait, off, wait, repeat.

*Animation, slide S1-1 · Three sizes of luggage*
- A **job slip** lands on a table: *blink*. That's a task.
- On "a thread", the slip drops into a **satchel** that also holds a few folded notes: its own memory.
- On "a process", the satchel goes into a **removal van** with its own walls and a lock on the back.
- On "the scheduler", a hand-sized **rack of slips** appears and one slip slides forward. On "one task", the rack shrinks to a single slip that slides forward, back, forward.

**S1.2: One variable, two writers**
- *On screen:* *interrupt: write true* · *main: read, then write false*.

> Here's a tiny system with two tasks. A button interrupt sets a variable to true. The main loop reads it, acts on it, and clears it. Press, set. Loop, read, clear. Press again, set again. The two tasks are talking to each other through one shared piece of memory.

*Animation, slide S1-2 · The chalk slate*
- A chalk slate hangs on a post at a corner, between a violet window (the interrupt) and the lantern's path (main).
- "Press, set": a violet arm reaches out and chalks a tick. "Loop, read, clear": the lantern passes, the tick glows as it's read, and a cloth wipes it.
- It repeats once at the pace of the voice. Two labelled arrows stay: *write true*, *read, write false*.

**S1.3: Pause: set or cleared?**
- *On screen:* the question, the two lines `if (pressed)` and `pressed = false;`, and the ring.

> Now suppose the button is pressed again at the very moment main is clearing the variable. Main has read it, but hasn't yet written false. Does the variable end up set, or cleared? And what happens to the second press? <gap 4>

*Animation, slide S1-3 · Between two lines*
- The two lines of code stand one above the other. Before the countdown, a violet wedge labelled *press* slides in and stops exactly between them.
- During the countdown only the ring moves.

**S1.4: Answer: it depends**
- *On screen:* *press before the read: merged* · *between read and clear: lost* · *after the clear: kept*.

> It depends on the timing. If the press lands after the clear, it's kept. If it lands between the read and the clear, main wipes it out, and a button press is lost. That uncertainty is called a race condition. Here it's a small annoyance. In a critical system it can be unsafe. And this was one true-or-false value. Imagine two variables, or a whole array.

*Animation, slide S1-4 · The unsettled tick*
- The slate again, close up. The tick and the cloth meet, and the chalk shimmers under `turbulentDisplace`, half tick and half smear. It never settles while the voice says "it depends".
- It freezes, and three small slates come out of it, one per timing, each with its final mark: an empty slate marked *lost* in rose, and two with the right result.
- On "a whole array", the slate multiplies into a 4 × 6 wall of slates with a few smears among them.

**S1.5: One at a time**
- *On screen:* *critical section: code that uses a shared resource* · *mutex: one owner at a time* · *atomic: can't be interrupted*.

> Reading can be a problem too: main might read that the button changed, then read its value, and an interrupt between the two changes the answer. Any code that touches a shared resource is a critical section, and only one task may be in it at a time. That's mutual exclusion, or a mutex. With an operating system, a mutex can be as simple as a variable saying who owns the resource. But if one of the two is an interrupt, even changing that variable has to be atomic, which means nothing can interrupt it.

*Animation, slide S1-5 · The fitting room*
- A shared box, *button state*, stands in a small **curtained booth**. The lantern steps in, the curtain closes, and a peg beside it turns to *taken*.
- A violet arm reaches in, finds the peg, and waits.
- On "has to be atomic", the peg itself is shown close up: it has two faces and no in-between. It snaps over in a single frame.

**S1.6: Interrupts off, and the price**
- *On screen:* `disable interrupts` · *touch the shared data* · `enable interrupts`; *latency: time to respond*.

> On a bare device the usual answer is simple. Turn interrupts off, touch the shared data, turn them back on. A press in between isn't lost; it waits. But waiting has a price. The longer interrupts are off, the longer the system takes to respond. That's its latency. A real-time system has to respond within a fixed time, often microseconds or milliseconds, so critical sections should be short.

*Animation, slide S1-6 · Shutters down*
- The violet window's **shutter** rolls down as `disable interrupts` lights up. A press arrives as a pebble and rests on the sill.
- A bar under it, *latency*, grows for exactly as long as the shutter is down.
- The shutter rolls up, the pebble goes in, and the bar stops. A thin line marked *deadline* stands a little beyond its end. The sequence runs again with a longer section, and the bar crosses the line and turns rose.

**S1.7: Priority inversion**
- *On screen:* three lanes, *high*, *medium*, *low*; resource **R**.

> Priorities bring their own trap. A low-priority task is using a resource. A high-priority task needs the same one, so it waits. That's fine: the low one will finish soon. But then a medium task, which doesn't even want the resource, starts, and pushes the low one aside. Now the low task can't finish, so it can't let go, so the high one can't run. The medium task is holding up the most important thing in the system. That's priority inversion.

*Animation, slide S1-7 · The narrow footbridge*
- A footbridge one cart wide, *R*. A **handcart** (low) is halfway across. A **doctor's carriage** (high) arrives and has to wait; it isn't upset, since the cart is moving.
- A **street sweeper** (medium) comes along the bank, stops in front of the cart's way off the bridge, and starts sweeping. It never uses the bridge.
- Three lanes under the scene fill with the same story as bars. On "the most important thing", the doctor's lane is empty and blinking, and the sweeper's bar grows.

**S1.8: The same trap with interrupts**
- *On screen:* *main has the button interrupt off* → *debug interrupt runs* → *button still waiting*; fix: *turn off everything less important too*.

> The same thing happens without an operating system. Main turns off the button interrupt to use the shared variable. Then a debug-output interrupt fires, and main stops. The button can't be handled until the debug output is done and main gets its turn back. Nobody would say debug output matters more than the button. So inside the critical section, turn off all interrupts, or at least every one less important than the button. And keep asking: is this the most important thing the processor could be doing?

*Animation, slide S1-8 · Three rails*
- Time rails (R3) make their first appearance: *main*, *debug interrupt*, *button interrupt*. Main's bar starts; a dotted row of stars on the button rail shows it *pending*. The debug bar drops in and main's bar breaks off.
- On "turn off all interrupts", time rewinds up the rails. The debug bar is now pushed below main's critical section, and the button's bar slots in straight after it, before debug.

---

## S2. States and events (~1.7 min) *[pp. 174–176, Figure 6-3]*

**S2.1: It depends what's going on**
- *On screen:* *state machine: what it does depends on its state*.

> As soon as more than one thing is going on, the same event should mean different things at different times. A state machine is the pattern for that. Call it, and what it does depends on two things: its current state, which is its history, and the event that just arrived, which comes from its surroundings. If you can draw it as a flowchart, you can probably build it as a state machine.

*Animation, slide S2-1 · Same key, different doors*
- One **brass key** (the event) meets a wall of three identical keyholes, each under a different light (the state). In the first it opens a drawer, in the second it winds a clock, and in the third it does nothing.
- The three become circles with arrows, hinting at the diagram to come.

**S2.2: A stoplight**
- *On screen:* Figure 6-3 redrawn: red, yellow and green circles; arrows *go*, *stop*, *timeout*.

> Our example is a stoplight controller. It's red. A go message turns it green. It stays green until someone needs it to change. A stop message, perhaps from a car arriving on the cross street, turns it yellow for a time, and when the time runs out, red. Three states, three events. The arrows matter as much as the circles, because the arrows are the events you have to handle.

*Animation, slide S2-2 · The light comes to the corner*
- The stoplight (R2) is bolted to the town's corner post, its lamps dark. Red comes on with its name under it.
- Each event arrives as a word on a small tag that hooks onto the post. The lamp changes and, at the same moment, an arrow is drawn in the diagram beside it.
- At the end the lamps run one full cycle and a dot runs round the arrows in step.

**S2.3: Pause: yellow, and go**
- *On screen:* the question, the yellow lamp, the tag *go*, and the ring.

> Here's a subtle one. The light is yellow, and a go message arrives. What should the light do? <gap 4>

*Animation, slide S2-3 · A tag in the air*
- The *go* tag swings towards the post and stops short of the hook. During the countdown only the ring moves.

**S2.4: Answer: every event, in every state**
- *On screen:* *yellow + go → stay yellow*; a 3 × 3 grid: three real changes, six that stay put.

> It stays yellow. Yellow should lead to red, never back to green. And that's the catch with state machines. Messages come from outside, whenever they like, so every state has to have an answer for every event, even the ones that should never happen. With three states and three events that's nine answers: three change the light, and six say stay where you are. Ignoring an improper event is the easy answer. Sometimes reporting an error is better. Use your judgement.

*Animation, slide S2-4 · Nine answers*
- The tag hooks on and the lamp stays yellow. A small arrow curls out of the yellow circle and back into it.
- The post folds flat into a 3 × 3 board. Nine pegs drop into it one by one. Three light up in the colour they lead to, and six get a small curl.

---

## S3. Five ways to write it (~3.9 min) *[pp. 176–182, Figure 6-4]*

**S3.1: One: start from the state**
- *On screen:*

```c
case (green light):
  if (event is stop command)
    turn off green light
    turn on yellow light
    set state to yellow light
    start timer
  break;
```

> There are several ways to write it, and they all behave the same. The first is what most people think of: a big switch on the current state. In green, if the event is stop, turn off green, turn on yellow, set the state to yellow, start the timer. It's all in one place, and easy to follow. The cost is that each state has to know about its neighbours.

*Animation, slide S3-1 · A building with inside doors*
- Three rooms side by side, *red*, *yellow*, *green*. The code sits beside them.
- As each line is read, it happens in the green room: the lamp goes off, a hand reaches *through the wall* to switch on yellow's lamp, then yellow's clock is set.
- On "has to know about its neighbours", the holes in the walls between the rooms light up in rose.

**S3.2: Two: hide the transitions**
- *On screen:* the shorter green case, and `next state function`: green → yellow → red → green.

> The second way takes the transitions out. Each state does its own job, and when it's time to leave, it calls one function: next state. That function is the only thing that knows the order. Now every state looks nearly the same, and there's one place to read the order. It works well here because where you go next doesn't depend on the event. If it did, hiding the transitions would only hide the meaning.

*Animation, slide S3-2 · A signpost in the yard*
- The holes in the walls are bricked up. Each room gets one door, onto a shared yard with a single **signpost**.
- The token leaves green, looks at the signpost, and goes into yellow. It does it again for red.
- On "only hide the meaning", the signpost grows a second arm for green, pointing two ways with a small *it depends*, and then drops it.

**S3.3: Three: start from the event**
- *On screen:*

```c
case (stop):
  if (state is green light)
    turn off green light
    go to next state
  // else do nothing
  break;
```

> The third way turns it on its side. Switch on the event, and look at the state inside. When stop arrives: if we're green, turn it off and go to the next state. Otherwise, nothing. That can be neater when events are what your code is organised around. What it makes harder is housekeeping, like noticing that yellow's time is up. You can make housekeeping an event of its own.

*Animation, slide S3-3 · A quarter turn*
- The 3 × 3 board from S2.4 stands up and **turns through ninety degrees**: rows that were states are now columns, and events run down the side. The pegs stay in their cups.
- On "housekeeping", a gap shows at the bottom edge. A fourth row, *tick*, slides in.

**S3.4: Four: make each state an object**
- *On screen:* `Enter` · `Exit` · `EventGo` · `EventStop` · `Housekeeping`; *context: holds the current state*.

> The fourth way is the state pattern. Each state is an object with the same set of functions. Enter turns its light on. Exit turns it off. There's one for go, one for stop, and one for housekeeping, called regularly, so a state can notice a timeout. A bigger object, the context, remembers which state is current and passes each call along. When a state says it's time to move, the context calls exit, picks the next state, and calls enter. The switch statement is gone.

*Animation, slide S3-4 · Three lamp-keepers' kits*
- Three identical **toolboxes**, red, yellow and green, open to show the same five tools in the same five slots, labelled with the function names.
- A frame marked *context* holds one toolbox at a time. A call comes in at the top and lands on the matching tool.
- On "calls exit, picks the next state, and calls enter", the tool *Exit* turns, the boxes swap in the frame, and *Enter* turns, with the lamp following.

**S3.5: Five: make it a table**
- *On screen:* the table, states down the side: light, go, stop, timeout.

| State | Light | go | stop | timeout |
|---|---|---|---|---|
| Red | red | Green | Red | Red |
| Yellow | yellow | Yellow | Yellow | Red |
| Green | green | Green | Yellow | Green |

> The fifth way starts on paper. Give every state a row and every event a column, and fill in where each pair leads. One look shows you the whole machine, and any gap is an event nobody thought about. Toys with thirty buttons were designed this way, because however odd the moment, someone will press that button.

*Animation, slide S3-5 · The kitchen-table grid*
- A sheet of squared paper. The headings are written in, then the cells fill in reading order, each in its lamp's colour.
- One cell is left blank, and a **draught** blows through it: a curl of air lifts the paper's corner. It's filled, and the paper lies flat.
- On "thirty buttons", the sheet briefly grows to thirty narrow columns with buttons along the top, and one small button at the end gets pressed.

**S3.6: The table becomes the program**
- *On screen:*

```c
struct sStateTableEntry stateTable[] = {
  // light        go            stop          timeout
  { kRedLight,    kGreenState,  kRedState,    kRedState   }, // Red
  { kYellowLight, kYellowState, kYellowState, kRedState   }, // Yellow
  { kGreenLight,  kGreenState,  kYellowState, kGreenState }, // Green
};
```

> And then the table can be the code. Store it as data, and write one small engine that looks up the current row, finds the column for the event, and does what it says. The engine doesn't know anything about stoplights, so you can use it again for the next machine. For three states it's hardly worth it. For dozens of similar states it's excellent. If the table lives in a spreadsheet, a short script can write out the data for you, which beats typing it in and slipping by one.

*Animation, slide S3-6 · The cam drum*
- The squared sheet lifts off the table and wraps around a **drum** (`cylinder`). Its cells become raised pegs.
- The drum turns to the current row. An event presses one of three levers, the lever meets a peg, and the lamp changes. Two events are run this way.
- On "the next machine", the sheet is slipped off and another one, with different colours, goes on the same drum. The levers don't change.
- The tag reads *illustration: early stoplights really were run by drums with pegs* (Appendix A.12; cut it if it can't be confirmed).

**S3.7: Richer tables**
- *On screen:* yellow + go: *keep the event for red* · green + timeout: *log an error* · green + stop: *go to yellow, set the timer*.

> Real tables say more. A go that arrives during yellow might be kept, and handled once the light is red. A timeout during green should be impossible, so log an error. Once the cells hold actions like these, the table may be too rich to be plain data, and you'll go back to one of the other forms. It's still the best document you can have.

*Animation, slide S3-7 · Margin notes*
- Three cells of the table open like little **hinged windows**, each with its longer note behind it.
- On "kept", the *go* tag is tucked behind the yellow cell and slides out again when the lamp turns red.
- On "the best document", the drum sits in the background while the paper sheet is pinned up in front of it.

**S3.8: Which one?**
- *On screen:* 1. *least code* · 2. *least copying* · 3. *easiest for someone else to read*.

> Which should you choose? Be lazy. Take the one with the least code. If they're about the same, take the one that copies the least. Still stuck? Take the one someone else will read most easily. Whichever it is, keep the states separate enough that a test can call one on its own and check what comes back. State machines can become a tangle, but for a system that reacts to events, nothing handles it better.

*Animation, slide S3-8 · Five doorways, one room*
- Five archways labelled *state*, *hidden*, *event*, *object*, *table*. Five tokens go in with the same event and come out of the far side side by side, on the same lamp.
- On "Be lazy", three sieves drop in front of the arches in turn, one for each question, and each catches a few until one arch is left lit. No arch is marked as *the* winner; the lit one differs on two quick repeats.

---

## S4. The dog at the gate (~2.4 min) *[pp. 182–183]*

**S4.1: What a watchdog is for**
- *On screen:* *watchdog timer: no signal in time → reset*; *fail-safe*.

> Software crashes. Even careful software. Wires come loose, and stray radiation flips bits. Many devices sit where nobody can turn them off and on again, so they have to rescue themselves. Most processors have a watchdog: a timer that your code must reset, over and over, to say that all is well. If the signal doesn't come in time, the watchdog restarts the processor. It isn't for ordinary errors. It's for when nothing else can bring the system back.

*Animation, slide S4-1 · If nobody comes*
- The dog (R4) lies by the gate, its bowl full. The lantern comes by, strokes it, and the bowl refills. It happens twice.
- The lantern stops dead in a side street. The bowl empties. The dog stands and barks once.
- `lightLeak` sunrise sweeps across the street, every light in the town goes out, and the lantern starts again from the first door: *reset*.

**S4.2: Where it belongs**
- *On screen:* *one place: the main loop, where everything has to pass*.

> So where do you signal it? Ideally in one place: a point the code can only reach if every part of the system is running. Usually that's the main loop, once each time round. That may mean a longer timeout, and that's fine. Watching everything slowly is better than watching one corner quickly. If some low-level code really has to signal it, treat that code as dangerous ground, and check it twice.

*Animation, slide S4-2 · The last gate on the round*
- The round from S0.2 from above. Each of five doors stamps a small disc the lantern carries. Only a disc with all five stamps opens the last gate, where the dog is.
- On "one corner quickly", a small fast loop around one door is drawn and then faded out, and the long loop brightens.

**S4.3: Pause: what's wrong with this?**
- *On screen:* `timer interrupt: pet the watchdog`; the ring.

> Someone has an idea. Use a timer interrupt, a little faster than the watchdog, and signal it from there. It never gets forgotten. What's wrong with that? <gap 4>

*Animation, slide S4-3 · The clockwork hand*
- A clockwork hand on a wall bracket is fixed over the dog, with a timer dial behind it. It is still during the countdown.

**S4.4: Answer: three ways to waste a watchdog**
- *On screen:* ✗ *in a timer interrupt* · ✗ *inside the delay function* · ✗ *sprinkled through the slow parts*.

> The interrupt keeps firing even when the main code is stuck in an endless loop. The dog is perfectly happy, and the system is dead. Never do this. The same goes for hiding it in the delay function, because code that's stuck may well be calling delay. And sprinkling it through the five or six slowest functions gives you five or six places to hang unnoticed.

*Animation, slide S4-4 · A contented dog*
- The clockwork hand strokes on and on. Behind it the lantern walks in a tiny circle in a dead-end yard, and the rest of the street is dark.
- On "the delay function", the hand moves to a bench. On "sprinkling", it splits into six small hands along the street, and the dog follows none of them.

**S4.5: Living with it**
- *On screen:* *off while debugging* · *say so at boot* · *blink an LED: a heartbeat*; `PetTheDog()`.

> In practice: turn it off while you bring up a board or use a debugger, or every breakpoint becomes a reset. Make that easy, and print a line at startup saying whether it's on, because you don't want to ship without it. Blink an LED each time you signal it, and the device has a heartbeat you can see. One more thing. This used to be called kicking the dog. One company found a function called Kick The Dog in its main loop, and it became Pet The Dog. People also say feeding, or walking. Words change, and they matter.

*Animation, slide S4-5 · The name on the collar*
- A breakpoint pin stops the lantern; the dog's bowl is put on a shelf marked *debug*, and taken down again.
- A lamp over the gate blinks with each stroke: the heartbeat.
- On "Pet The Dog", the collar tag is turned over, and the old engraving `KickTheDog()` is replaced letter by letter. The tail wags once.

---

## S5. Six main loops (~4.5 min) *[pp. 184–197, Figures 6-5 to 6-11]*

**S5.1: Blink and wait**
- *On screen:* `main: init; while (1) { toggle LED; delay }`.

> Now the main loop itself. It usually starts as the simplest thing possible: set up, then forever, toggle a light and wait. Some beginner boards give you just the two pieces, setup and loop, but somewhere behind them there's always a main like this one.

*Animation, slide S5-1 · Behind the stage set*
- A painted shopfront with two doors, *setup* and *loop*. The front swings open on a hinge and shows the real street behind, with `main` over the gate and the ring of road.
- Time rails for *main*, *LED*, *delay* are drawn down the side for one lap. The delay's bar is by far the longest.

**S5.2: Read, write, toggle, wait**
- *On screen:* adds `read inputs`, `write outputs`. *For example: read 5 ms, write 5, toggle 1, delay 500.*

> Add real work: read inputs, write outputs, toggle, wait. It works, and it has one big problem. It blocks. If an input arrives just after we've looked, it sits there through the whole delay. Say the delay is half a second: a press could wait 506 milliseconds before anyone looks again.

*Animation, slide S5-2 · The bench*
- The lantern does its three quick jobs, then sits on a bench. While it waits, the street behind slides past with `uvTranslate`: the same three doors again and again, unattended.
- A letter arrives at *inputs* one step after the lantern leaves. A counter beside it runs to *506 ms* (tag: *for example*). Then the lantern comes round.

**S5.3: Give the light to a timer**
- *On screen:* `timer interrupt: toggle LED` · `main: read inputs; write outputs; pet watchdog`.

> Waiting is a silly job for a processor. Let a timer interrupt toggle the light. That's quick enough to be safe in an interrupt. Now main just reads, writes and pets the watchdog. One thing is lost: the light used to prove that the whole loop was running, and now it only proves that the timer is. That's why the watchdog has joined in. This assumes reading and writing are both quick enough not to hold each other up.

*Animation, slide S5-3 · The clockwork lamplighter*
- The bench is carried off. The street lamp gets its own small clockwork, and ticks on and off by itself on a violet rail.
- The loop tightens to a short ring. On "only proves that the timer is", the ring is stopped for a moment. The lamp goes on blinking cheerfully. The dog's bowl starts to empty.

**S5.4: Let interrupts do everything**
- *On screen:* three interrupts: *toggle LED*, *copy data in*, *copy data out* · `main: while (1) { pet watchdog; sleep }`.

> What if an input can't wait for an output to finish? Then let interrupts do all the work. Data arrived: copy it in. Ready to send: copy it out. Each one minds its own business, and main sleeps until something wakes it, which saves power. But it's harder to follow and harder to debug, because things happen whenever they happen. And copying a lot of data is exactly the kind of slow job that doesn't belong in an interrupt.

*Animation, slide S5-4 · Eyes closing*
- The lantern settles by the gate, and the picture's edges close in with `vignette`: the processor sleeps.
- Three violet windows do their jobs on their own rails at uneven moments. Each one opens the eyes briefly; the lantern strokes the dog, and the eyes close again.
- On "a lot of data", one window's job runs very long, and two others blink *waiting* behind it.

**S5.5: Let interrupts leave a note**
- *On screen:*

```c
timer interrupt:  led_change = true
data interrupt:   data_available = true
output interrupt: output_ready = true
main: while (1)
  if led_change:     toggle led;  led_change = false
  if data_available: copy input;  data_available = false
  if output_ready:   copy output; output_ready = false
  pet watchdog
  sleep
```

> The middle way is often the best. Each interrupt only sets a flag and leaves. Main wakes, looks at the flags, does the work, pets the dog, and sleeps. Interrupts stay short, the processor still sleeps, and you control the order. Two reminders. The flags must be volatile, or the compiler may decide they never change and remove your checks. And change them with interrupts off, because that's the race we started with. And if all those ifs look like a state machine, well spotted.

*Animation, slide S5-5 · Porch lights*
- Three houses with porch lights. An interrupt does one thing: switches a porch light on. The lantern comes round, sees the light, does the job, and switches it off.
- On "volatile", a ghost of the lantern walks past without looking up, reading from a note that says *lights: all off*. The note is torn up, and it looks properly.
- On "interrupts off", the shutter from S1.6 rolls down for the moment the switch is flipped (a named callback).

**S5.6: A very small scheduler**
- *On screen:* `for each task: if time to run, call it, set its next time`; *run to completion*.

> Or build it around time. A timer tick counts up. Main goes down a list of tasks, and each one that's due gets called and given its next time. Each task runs to completion: interrupts can break in, but no other task can. So one slow task delays the rest, and in the worst case they all run back to back before the dog is petted, so give the watchdog time for that. A bigger system, a real-time operating system, can be preemptive: a more important task can interrupt a less important one. This one can't, and often doesn't need to.

*Animation, slide S5-6 · The town clock*
- A town clock whose face carries small **movable pegs**, one per task, each marked with its period. The hand passes a peg, its task runs on the rails, and the peg jumps ahead to its next time.
- On "back to back", three pegs bunch together and run as *20 + 35 + 50 = 105 ms* (tag: *for example*). A bowl sized for 100 ms empties just before the end. A 150 ms bowl doesn't.

**S5.7: Active objects: we'll call you**
- *On screen:* *timer → [queue] → LED task* · *data → [queue] → data task → [queue] → output task*; *inversion of control*.

> The last style needs an operating system, and you'll meet it in code that comes with Bluetooth chips. Every job is its own task, with private data, and tasks only talk by sending messages. An interrupt just posts a message. The data task waits, gets one, handles it, and posts another to the output task. Your code no longer runs the show. The framework does, and it calls you when it needs you. Don't call us, we'll call you.

*Animation, slide S5-7 · Shops with letter slots*
- The street's doors turn into shops, each with one letter slot and a lamp inside. Nobody goes in or out; only letters move.
- An interrupt drops a letter at *data*. The lamp there comes on, the letter is worked on, and a new letter goes out to *output*.
- On "Your code no longer runs the show", the view rises: the lantern has gone from the street and is a plain idle light by the gate.

**S5.8: The message pump**
- *On screen:* `while (1) { wait for message; switch (message) { … } }`; *one place to wait*.

> How do you spot one? Look for the message pump: wait for a message, then a big switch on which message it was, then back to waiting. That's the only place the task should ever wait. Tracing a message through several tasks can feel like a lot of digging. From the vendor's side it makes sense: the messages are a contract, and they can call your code without knowing anything about it. Another name for the same idea is the actor pattern, and inside, each one is usually a state machine.

*Animation, slide S5-8 · Inside one shop*
- The front of one shop lifts away. Inside: a slot, a short row of waiting letters, and a desk with a **pigeonhole rack**, which is the switch. A letter is taken, matched to a pigeonhole, handled, and the desk is clear again.
- On "the only place", a single chair under the slot lights up. A second chair, at the back by a *delay* sign, is taken away.

**S5.9: Pick, and mix**
- *On screen:* the six loops in a column with one line each (my summary; Appendix A.11).

| Loop | Good at | Watch out for |
|---|---|---|
| Blink and wait | Starting | Blocks |
| Timer for the light | Freeing main | Light proves only the timer |
| Interrupts do everything | Fast response, sleep | Long interrupts, hard to debug |
| Interrupts set flags | Short interrupts, control of order | Globals: volatile, guarded |
| Small scheduler | Regular jobs | A slow task delays the rest |
| Active objects | Separation | Needs an operating system |

> Six loops, and none of them is the right one. They can be mixed, too: a small scheduler with a light on its own timer, or a flag that moves a task to the front of the list. Start with the simplest, and move on only when something real makes you.

*Animation, slide S5-9 · Six small streets*
- The six streets stand side by side as **matchbox models**, each with its own tiny moving light, running one at a time as it's named.
- On "mixed", a house is lifted out of one model and set down in another, and both keep running.

---

## S6. A real corner (~1.4 min) *[pp. 199–201, Figure 6-12]*

**S6.1: Pause: how many lights?**
- *On screen:* the crossroads from above, four lights and four car sensors; the ring.

> Let's put it together. A small town wants lights at its busiest corner. Four lights, each with red, yellow and green, and four sensors that know when a car is waiting. Before any code: how many separate things are you really controlling? <gap 4>

*Animation, slide S6-1 · The corner from above*
- The town's corner, seen straight down. Four stoplights swing into place and four sensor rings are painted on the road. Then it's still.

**S6.2: Answer: two**
- *On screen:* *north–south* · *east–west*; states: *NS green → NS yellow → all red → EW green → EW yellow → all red*.

> Two. Opposite lights always show the same thing, so the problem is half the size it looked. Name them before you write a line: north–south and east–west. Without names, any code is gibberish. Then draw the states. And ask what's missing: is there a left-turn light? A crossing? Here, neither. As for where it starts, that hardly matters. All red is a safe choice.

*Animation, slide S6-2 · Folding the map*
- The map folds along both diagonals, so each light lands on its twin. Two lights are left, and two names are painted on the road.
- A ring of six states is laid round the corner. A token goes round it once and the two lights follow. One of them is red at every step.

**S6.3: Then the world arrives**
- *On screen:* *broken sensor, or a bicycle → a timer on green* · *cars run the yellow → a moment of all red*.

> Then reality turns up. What if a sensor breaks, or a bicycle doesn't set it off? Without help, the light waits forever. So add a timer, and no state can trap you. What if people run the yellow? Add a short spell when everything is red, so the corner clears before the next green. Both are easy to add, because the states were drawn first. It makes a good question for a tester, too: how would you test this controller?

*Animation, slide S6-3 · A bicycle waits*
- A bicycle rolls onto a sensor ring, and nothing happens. The ring of states stands still and the bicycle's shadow grows. A timer is clipped to *green*, and the ring turns.
- A car slips through on yellow. The two *all red* beads swell slightly, and on the next turn the car is clear before the other side goes green.

---

## S7. Outro (~0.4 min)

**S7.1: What runs next**
- *On screen:* *protect what's shared* · *an answer for every event in every state* · *one place for the watchdog* · *the simplest loop that answers in time*.

> So, what runs next? If two tasks share something, let one at a time touch it, and keep that short. Write the behaviour down as states and events, with an answer in every box. Let the watchdog judge the whole system from one place. And pick the simplest loop that answers in time. One processor, one thing at a time. The rest is deciding.

*Animation, slide S7-1 · Towards morning*
- The lantern makes one last quiet round. At each line it passes one thing from the video: the booth with its peg, the nine-peg board, the dog at the last gate, the ring of road.
- The sky lightens by a few shades with a plain CSS gradient. The lantern is hung on a hook by the gate, still lit, and the title comes back under it.

---

## Appendix A: Corrections and checks

1. **Which interrupts to turn off (correction).** The source's fix for the interrupt version of priority inversion is to disable the others "when the button interrupt occurs". But in that example the button interrupt is the one that's masked. The others have to be disabled when *main* enters its critical section. S1.8 says it that way.
2. **The go handler can't change the state (correction).** `HandleEventGo(struct sStateTableEntry *currentState)` assigns to its own copy of the pointer, so the caller's state never changes. It also uses `currentState->go`, while the field is `goEvent` and holds a state number, not a pointer. The video shows only the table, and describes the engine in words. A storyboard that wants the engine on screen should use a function that returns the new state.
3. **The handler restarts the timer on every go (correction).** Since a go during yellow leaves the light yellow but still calls `StartTimer()`, a steady stream of go messages would hold it on yellow forever. The timer should start only when the light changes.
4. **The table lacks its closing semicolon** in the source. Added.
5. **"The blink-red state".** The watchdog section says the chapter started by mentioning a blink-red state. It didn't. Dropped.
6. **Yellow and go.** The main figure and the table ignore it. The richer table keeps it for red. Both are shown, at S2.4 and S3.7, as two choices.
7. **The nine cells** agree across the figure, the switch versions, the state pattern and the table: checked by model, three real changes and six that stay.
8. **The race.** Checked for a press at every point: lost only between the read and the clear. A press before the read is merged with the first one. With interrupts off during the section, nothing is lost.
9. **Illustration numbers** (not in the source, and tagged on screen): the 5/5/1/500 ms loop and its 506 ms wait; the 20 + 35 + 50 ms tasks and the 100 and 150 ms watchdogs.
10. **The intersection.** The source gives the hints; the six-state ring is worked out here. Checked: one direction is always red, there's an all-red state between the two, the light sticks without a timer when a sensor is dead, and the timer reaches every state. The two all-red states look alike but must be kept apart.
11. **The six-loop summary table** is ours, drawn from the source's remarks on each.
12. **To confirm before building:** that early stoplight controllers used motor-driven cam drums (S3-6's tag). It is general knowledge, not from the source.
13. **"Stray radiation"** stands for the source's "cosmic rays".
14. **Left out:** the operating-system reading list, named products and authors, the *Star Trek* line, the pattern book's quotation and the advice on interviewing.

## Appendix B: Spoken forms (ElevenLabs)

| Written | Narration spelling |
|---|---|
| LED | "L E D" (the script mostly says "light") |
| `main` | "main" |
| `init` | "in-it" (pretest) |
| `PetTheDog()` | "Pet The Dog" |
| 506 ms | "five hundred and six milliseconds" |
| 105 ms | not spoken |
| mutex | "mew-tex" (pretest) |
| NS, EW | "north–south", "east–west" |
| ISR, RTOS | avoid; say "handler" and "real-time operating system" |

## Appendix C: Build plan

- Use the current Remotion project layout (`video/`, `storyboard/`, `deck/`), with the script as data, `{cue}` marks and `<gap 4>` at the four pauses.
- Storyboard stills first, then voice, timing and the speech check. Look at every `@end` frame before the full render.
- New motifs to draw: the street and ring road, the lantern, the stoplight, the time rails, the dog and bowl.
- Keep effect wrappers out of parents that clip, round or scale (`REMOTION_GUIDE.md` §8).

## Appendix D: Decisions

- **Title.** *What Runs Next* is a working title. Alternatives: *One Lantern, Many Doors*; *Pet the Dog*; *Nine Answers*.
- **One video or two.** It can split after S3 into *States and Events* (S0–S3) and *The Loop and the Dog* (S4–S7), at about 10½ and 9 minutes. Recommended: keep it as one, since the loops use everything before them.
- **The watchdog anecdote.** Kept in three sentences, without the owner.
- **Cuts if time is short,** in order: S5.8 folded into S5.7 (~35 s); S3.7 (~30 s); S1.1's luggage cut to one line (~20 s); S5.9's table shown without narration (~20 s).

## Appendix E: Coverage of the source

| Source | Beats |
|---|---|
| p. 169 tasks, scheduler, one-task scheduler | S0.1, S1.1 |
| pp. 169–172 shared memory, race (Fig. 6-1) | S1.2–S1.4 |
| p. 172 critical sections, mutex, atomic, latency, real-time | S1.5, S1.6 |
| pp. 172–174 priority inversion (Fig. 6-2) | S1.7, S1.8 |
| pp. 174–176 state machines, stoplight (Fig. 6-3) | S2.1–S2.4 |
| pp. 176–177 state-centric; hidden transitions | S3.1, S3.2 |
| p. 178 event-centric | S3.3 |
| pp. 178–179 state pattern | S3.4 |
| pp. 179–181 table-driven (Fig. 6-4) | S3.5–S3.7 |
| p. 182 choosing | S3.8 |
| pp. 182–183 watchdog, terminology box | S4.1–S4.5 |
| pp. 184–186 polling and waiting (Figs. 6-5, 6-6) | S5.1, S5.2 |
| p. 187 timer interrupt (Fig. 6-7) | S5.3 |
| pp. 189–191 interrupts do everything (Fig. 6-8) | S5.4 |
| pp. 191–192 interrupts cause events (Fig. 6-9) | S5.5 |
| pp. 193–195 very small scheduler (Fig. 6-10) | S5.6 |
| pp. 195–198 active objects (Fig. 6-11) | S5.7, S5.8 |
| p. 198 further reading | left out |
| pp. 199–201 the intersection (Fig. 6-12) | S6.1–S6.3 |
