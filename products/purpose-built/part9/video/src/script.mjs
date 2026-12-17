// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Divide by 200,000";
export const SLUG = "divide-by-200-000";
export const CHAPTERS = ["Cold open","Where the time comes from","Timer pieces","The math: 20 Hz","A difficult goal: 17 Hz","A long wait: 13 Hz","Using the timer","Pulse-width modulation","Shipping the product","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Where we are",
  "vo": "Here's where we are. A small board: a microcontroller, an L-E-D on one pin, and a button on another. The main loop toggles the L-E-D whenever it gets around to it, and a button press makes it blink faster. Two ideas carry everything that follows. A register is an address whose bits drive the hardware. And an interrupt is the hardware calling a function of yours, the moment something happens."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Three exact blink rates",
  "vo": "Right now the blink is uneven. The L-E-D toggles when the loop gets to it. Then marketing comes back. The button should step through three exact blink rates: six and a half, eight and a half, and ten hertz. Whenever it gets around to it isn't good enough any more. For the first time, the software has to keep time. One blink is an on and an off. So a 10 hertz blink means 20 toggles a second. Eight and a half means 17, and six and a half means 13. Hold on to that 20. This video is about hitting those numbers exactly, with a timer."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "A timer is a counter",
  "vo": "A timer is a counter fed by a clock: every tick, the count goes up by one. It runs in the silicon, beside your code, so counting costs your code nothing. But it's only as precise as its clock. So where does that clock come from? Most chips multiply a slow, cheap crystal up with a phase-locked loop, a P-L-L. Eight megahertz in, seventy-two out, say. Many small chips skip the crystal and use an internal R-C oscillator. It's cheaper, but it drifts, and drift becomes error in anything timed."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Divide by 200,000",
  "vo": "Engineers describe a chip in one breath: the part, how many bits, and the clock. An S-T-M thirty-two F one-oh-three, 32-bit, 72 megahertz. An M-S-P four-thirty, 16-bit, 16 megahertz. Our example chip is small: 8-bit, with a 4 megahertz clock. For a 20 hertz interrupt, the timer has to divide four million ticks a second down to twenty. That's dividing by two hundred thousand. The chip has two 8-bit timers and a 16-bit one. An 8-bit counter tops out at 255, the 16-bit one at 65,535. Two hundred thousand needs eighteen bits. None of them can count that high. The fix is called a prescaler."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Prescaler, counter, compare",
  "vo": "Here's how the pieces fit. Along the top, the system clock, ticking. The prescaler divides that clock before the counter ever sees it. With a prescaler of two, the counter's clock runs at half speed: one tick for every two above. The counter climbs on the slow clock: zero, one, two, three, and on up. And the compare register watches. Set it to three. On every tick, the timer asks: is the count equal to three? No, no, no, yes. That match is where something happens. Then the timer keeps counting, or resets to zero, depending on how you set it up."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Pause: ticks between matches",
  "vo": "Now set the timer to reset on a match. The count goes zero, one, two, three, and then? Prescaler two, compare three, reset on match. How many ticks of the system clock pass from one match to the next? Not six. Eight. After three, the counter goes back to zero, so it visits zero, one, two and three: four counts, two clock ticks each. Counting from zero adds one."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Counting from zero adds one",
  "vo": "That off-by-one matters. A counter that starts at zero and resets at N takes N plus one steps, so compare three divides by four. Many prescaler registers work the same way. So from here on, prescaler and compare in the math mean how much each one divides by. The register holds one less: to divide by a thousand, write 999. Check your manual, because not every chip counts from zero. Some timers only act when they overflow. That's an implied match at 255 for an 8-bit timer, so they divide by 256. So: in the math, divide-by amounts. In the register, one less."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "What a timer is made of",
  "vo": "A timer is a handful of registers. Names differ by vendor; the jobs don't. The counter holds the ticks so far. The compare register holds the target; there are often two or three. The action register says what happens on a match. It can raise an interrupt, stop or keep counting, reload the counter, or drive an output pin, with no code running. A clock register picks which clock comes in, and the prescaler divides it. The control register starts it, and the interrupt registers enable, clear and report its interrupts. To learn a new chip's timer, read the vendor's sample code with the datasheet open."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Two dividers in a row",
  "vo": "Now the math. A timer is two dividers in a row. Our example chip's four megahertz clock comes in on the left. The prescaler divides it first. Then the counter divides again: it counts up to compare, matches, and starts over. What comes out is the interrupt frequency. As a formula: interrupt frequency equals clock in, divided by prescaler times compare. You know the clock, and you know the goal. Frequency is one over the period, so 20 hertz means once every fifty milliseconds. Picking the two numbers is an optimisation problem."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Every register has a size",
  "vo": "And every register has a size. N bits hold two to the N values, so the largest is one less. Eight bits go up to 255. Ten bits, 1,023: that's our prescaler. Sixteen bits, 65,535. Twenty-four bits, about sixteen point eight million. Signed numbers spend the top bit on the sign, so a signed 8-bit value runs from minus 128 to 127. Even 64 bits can't count the orders of a shuffled deck of cards. So for our timer, three rules. Whole numbers only. Compare at most 255. Prescaler at most 1,023."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Round it, or factor it",
  "vo": "First try: the smallest prescaler that could work. Pin compare at 255, and solve. Four million over 255 times 20 is 784.31. You have to round. Round up to 785: 19.983 hertz, under a tenth of a percent slow. Round down to 784: 20.008 hertz, four hundredths of a percent fast. Close, but not exact, and compare can't go past 255. Better: prescaler times compare has to equal four million over 20. That's two hundred thousand. And that splits into a thousand times two hundred. A thousand fits in ten bits, two hundred in eight. Exactly 20 hertz, zero error. When it splits into pieces that fit, you're done."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "The flowchart",
  "vo": "That's the first question of a little flowchart. Does clock over goal split into a prescaler and compare that fit? If yes, you're done. If not, find the minimum prescaler and round it up. If that doesn't fit the register, the timer can't do it: an exception. If it fits, calculate compare, round to nearest, and check the error. If you can live with it, you're done. If not, double the prescaler, if it fits, and go round again. Failing that, brute force: try them all. Twenty hertz took the shortest path. Straight down the first arrow, to done."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "17 Hz: no clean split",
  "vo": "Next rate. An 8.5 hertz blink needs a 17 hertz interrupt. Four million over seventeen is 235,294 point one, and a bit. It won't split cleanly. On the flowchart, the first answer is no. So find the minimum prescaler. Four million over seventeen times 255 is 922.72. Round up to 923. That fits in ten bits. Now compare: four million over seventeen times 923 is 254.92, which rounds to 255. And the actual frequency is 16.995 hertz. The error is a hundred times the difference from the goal, divided by the goal: three hundredths of a percent."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Both ends of the range",
  "vo": "That's one end of the range of prescalers that work. The other end is the largest prescaler the register holds: 1,023. Then compare is 230, and the frequency is 17.0003 hertz. The error drops to two thousandths of a percent. The smallest prescaler gets within three hundredths of a percent. The largest does fifteen times better. What about doubling? 923 times two is 1,846, and the register stops at 1,023. That branch is closed, and the flowchart ends at brute force."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Brute force",
  "vo": "Brute force sounds expensive, but here it's small. For every prescaler from 923 to 1,023, work out compare, round it, compute the actual frequency, and keep the pair with the smallest error. That's a hundred and one tries. Here's the error for each one. Most are around a tenth of a percent. A few are much shorter. The shortest is at 997. 997 times 236 is 235,292, just two away from the ideal. That's 17.00015 hertz: an error of nine ten-thousandths of a percent. There's no better pair in the range."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Decide what error you can live with",
  "vo": "So which one do you pick? The minimum prescaler was one division, and three hundredths of a percent off. The maximum was one more division, and two thousandths. Brute force found the very best, nine ten-thousandths of a percent, but it cost you a script, and your time. For a blinking L-E-D, nobody will ever see the difference between any of these. The error is a requirement, like anything else. Decide what error you can live with, then stop."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "13 Hz: too slow for this timer",
  "vo": "Last rate. A 6.5 hertz blink needs a 13 hertz interrupt. Even with compare at 255, the minimum prescaler is four million over thirteen times 255: 1,206.6. Our prescaler stops at 1,023. Twelve hundred needs an eleventh bit. On the flowchart, that's the exception. The simplest fix is a bigger timer. With the 16-bit one, compare can go up to 65,535. The minimum prescaler is 4.7, so round it up to five. Then compare is 61,538. That gives 13.0001 hertz, eight ten-thousandths of a percent off. The compare does the heavy lifting, and the prescaler drops to five."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Or count in software",
  "vo": "If there's no bigger timer, there's another way. Disconnect the pin from the timer. Instead, have the timer interrupt you, and count in the handler. Set the 8-bit timer to 26 hertz: brute force finds 666 times 231. On every second interrupt, toggle the L-E-D. That's 13 toggles a second, a 6.5 hertz blink. It works on the small timer. But now software is in the loop, and software can be kept waiting. If another interrupt is running when the timer fires, the toggle lands late. The average rate is still right. The edges just aren't as crisp."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Main picks a row",
  "vo": "With the settings found, the hard part is over. The old main loop toggled the L-E-D itself. That toggle moves out of main and into the timer's interrupt handler. What's left in main is short: when the button is pressed, load the next timer setting. The settings are a small table: a thousand and 200 for ten hertz, 997 and 236 for eight and a half, and five and 61,538, on the 16-bit timer, for six and a half. Each press moves to the next row, and the blink changes rate without a wobble. Main picks a row and writes two registers. The timer does the timing."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Four steps",
  "vo": "So the job comes down to four steps. Take the toggle out of the main loop. Write the interrupt handler that toggles the L-E-D. Connect the pin. Some processors let any timer drive any output pin. Others allow it only on certain pins, with special settings. If your timer can't drive the pin, the interrupt handler toggles just that pin. Then configure the timer with your prescaler and compare, and start it."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "Too bright: duty cycle",
  "vo": "Then market research says the L-E-D is blindingly bright. Marketing wants four brightness settings: 100, 80, 70 and 50 percent. But a pin is only on or off. So switch it fast, and choose how long it stays on: pulse-width modulation, P-W-M. Here's a pin that's high for 20 percent of every period. Here, 50 percent: the plain toggle the timer has been doing all along. And 80 percent. The share of each period spent high is the duty cycle, and it's also the signal's average. An L-E-D's brightness follows that average. Zero percent is a pin held low. A hundred percent is a pin held high."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "Pause: PWM from two interrupts",
  "vo": "You can build P-W-M out of interrupts. Take the 20 hertz setting: the counter ticks four thousand times a second, and compare is 200. Now ping-pong between two interrupts. The first turns the L-E-D on and sets a new compare. The second turns it off and sets another. Keep the same 200-tick cycle, with the L-E-D on for 80 percent of it. What goes in each blank? 160, then 40. The two halves still add up to 200 ticks, so the cycle still lasts 50 milliseconds: on for 40, off for 10."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Flashes, or too many interrupts",
  "vo": "But look at it. Twenty cycles a second, and you see the L-E-D flashing, not dimming. Shorten the cycle, and the flicker blurs into a steady, dim glow. The price is interrupts. Every cycle costs two of them. Twenty cycles a second is 40 interrupts. Two hundred is 400. The better it looks, the more time the processor spends answering the timer. There's a better way."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "PWM in hardware",
  "vo": "Many timers have several compare registers, each with its own action. That's enough for P-W-M with no code at all. Watch the counter climb. Compare A is 100. When the count reaches A, the timer resets and sets the pin high. So A sets how often the cycle repeats. Compare B is 80. When the count reaches B, the timer sets the pin low and keeps counting. So B sets the duty cycle: here, 80 percent. The timer does both on its own. No interrupts. For example: with our 4 megahertz clock, a prescaler of 200 and A at 100 switch at 200 hertz, one cycle every five milliseconds."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "One number per press",
  "vo": "Once P-W-M is set up, a button press writes one number. B goes from 80 to 70 to 50, and the L-E-D dims in steps. A hundred percent is just the pin held on. Main never touches the L-E-D. The same trick does more. Step the duty cycle up and down, and the L-E-D breathes in and out, a slow snoring fade. Give a tricolour L-E-D three duty cycles, and you can mix colours. Two cautions. Which pins can do P-W-M depends on the processor, and it's usually a subset of the timer pins. And motors need their own flavours of P-W-M, with extra hardware."
 },
 {
  "id": "F26",
  "ch": 8,
  "ti": "Pause: the final blink rate",
  "vo": "Marketing has decided. A blue L-E-D, eight hertz, full brightness. Yes, eight. It wasn't one of the options. So: an 8 hertz blink, on our example chip. Find a prescaler and a compare. Double the blink rate first: a 16 hertz interrupt. Four million over sixteen is 250,000, a whole number. It splits cleanly into a thousand times 250. A thousand fits the prescaler, and 250 fits under 255. Exactly sixteen hertz, zero error. Zero-based registers would hold 999 and 249."
 },
 {
  "id": "F27",
  "ch": 8,
  "ti": "Untangle before you ship",
  "vo": "And they want to ship as soon as the parameters are set. But look at what the prototypes left behind. Nine modules, tangled together. At full brightness there's nothing for P-W-M to do. There's no rate to pick with the button, and no L-E-D to choose. Those modules go into version control, tagged, where you can find them again. The shipped design keeps four boxes. Main starts the L-E-D timer, which uses the I-O mapping and the processor's hardware layer."
 },
 {
  "id": "F28",
  "ch": 8,
  "ti": "Delete it, and the hard call",
  "vo": "Don't keep the old code around as comments. Commented-out code tells the next person nothing about why it's there, or whether it still works. Delete it, and trust the history. The harder call is dependency injection: handing the L-E-D code its pin through an I-O handler, so it can drive any L-E-D. That's flexible. But once a timer is tied to one pin, the setup is processor-specific anyway, and keeping it flexible means a configuration file for every case. Here, readable files win, even at the cost of a few bugs at first. Either choice is respectable."
 },
 {
  "id": "F29",
  "ch": 8,
  "ti": "What stays",
  "vo": "One thing stays: the I-O mapping header, old board included. It's a separate file, and it costs no cycles at run time. And embedded engineers tend to end up with the oldest hardware. The prototype code wasn't wasted. It helped marketing see the product, it taught you how the timer works, and it's why the final code can be this small. If you ever need a feature back, trust your future self to write it again."
 },
 {
  "id": "F30",
  "ch": 9,
  "ti": "A question worth answering",
  "vo": "Here's a question worth being able to answer. This function waits for a register bit to change. What's wrong with it? No comment, and no timeout. Fair points, but not the bug. The clue: on a scope, the bit clearly changes, but the function never returns. And it was compiled with optimisations on. The loop never changes what reg points to, so the compiler may read it once, and spin on the copy forever. The fix is one word: volatile. It tells the compiler the value can change behind its back, so read it every time."
 },
 {
  "id": "F31",
  "ch": 9,
  "ti": "Recap",
  "vo": "So, four things to take away. A timer divides a clock: the interrupt frequency is the clock, divided by prescaler times compare. Registers have sizes. Factor when you can, search when you can't, and use a bigger timer when nothing fits. For P-W-M, one compare sets the period, another sets the duty cycle, and the hardware does the switching. And before shipping, prune the prototype into version control, and keep what's cheap and likely to matter. Know the hardware well enough to make it keep time for you."
 }
];
