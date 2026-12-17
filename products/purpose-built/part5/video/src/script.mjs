// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Boxes, Beeps and Probes";
export const SLUG = "boxes-beeps-and-probes";
export const CHAPTERS = ["Cold open","The paper and the board","Find the big boxes","The small symbols","Practice: an Arduino","Keep your board safe","Your own toolbox","The multimeter","Scopes and analyzers","Setting up a scope","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "An eye chart with hieroglyphics",
  "vo": "If you come from software, this is what a schematic looks like. Boxes, lines and little symbols, packed edge to edge: an eye chart with hieroglyphics. And if you start on the first sheet, you'll often land in the power circuitry, the part a software person cares about least."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "What does this schematic do?",
  "vo": "Sooner or later, someone hands you one and asks: what does this schematic do? By the end of this video you'll have a way to answer: where to look first, and which few symbols to read. Then we'll keep the board safe, and open a toolbox: a meter that beeps, and a scope with probes. Boxes, beeps and probes."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The paper, and the board",
  "vo": "First, a refresher on the paperwork. The processor's user manual is the software view. The datasheet is mostly the electrical view. App notes show how to do one specific job, often with code. And the errata list the chip's known bugs. For the board, a hardware block diagram draws the main parts as boxes, joined by lines. The schematic is the next piece of paper. The block diagram gives you the big picture; the schematic gives you every wire. Today, the schematic."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "Comments first, then the biggest box",
  "vo": "Here's one page of a real schematic, redrawn. Where do you start? In the corners. Some schematics carry blocks of text there, titled something like Processor I-O's. They're comments, like a block comment in code, so read them. If your schematic has them, take whoever drew it out to lunch. Next, find the boxes with the most wires. A box grows with its number of connections, so the busiest parts are the biggest. The biggest is usually your processor, the center of the software world. Find it, and you'll find the peripherals you care about. Above it is the component ID, U-one, often printed on the board too. Inside is the part number, which may be longer than the one in your manual. The extra letters say how the chip is packaged and attached to the board."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Buses, then connectors",
  "vo": "Now the processor's long rows of pins. Most run off in two bundles: the address bus, A zero, A one and on, and the data bus, D zero to D fifteen. Memory used to sit on these same lines, so a memory chip had almost as many connections, and was almost as big. Many processors now carry their memory inside. Here, the buses just leave the page. Next, the connectors, labelled J instead of U. J-one is the debug connector. J-three and J-four are in the corner marked Power In: at least power and ground. And J-five, beside a small chip, carries wires named R-X-D and T-X-D: a serial port. Connectors are how the outside world sees the board, and their wire names, the net labels, are hints."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "From the schematic to a block diagram",
  "vo": "Now put what you found into a picture. The processor in the middle. Power coming in, a debug connector, a serial port, and buses running off the page. That's a hardware block diagram, built from the schematic. If nobody gave you one, now you have one. Then go back to the unnamed boxes and read their names. Something called sensor or A-D-C tells you what it's for."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "Only a dot joins two wires",
  "vo": "Now the lines. When two wires simply cross, they are not connected. A dot makes a connection: here a wire meets another in a T, and the dot says they join. You'll seldom see a dot where four wires meet. Printed small, it's too easy to lose. So the rule is short: only a dot joins two wires."
 },
 {
  "id": "F08",
  "ch": 3,
  "ti": "The small symbols",
  "vo": "Then the small symbols: everything that isn't a box. Capacitors, resistors, inductors, an inverter, an op-amp, diodes, L-E-Ds, switches and buttons. Power, ground, connected wires, pull-ups, pull-downs and test points. And the logic gates. You don't need most of these yet. Know them well enough to ask what a particular resistor is for. But three matter to software right away: L-E-Ds, buttons, and pull-ups, with their twin, pull-downs."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "The schematic tells you which pin",
  "vo": "L-E-Ds, switches and buttons are often wired straight to the processor. Here's an L-E-D on one pin. And a button on another. The schematic tells you which processor line each one is on: the pin your code writes to light the L-E-D, and the pin it reads for the button. When code and board disagree about a pin, the schematic settles it."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Pull-up, pull-down, floating",
  "vo": "Pull-ups are resistors from a processor pin to power. With nothing driving the pin, they pull it high. They're weak on purpose, a high resistance, so when the processor drives the pin low, the processor wins. Let go, and it's back to high. A pull-up gives a line a default, and many processors have them built in. A pull-down goes to ground instead, and its default is low. With neither, the line is floating, also called hi-Z, high impedance, or tri-stated. Read it, and you might get either value. And the schematic had one: R-one, a hundred-K resistor from a processor pin to ground. A pull-down, found in the wild."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Pause: what does the button pin read?",
  "vo": "Try one. A pin called button, a pull-up to power, and a button from the pin to ground. What does the pin read with the button up? And pressed? Up: nothing drives the line, so the pull-up holds it high. Pressed: the button ties the pin to ground, and the weak pull-up loses. Low. So a press reads as a zero, and the schematic is where your code learns that."
 },
 {
  "id": "F12",
  "ch": 4,
  "ti": "An Arduino, as three boxes",
  "vo": "Time to practise on a real board: an Arduino, for many people the first hardware they ever program. Its design is open, so its schematic is public. Its block diagram has three boxes. Bottom right, the microcontroller you program, with its I-O pins in a box of their own, because those pins are what the board is for. Bottom left, U-S-B to serial. It translates between your computer and the microcontroller, for loading new code and for printouts. It's drawn big because it takes that much room on the schematic. And across the top, power. You can plug in U-S-B, a DC wall adapter, or both at once, so the power section is more complicated than usual."
 },
 {
  "id": "F13",
  "ch": 4,
  "ti": "Coloured pencils",
  "vo": "Here's the schematic, simplified, with the passive parts faded out. Print it, and get out some coloured pencils. Bottom right, the microcontroller, and at the far right the header pins it feeds: the blue box. To the left, a second chip and the U-S-B connector, X-two: U-S-B to serial. Now find the connector marked power. Everything above it is power. Lift the outlines off the page, and they're the block diagram."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Pause: which chip runs your code?",
  "vo": "Two big chips: an ATmega three-two-eight-P beside the header pins, and an ATmega sixteen-U-two beside the U-S-B connector. Which one runs your program, and what's the other one for? The three-two-eight-P runs your code. Its pins go straight out to the headers. The sixteen-U-two talks U-S-B to the connector on one side. On the other, two serial wires run through small resistors to the three-two-eight-P's receive and transmit pins. U-S-B in, serial out: a whole second microcontroller, doing the job of a cable."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "What else is on the board",
  "vo": "What else is here? L-E-Ds: the triangle with two arrows. Their names carry their colours: L, T-X and R-X are yellow, ON is green. Above the chips, I-C-S-P and I-C-S-P-one: connectors for programming the chips in manufacturing. And in the power section, an op-amp and a transistor: the circuit that lets U-S-B and a wall adapter share. Knowing what it's for is enough."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "The datasheet, briefly",
  "vo": "The microcontroller's datasheet is long, but it has a shape. Two dense pages of summary. Pin descriptions. Similar processors. The A-V-R core, which the compiler mostly hides. The memories: flash, ram and E-E-prom. Then one chapter per peripheral. The vendor also publishes reference manuals, errata, and app notes, like one on A-D-C basics. They want to sell chips. Use it."
 },
 {
  "id": "F17",
  "ch": 5,
  "ti": "The board is the only one you have",
  "vo": "Now the board is on your desk, and the first danger is you. Take off a fleece on a dry day, and you're carrying a charge. One touch, and a static zap can damage the board. Ask your hardware engineer for what keeps a board safe. Standoffs lift it off the desk. The bag it came in is probably antistatic: carry it in that. An antistatic mat is cheap, and claims part of your desk for hardware. Even without the wrist strap, it beats a falling book. And spilled coffee runs under the board, not into it."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Wires, connectors, an off switch",
  "vo": "Small habits save hours. Ask for rework wires to be glued down as well as soldered: broken ones eat days. If a connector isn't keyed, photograph the right way round. Power the hardware from a strip you can switch off, not the one your computer is on: one switch stops everything. Know where the fire extinguisher is. Though usually it isn't flames. It's a little puff of smoke, and a board that no longer works."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Ask for a spare, or two",
  "vo": "Ask for a spare board, or two. Early boards often have manufacturing faults, and solder joints are hard to test. So if a test fails on board one, try board two. If it passes, which board is wrong? A third breaks the tie: if it fails too, board two is the odd one out. Also, tests should pass on more than one board, and once things work, yours is the board taken away for demos. And, unspoken: you might damage the first one."
 },
 {
  "id": "F20",
  "ch": 6,
  "ti": "Your own toolbox",
  "vo": "Get a toolbox of your own. It gives you some independence, and makes small changes safer. Needle-nose pliers, two pairs of tweezers, a box cutter, and a digital multimeter. Electrical tape, a wire stripper, permanent markers, and screwdrivers. A flashlight, a magnifying glass, safety glasses, and cable ties. Not counting the jumper wires, adapters and half-dead batteries that collect at the bottom. Then you can move a jumper yourself, and pliers are kinder to a board than fingers."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "Voltage: is it even powered?",
  "vo": "If you get one tool, get a digital multimeter. A cheap one costs about a good lunch. You need three positions on its dial. The first is volts. Black probe on ground, red on the processor's power pin: 3.3 volts. It's powered. Move to another chip: zero. That's where to start looking. Most of the time, that's the question: is it even powered? Zero to 20 volts in tenths, and zero to 2 volts in hundredths, covers it."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "Continuity: is it connected?",
  "vo": "The second position is resistance, with the beep. You'll use it to ask: are these two points connected? Turn the board off first. The meter pushes a small current through the probes: safe on an unpowered board, risky on a powered one. Touch the probes together: a beep, so the beeper works. One end of a cable, then the matching pin at the other end. Beep: connected. A cracked trace: silence. And don't slide a probe along a row of pins hunting for the beep. That touches three points, and can bend a pin. Two points only, gently."
 },
 {
  "id": "F23",
  "ch": 7,
  "ti": "Current: how much does it draw?",
  "vo": "The third position is current, in milliamps. In the supply line, it shows how much the whole system draws. Meters that read nanoamps cost far more, and very low-power work needs more than a meter anyway. Milliamps is enough. Three positions, three questions: is it powered, is it connected, how much does it draw?"
 },
 {
  "id": "F24",
  "ch": 8,
  "ti": "Three ways to see a signal",
  "vo": "To see a signal change over time, you need a scope, and there are three kinds. An oscilloscope shows analog signals, usually two or four. A clean digital line is boring on it. But when a line is stuck between high and low, a scope shows you. A logic analyzer shows only digital signals, but many: 16, 32 or 64, often set up from a computer. A mixed-signal oscilloscope does both: a couple of analog channels and 8 or 16 digital ones, side by side."
 },
 {
  "id": "F25",
  "ch": 8,
  "ti": "A protocol analyzer reads the bytes",
  "vo": "Many logic analyzers include a protocol analyzer. Here's a clock, a data line and a select line, from a bus like S-P-I. The analyzer reads the wiggles back into bytes: hex four-eight, hex six-nine, hex two-one. So you can check the wire carries what your code meant. These tools are expensive and often shared. Cheap ones that plug into a computer can be limited in ways that aren't obvious, but the debugging time they save makes them worth it."
 },
 {
  "id": "F26",
  "ch": 9,
  "ti": "Ground first, then the probes",
  "vo": "Setting up a scope starts before you touch it. First, decide which signals will help. Then clip the ground lead to ground. If the board has several grounds, AC, DC, analog, and you're not sure which, ask: the wrong one can damage the scope. Then the probes. A processor pin may be too tiny for a hook. That's what test points are for: loops added for the software team. Or have wires soldered on, and clip to those."
 },
 {
  "id": "F27",
  "ch": 9,
  "ti": "Reading the screen",
  "vo": "Now the screen: time left to right, voltage up and down. Ten divisions across, each 100 milliseconds here, so the screen spans one second. Each channel has its own volts per division: both at 2 volts. Channel one is a digital line, pulses about a division tall. Channel two is a slow analog curve. A position knob sets each channel's zero. Offset them so you can see each one, and switch off the ones you don't need. Together, they decide how much signal fits in one square."
 },
 {
  "id": "F28",
  "ch": 9,
  "ti": "Start wide, then zoom",
  "vo": "The time-base knob sets the time per division. Turn it right, and each square holds less: 50 milliseconds, 1 millisecond, 1 microsecond. Zoom far enough into one edge, and digital shows its true colours: a slow, curved rise, with ringing. So start with the largest time base that still shows what you want, then zoom in. The volts knob works the same way. Not sure where to start? Try 100 milliseconds and 2 volts per division."
 },
 {
  "id": "F29",
  "ch": 9,
  "ti": "Where, when, freeze, trigger",
  "vo": "A few more controls. Time zero is the line in the middle. Slide it left to see more of what comes after an event, right to see what came before. Run updates the screen. Stop freezes it, so you can think. Single waits for one trigger, then stops. Careful with Auto. Auto-trigger is useful. Auto-set reconfigures the scope, often to something random. Check which it is. Then trigger on the channel that changes when the interesting thing starts, on a rising or falling edge. A long wait between triggers shows the first change, a short one the last. The picture holds still."
 },
 {
  "id": "F30",
  "ch": 9,
  "ti": "Pause: why is it 0.33 V?",
  "vo": "One last puzzle. The schematic says this line is 3.3 volts. The scope is at 2 volts per division, but it reads about 0.33 volts. What's wrong? It's off by exactly ten. Probes can make a signal look ten times bigger or smaller. Find the ten-X setting, on the probe or in the menu, and flip it. Now it's 3.3 volts, about one and two-thirds divisions. And leave AC mode off unless you know why: it shows only the changes, not the level. If it still won't behave, ask someone who uses a scope every day. Everyone finds it fiddly at first."
 },
 {
  "id": "F31",
  "ch": 10,
  "ti": "What does this schematic do?",
  "vo": "Back to the page that looked like an eye chart. The biggest box is the processor. The J connectors: debug, power in, a serial port. And a pull-down on one pin. So what does it do? It's a processor with its buses off the page, a debug port, a serial port, three L-E-Ds and its own power input. That's the answer. Read a schematic from the biggest box out. Most small symbols can wait, but not L-E-Ds, buttons and pulls: they tell your code which pin, and what it reads by default. Look after the board. And three questions, three tools: is it powered, is it connected, what is it doing? You don't have to fix the hardware yourself. But when you can measure it, you can tell whether the bug is in your code, or on the board."
 }
];
