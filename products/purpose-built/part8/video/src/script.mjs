// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Every Button Bounces";
export const SLUG = "every-button-bounces";
export const CHAPTERS = ["Cold open","The output side","A button on the board","Polling, or an interrupt","Edges, a flag, volatile","Configuring the interrupt","Debouncing","Which LED?","Dependency injection","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "One tap, nine presses",
  "vo": "Here's a small board: a microcontroller, an L-E-D blinking on one pin, and a push button on another. Tap the button, once. The code adds one to a counter on every rising edge of the button's pin. One tap, and the counter runs up to nine. You pressed once. The code counted nine presses. What happened?"
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "The pin, zoomed in",
  "vo": "Put a scope on the button's pin, and zoom in on that tap. It isn't one clean step down and back up. It chatters at both ends, as the contacts bounce. Count the rising edges: five going down, four more coming back up. Nine. You pressed once; the pin said nine. Every mechanical button bounces, and software has to work out what the person meant. This video is about reading a button, and then using it to choose which L-E-D to drive."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The output side, in three pictures",
  "vo": "First, the output side, in three pictures. A pin is a bit in a register, like P-one-out here. P-one-out or-equals bit two sets bit two, and the L-E-D lights. P-one-out and-equals not bit two clears it, and the L-E-D goes dark. Which pin the L-E-D uses lives in one header per board: pin two on one board, pin three on the next. And the rest of the code never touches a register: main asks a facade to blink, and only the I-O module talks to the processor. That was the output side. Now the input."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "A button, a pin and a pull-up",
  "vo": "Now the input. Here's the chip, pins seven to twelve down its right side, with the L-E-D on pin ten. The button, S-one, goes on pin nine: port two, pin two. Pressed, it connects the pin to ground. Pin nine can also be an analog input, so make sure it's set up as plain I-O. Released, nothing drives the pin at all. That's what the internal pull-up is for: a resistor inside the chip, up to the supply, that holds an input pin at one. Most chips also have pull-downs; then the switch goes to power instead. And pull-ups draw a little current, so a low-power design turns off the ones it doesn't need."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Pause: what does IOGet return?",
  "vo": "Setting the pin up takes three steps: add it to the I-O map header, make it an input that no other peripheral is using, and turn on a pull-up if it needs one. Then a function to read it: I-O get returns true if the pin is high, false if it's low. Now hold the button down. What does I-O get, port two, pin two, return? False. The button ties the pin to ground, so it reads low. That's called active low."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "A facade for the button",
  "vo": "I-O get reports the level of the pin, but the rest of the program wants to know what the person did. So put a facade on top: button init sets the pin up, and button pressed returns true while the button is down, by inverting the level. Nobody else has to remember that pressed means zero. Here's the architecture: main, the L-E-D module, the I-O mapping header with one version per board, and the pin handler over the processor. Now add the button. It uses the same mapping and the same pin handler. That's what the layers were for."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "Poll once a lap",
  "vo": "First request: while the button is held down, stop blinking. The simplest main loop: if the button is pressed, turn the L-E-D off, otherwise toggle it, then wait a while. But the button is checked only once a lap. Press just after a check, and the L-E-D carries on until the wait is over: up to one whole delay. How much lag is too much? Under fifty milliseconds feels snappy. A hundred, people notice. Two hundred and fifty, a quarter of a second, feels sluggish."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "Poll all the time",
  "vo": "Second try: check constantly. If the button is pressed, turn the L-E-D off; otherwise, toggle only when enough time has passed. Now a press is caught at the very next check, and the L-E-D goes off at once. This continuous asking is called polling. It's easy to read, top to bottom. But the loop spends its life asking a question whose answer is almost always no."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "Let the button interrupt",
  "vo": "For the fastest response, let the button interrupt the program. The main loop shrinks: if the button's not pressed, toggle, wait, repeat. When the button is pressed, the hardware pauses the loop and runs a short function, an interrupt service routine, or I-S-R, which turns the L-E-D off at once. But now the button code switches off the L-E-D behind the main loop's back: a hidden link between two modules. Sometimes that's the price of being fast enough."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Edges and levels",
  "vo": "New request: each tap halves the blink delay, and near zero it starts again. Now the program needs each press and its release. On an ideal button, the pin drops when you press, stays low, here for fifty milliseconds, and comes back up. With an active-low button, the falling edge is the press, and the rising edge is the release. Pins can interrupt on an edge, or on a level. On the low level, you get interrupt after interrupt while the button is held. On the rising edge, you get exactly one, when it's let go."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "The ISR raises a flag",
  "vo": "So the interrupt does almost nothing. On a press, which with a rising-edge trigger means on release, it sets one global: button pressed equals true. The main loop does the rest: if the global is set, change the delay, clear the global, and turn the L-E-D off. Then toggle the L-E-D when it's time. Between them sits one shared flag. The interrupt writes it; the loop reads and clears it. The interrupt raises a flag, and the main loop decides what it means."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "volatile",
  "vo": "One catch, and it's a C catch. Look at the loop through the compiler's eyes. Nothing in the loop changes the flag, so an optimizing compiler may read it once, keep a copy in a register, and check that copy forever. The interrupt sets the flag in memory, but the loop never sees it. The fix is the keyword volatile: something else can change this, so every read must go to memory. Every register, and every global shared with an interrupt, gets it. If code works unoptimized and fails optimized, look for a missing volatile."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "Configuring the interrupt",
  "vo": "Making a pin interrupt is a separate job from making it an input, so it gets its own functions. Pins that never interrupt never pay for them. There are three: configure interrupt, with a port, a pin, a trigger type and a trigger state; then enable, and disable. The trigger type is edge or level. An edge is rising or falling; a level is high or low. For our button: edge, rising. When it fires, some systems call a callback you hand over; others call a function with a fixed name, and you fill it in. And interrupts may be per pin, or one per bank. With one per bank, the handler must work out which pin fired, so per-pin interrupts keep modules more loosely coupled."
 },
 {
  "id": "F14",
  "ch": 6,
  "ti": "Three views of one press",
  "vo": "Real buttons aren't that clean. Here are three views of one press. On top, the ideal: one clean step down and back up. In the middle, what a bouncy button gives a digital input: a burst of edges going down, and another coming back up. At the bottom, the analog view. The voltage sags slowly through a band between high and low, and later climbs back through it. In that band, the logic level is uncertain. But a digital input must say one or zero, so in the band each reading is a guess: ones, then guesses, zeros, guesses, and ones again."
 },
 {
  "id": "F15",
  "ch": 6,
  "ti": "Don't interrupt on chatter",
  "vo": "What if you interrupt on the rising edge of a bouncy button? Every bounce has a rising edge, so one press fires the interrupt nine times. That's wasted cycles and phantom presses, and it can even make the processor unstable. So, back to polling, on purpose. The fix is debouncing. Sample the pin at a steady pace, several times faster than you need to respond. Only when enough samples in a row agree, tell the rest of the system. That takes three variables: the raw reading, a counter, and the debounced value. Switches have datasheets, and batches differ, so don't size this by trying two buttons."
 },
 {
  "id": "F16",
  "ch": 6,
  "ti": "Pause: how long is a key down?",
  "vo": "How long should debouncing take? Think about typing. A fast typist does a hundred and twenty words a minute, five characters a word, and each key is down about half the time. How long is a key held down? A hundred and twenty times five: six hundred keys a minute. Divide by sixty: ten a second. One key every hundred milliseconds. Down for half of that: fifty milliseconds. If your button can't see a fifty-millisecond press, it can't keep up with a typist."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "Sizing the debounce",
  "vo": "Now size it. Say the switch rings for at most twelve and a half milliseconds, and we must catch any press of fifty milliseconds. That leaves thirty-seven and a half milliseconds of steady signal. Sample every ten milliseconds: a hundred times a second. A cautious plan is five samples in a row. But five samples span forty milliseconds, and that doesn't fit in thirty-seven and a half, so five can miss the shortest presses. Three samples span twenty, which fits. And the ringing can cover two samples at most, so it can't fake three. In the end, balance the cost of being wrong against the cost of being slow."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "The debounce counter",
  "vo": "Here's the counter, in pseudocode. Each read compares the raw reading with the debounced value. If they're the same, nothing is changing: reset the counter to its start, five here. If they differ, count down. When the counter reaches zero, the new reading has held long enough: copy it into the debounced value, and start again. One more variable: changed. As with the rising-edge interrupt, the change matters more than the state."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Pause: when does it flip?",
  "vo": "Let's run it. The counter starts at five, debounced is one, and nine samples arrive: one, zero, one, then six zeros. At which sample does debounced become zero? Sample eight. Sample two disagrees: four. Sample three agrees again, so the counter goes back to five. Then four, three, two, one, and at sample eight, zero: debounced flips, and changed goes true. That's the fifth zero in a row. The glitch at sample two didn't count, because sample three reset the counter."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "The main loop acts on release",
  "vo": "And the main loop. When it's time, read the button. If it changed and it's no longer pressed, clear changed and reset or halve the delay. And when it's time, toggle the L-E-D. On the press, changed goes true, but the button is pressed, so nothing happens yet. On the release, it has changed and is no longer pressed: clear the flag, and halve the delay. The counter needn't be symmetric: quick on a press, slow on a release. And reading the button, or toggling the L-E-D, could each run from a timer. Now one tap means one tap."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "Which LED?",
  "vo": "Next request: several L-E-Ds on different pins, and the button cycles through them. Blue, then red, then yellow, then back to blue. The main loop could choose every time round: if the count of presses is zero, toggle blue; if one, red; if two, yellow. But that needs three L-E-D modules, which is a lot of copied code, or one toggle that looks up the colour's pin on every single blink, which costs cycles every time."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "Choose once: a state variable",
  "vo": "Better: choose once. When the button is released, change a variable that says which L-E-D is current. The toggle doesn't care which L-E-D it is. The tap writes the variable; the toggle reads it. That's a state variable: a little ram, traded for fewer cycles and a simpler toggle. The catch is that the line that sets it can be far from the line that uses it, and whoever fixes the next bug has to connect the two. Comment it."
 },
 {
  "id": "F23",
  "ch": 8,
  "ti": "Dependency injection",
  "vo": "Dependency injection goes one step further. Until now, the pin was built into the L-E-D code, so changing it meant changing that code, or at least recompiling. Now take the pin out. The L-E-D module gets a socket instead: when it's initialized, it's handed an I-O handler. The handlers live outside it, one per L-E-D. Each knows which pin to drive, and how. The L-E-D module only knows how to call the one it was given. Main picks a handler and plugs it in. Each tap, main swaps in the next one, and a different L-E-D blinks. The choice is made at runtime."
 },
 {
  "id": "F24",
  "ch": 8,
  "ti": "The car and the engine",
  "vo": "Think of a car and its engine. The car needs an engine, but it doesn't choose one. The manufacturer installs one: eight hundred horsepower, or twenty, and the car works with either. And off it goes. The L-E-D code is the car, the I-O pin handler is the engine, and main is the manufacturer, installing the pin at runtime instead of hard-coding it at compile time."
 },
 {
  "id": "F25",
  "ch": 8,
  "ti": "What it costs",
  "vo": "Here's a sketch of that in C. A handler is a pointer to a function. The L-E-D module keeps one, set at initialization, and blinking just calls it. The L-E-D code never learns which pin it drives, and main can hand it a different handler whenever the button says so. In an object-oriented language, you'd pass a new handler object on each press. But that choice lives somewhere: these are variables, costing ram and adding clutter. Flexibility is paid for in ram and indirection, the same trade as the state variable, made on purpose."
 },
 {
  "id": "F26",
  "ch": 9,
  "ti": "Recap",
  "vo": "So, reading a button. An input is a register bit too: a pull-up holds it high, the button pulls it low, and a facade turns the level into pressed. Polling is simple to read; an interrupt is faster, but couples modules. Keep the interrupt to a volatile flag, on the edge you mean. Every button bounces: sample steadily, count samples that agree, then change the debounced value, sized from the ringing and the shortest press. And choose once: a state variable, or an injected pin handler. One last thing: the main loop still counts its own time between blinks. A hardware timer can keep that time for it."
 }
];
