// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Wait for the Tick";
export const SLUG = "wait-for-the-tick";
export const CHAPTERS = ["Cold open","The interrupt path","Mask, set up, unmask","When to use interrupts","Polling","The system tick","TimePassed and rollover","Time-based events","A small scheduler","Publish and subscribe","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "One timer, one fed chicken",
  "vo": "Here's a small board with one job: feeding a chicken. A button, in case a fox shows up. A feeder. And a timer, timer 2, that says when it's time to feed. The timer runs out, and raises an interrupt. The processor runs the timer's interrupt handler, which sets one flag: feed the chicken. The main loop sees the flag, and grain drops. One timer, one interrupt, one fed chicken. It took registers in two parts of the manual, a handler, a vector table entry, and a shared flag."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Should this be an interrupt?",
  "vo": "But look at what that interrupt is for. It waits for time to pass. That's all. So should it be an interrupt at all? This video sets one up properly, then asks whether you should have. Wait for the Tick."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The interrupt path",
  "vo": "First, a quick map of an interrupt. The main loop is running. The chicken presses the button, and an interrupt request, an I-R-Q, reaches the processor. The processor saves its context: the registers it was using. It looks up the handler's address in the vector table. It runs the interrupt service routine, the I-S-R: here, one line that sets the flag. Then it restores the context, with a return from interrupt rather than a normal return, and the main loop picks up exactly where it stopped. If your compiler doesn't make you mark the handler, it adds that return for you. Request, save, look up, handle, restore. This video is about what comes before step one, and when to skip the whole path."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "Turn it off first",
  "vo": "Fault exceptions are set up for you. Most peripheral interrupts you configure yourself. The first step is odd: turn the interrupt off. Power-up already disabled it, so why bother? Because if it's somehow on, it could fire halfway through your setup, into a handler that isn't ready. That's a crash. So step one: disable it, before anything else."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "One line, taken apart",
  "vo": "Interrupts are set up through memory-mapped registers, and vendors ship a header so you don't write raw addresses. Take one line apart. N-vick, the interrupt controller, is a pointer: hex E-zero-zero-zero-E-zero-zero-zero, plus hex one-zero-zero, is hex E-zero-zero-zero-E-one-zero-zero, cast to a pointer to a struct. The struct lays the registers out in order: eight set-enable words, thirty-two bytes; twenty-four reserved words, ninety-six bytes; then the clear-enable words. Thirty-two plus ninety-six is hex eight-zero, as the comment says. So the first clear-enable word is at hex E-zero-zero-zero-E-one-eight-zero. A header turns an address into a name. And if no one wrote one for you, you can build this struct from the manual."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Set, clear, and the right bit",
  "vo": "Every interrupt here has two bits: one in a set-enable register, one in a clear-enable register. Writing a 1 to the clear bit disables it. That's called masking. Timer 2's bit goes in, and its interrupt is masked. But which bit? It's tempting to shift by two, for timer 2. But the bit is the interrupt's number, and this processor's vector table lists timer 2 as interrupt 28. So shift by 28: hex one-zero-zero-zero-zero-zero-zero-zero. Writing zeros does nothing, so you can't switch off another interrupt by accident."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Two switches",
  "vo": "Next, the peripheral. Picture the path from the timer to the processor. The timer's interrupt-enable register: set bit 0, and the timer asks for an interrupt when it expires. That's the first switch. Its control register gets single-shot mode: count once, then stop. But that doesn't turn the interrupt on. Many processors have a second switch, in the interrupt controller, documented in a different part of the manual. Both have to be on."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Pause: the timer expires, masked",
  "vo": "Here's where things stand. The timer's switch is on, and it's counting. The controller's switch is still off, from the masking step. The timer expires now. Does its handler run? No. The timer asked, but the controller was still masking it. Nothing runs, and no grain drops. The last two lines fix that: set bit 28 in the set-enable register to unmask it, and set the counter-enable bit to start the timer. Now the next expiry reaches the handler. Mask, configure, unmask, start."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Their power, and their price",
  "vo": "So when is an interrupt the right tool? When a buffer needs filling or emptying, like a serial port's: the interrupt is a background task that feeds it while the main loop uses the data. When an input must be handled fast. And when checking for an event would steal time from other work. But interrupts cost something. Overhead each time, and it adds up. And determinism: without interrupts you can say, once x happens, y happens. With them, you can't. The code stops being linear, so debugging is harder, and races that depend on exact timing are very hard to find. And the setup is compiler- and processor-specific, so it's less portable. That's the price of a background task you can't see."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Save them for their special power",
  "vo": "Interrupts can cost more to build and maintain than another solution. So save them for their special power. The system is time-critical. Or an event is expensive to check for, and rare. Or a short background task makes the system run more smoothly. If it's none of these, try it without an interrupt first. Now hold up the feed timer. Feeding a chicken isn't time-critical, it's cheap to check, and it runs on a schedule. None of the three fits."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "Are you done yet?",
  "vo": "Some needs can be met in hardware, like a faster processor. The rest you solve in software, and the simplest way is polling. Ask a person 'are you done yet?' five times, and they'll get annoyed. Ask a peripheral five thousand times, and it doesn't mind. That's polling. It costs processor time, even when nothing happens. But in an idle loop, that time is free anyway."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "The idle loop",
  "vo": "For the chicken, the fox button and feed timer were interrupts sending events to the main loop. If that's all the system does, make them checks in the loop. Each time round, read a status bit. Fox button pressed? Time to feed? Hardware finished? Everything the system waits for is right there in the code. When you poll hardware, add a timeout, in case you missed the event or the hardware never got the command. One case you can't poll: a sleeping processor needs an interrupt to wake it. But the chicken only needs us to wait for time to pass, which is what many embedded systems spend their cycles doing."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "The system tick",
  "vo": "Many systems have a tick: a timer interrupt that marks time passing, often once a millisecond. Each tick adds one to a counter. It needn't be a millisecond: an audio system might tick at 44,100 hertz. It's still an interrupt, but a general one that every timing need can ride on. The first thing it gives you is a delay: Delay M-S. It waits about that long. Poor for one millisecond, fine for ten or a hundred. Need better? Use a faster tick, and pay more interrupt overhead. The error comes from fenceposts and jitter."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "Fenceposts",
  "vo": "Fenceposts first. A fence a hundred metres long, with a post every ten metres. How many posts? Ten, says the quick answer. But then the end has no post. Ten gaps need eleven posts. Ticks work the same way: ticks are the posts, milliseconds are the gaps. To cover a whole delay, count one more tick than you'd think."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "Pause: five ticks from half-way",
  "vo": "Now jitter. A call to Delay M-S almost never lands on a tick. Say you call it with five, half-way between two ticks, and it counts five ticks. How long does it really wait? Four and a half milliseconds. The first tick comes after only half a millisecond, so you're short by half. Count six, and you wait five and a half: at least five. Counting n ticks gives between n minus one and n milliseconds. Count one extra for at least n."
 },
 {
  "id": "F16",
  "ch": 5,
  "ti": "Pick your side",
  "vo": "So for a one-millisecond delay, you choose. Count one tick: never more than a millisecond, but maybe less than one processor cycle. Count two: at least a millisecond, but up to two, less a cycle. Neither is wrong. Pick the one your application can live with, and make the code say which. For ten or a hundred milliseconds, it hardly matters."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "Don't block",
  "vo": "Back to the chicken. The obvious way is to call Delay M-S until the next feed. But while it waits, the main loop is stuck. And if a fox turns up and the chicken presses the button, nothing answers. While you wait with a delay, nothing else happens."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "Ask the clock instead",
  "vo": "Instead, add two small functions to the tick. Time Now returns the counter: ticks since boot. Time Passed takes a saved time, and says how many ticks have gone by since. Code never reads the counter directly. Now a delay is just: note the time, then keep checking Time Passed against the delay. Between checks, the loop does other work, fox button included. It's polling, against a clock."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Rollover",
  "vo": "There's a catch: the counter counts from boot, and sooner or later rolls over to zero. A 16-bit millisecond counter rolls over every 65.5 seconds. So it can never measure seventy seconds. A 32-bit counter lasts about 49.7 days. A 64-bit one, about 0.58 billion years. Will there really be no power cut before then? The counter's size sets the longest time you can measure."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Pause: after the rollover",
  "vo": "Here's the measuring function, written for rollover. If now is at least since, it subtracts. Otherwise it adds the ticks to the top, plus one for the wrap. Say the counter is 16 bits, so time max is 65,535. You saved since at 65,530, and now reads 5. What does Time Passed return? Eleven. Five isn't at least 65,530, so it takes the rollover branch: one plus 65,535 minus 65,530 is six, and five plus six is eleven. Count them: five to the top, one to wrap, five more. The counter went backwards; time didn't. With an unsigned type, plain now minus since gives eleven too."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "A time-based event",
  "vo": "Now the feed timer becomes a time-based event. After dispensing food, save the time. Then, in the loop's housekeeping, check whether the feed timeout has passed. In between, the system does whatever it needs: listens for commands, checks the panic button, maybe plays a game of falling blocks. The feed timer isn't an interrupt any more. It's one line in the loop, and you can see what it's waiting for."
 },
 {
  "id": "F22",
  "ch": 8,
  "ti": "Why a scheduler",
  "vo": "Time-based events are fine for one or two things. But the loop is filling up. Now add an egg check: if there's an egg, slowly blink a red light. You could write another time-based event, or stop writing them one at a time: for things that recur, let the timer drive a small scheduler that calls a task when it's due."
 },
 {
  "id": "F23",
  "ch": 8,
  "ti": "Once a second",
  "vo": "Here's a scheduler loop that runs about once a second. Note the time. Then forever: if a second has passed, run the scheduler and note the time again. The scheduler looks down its list and calls the tasks that are due. Its one main interface is Scheduler Run. You could also call it whenever nothing else is running. Once a second is plenty for a slow blink, and far too slow for the fox."
 },
 {
  "id": "F24",
  "ch": 8,
  "ti": "A task",
  "vo": "Each task is a small struct. When to run next, in ticks, and for a periodic task, the time between runs. A callback, the function to call, and whether the task is enabled. Above it, the callback's type: a pointer to a function that takes the task and returns nothing. Callers shouldn't know what's inside, so tasks get an interface: reset, set the next time, disable. Callers go through these, and never touch the fields."
 },
 {
  "id": "F25",
  "ch": 8,
  "ti": "Run, add, and stay polite",
  "vo": "To attach a task, set its callback, first run time and period, and hand it over with Scheduler Add Task. Now the egg check is in the list. Scheduler Run walks the list. A task that isn't due is passed over. A due task's callback runs, and the light blinks. A disabled task is skipped. Two limits. Tasks aren't interrupt-level, so no real-time work. And they must give control back quickly, because nothing will take it away. One slow task holds up the loop, and the fox waits. And if your scheduler keeps growing, you're writing an operating system. Consider using a real one."
 },
 {
  "id": "F26",
  "ch": 9,
  "ti": "Publish and subscribe",
  "vo": "That scheduler is a case of a common pattern: publish and subscribe, also called observer. The scheduler publishes how much time has passed. Tasks subscribe at their own intervals, like newspaper readers, some taking only the Sunday edition. The publisher doesn't know its subscribers; it just sends. Add one, and nothing upstream changes. That's loose coupling. With several kinds of news, like button events and sensor readings, each part takes only what it cares about. One kind of news: a scheduler. Many kinds: a message system."
 },
 {
  "id": "F27",
  "ch": 10,
  "ti": "The interrupting cow",
  "vo": "One last thing: a joke, as a sequence diagram. Me and you, with time running down. Knock knock. Who's there? Interrupting cow. Interrupting cow... Moooo! Who? That's an interrupt. It doesn't wait for you to finish your sentence. And your code finishes it afterwards, exactly where it stopped."
 },
 {
  "id": "F28",
  "ch": 10,
  "ti": "A question not to ask",
  "vo": "Speaking of jokes: if you interview someone for an embedded job, don't ask, know any good jokes? An interview asks two things: can they do the work, and can you work together? Ask about what matters to the job. Not about things that don't, or that people can't control. A test: would you ask a clever mystery device the same question? That goes for lunch, too. Kids? Don't ask. Hobbies are fine. Let them bring up what they want. Different minds solve problems you can't. Hiring people just like you is fast, and short-sighted."
 },
 {
  "id": "F29",
  "ch": 10,
  "ti": "Recap",
  "vo": "So, to wrap up. To configure an interrupt: mask, configure, unmask, start, with both switches on and the right bit. Save interrupts for their special power: time-critical, rare and costly to check, or a short background task. Otherwise, poll against a tick, handling fenceposts, jitter and rollover. And for things that recur, a small scheduler runs polite periodic tasks: publish and subscribe in miniature. Know the hardware well enough to hide it, and design the software so the hiding pays off."
 }
];
