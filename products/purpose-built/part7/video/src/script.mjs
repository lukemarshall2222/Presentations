// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Flip One Bit";
export const SLUG = "flip-one-bit";
export const CHAPTERS = ["Cold open","Binary and hex","Bitwise operators","Test, set, clear, toggle","Making the pin an output","On, off, blink","When the LED won't light","The pin moves","An I/O module","The facade","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "All they need is a blinking light",
  "vo": "Marketing has an idea for a product. It's smart, it's connected, it's going to change everything. But for now, all they need is for a light to blink. Here's the board: a microcontroller, and an L-E-D on one of its pins. And here's the line of C that turns it on: P-one-out or-equals bit two. Behind that one line: which pin, which register, which bit, and what happens when the board changes. Let's flip one bit, and know exactly which one."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Four words to start with",
  "vo": "Four words first. A register is a memory address whose bits configure or control the hardware; the chip's manual lists them all. Registers are memory-mapped: writing to that address writes the register. A hal, a hardware abstraction layer, is code, often from the chip vendor, that hides those addresses behind names. And an adapter translates one interface into another. That's all this video assumes."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Registers are an API",
  "vo": "Registers are the A-P-I to the hardware. The chip's manual describes them, and they're memory-mapped: each lives at an address. Pull one out: eight bits, numbered from the right, bit 0 to bit 7. Often each bit means something on its own: a switch wired to a pin, a clock, a mode. So to read registers you need binary, and to write them quickly, hex."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "The nibble table",
  "vo": "Each hex digit is exactly four bits, called a nibble. Yes, half a byte. Here are all sixteen, in hex, binary and decimal. You don't need to memorize the table; you can rebuild it. Bit 0 flips every row, bit 1 every two rows, and bit 2 every four. One, two, four and eight are a single one walking left: one shifted left by n. Each shift left doubles the number. A few more worth knowing. Hex five and hex A have every other bit set. Six is three shifted left by one. C is eight plus four. F has every bit set. Four bits give sixteen values, but not the number sixteen: that needs a fifth bit. Counting starts at zero, and so do addresses."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Bytes, words and test patterns",
  "vo": "A byte is two nibbles: hex eight shifted left by 4 is hex eight-zero, a hundred and twenty-eight. A sixteen-bit word is two bytes: hex one-two shifted left by 8, plus hex three-four, is hex one-two-three-four. A thirty-two-bit word is eight hex digits, but up to ten in decimal. Hex dead-beef, for instance, is a marker value: write it into memory, and it's easy to spot in a dump. Hex is really just a way to read binary. Two more to know: hex A-A and hex five-five. Their bits alternate, mirror images of each other. On a scope they're easy to spot, and lots of bits change, so they make good test values."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Logical or bitwise?",
  "vo": "C has two kinds of operators that sound alike. The logical ones, and, or and not, treat zero as false and anything else as true. So in a double-ampersand b, each side first collapses to a single true or false. The bitwise operators work on every bit separately. hex F-zero AND hex A-A: line the bits up in columns, and each column answers on its own. The result is hex A-zero. Logical operators ask one question: zero or not? Bitwise operators answer eight at once, one per column."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "The four bitwise operators",
  "vo": "Here are the four bitwise operators, each with a one-word rule. AND: one only where both inputs are one. hex zero-one AND hex zero-three is hex zero-one. OR: one where either is one. hex zero-one OR hex zero-two is hex zero-three. XOR, exclusive or: one where exactly one is one. hex zero-one XOR hex zero-three is hex zero-two. NOT flips every bit: not hex five-five is hex A-A. In C, NOT works on a whole int, so these are the low eight bits. Both, either, exactly one, flip."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "XOR, at the movies",
  "vo": "C has no logical XOR, no double caret, which is one reason XOR is easy to forget. Here's a way to remember it. You and your nemesis might each go to the movies. If neither goes, there's no audience: the movie doesn't play. If you go, it plays. If your nemesis goes, it plays. If you both go, it doesn't: the theatre remembers last time. As a truth table: zero and zero give zero, exactly one input on gives one, both on gives zero. Or as two circles: true in each on its own, false where they overlap, false outside. Exactly one."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Pause: 0xAA ^ 0xF5",
  "vo": "Your turn. Here's hex A A, and hex F five. XOR them together. What do you get, in hex? Column by column, mark where exactly one bit is set: zero-one-zero-one, one-one-one-one. That's hex five-F. Look again. Wherever hex F-five has a one, the bit from hex A-A flipped. Wherever it has a zero, the bit came through untouched. That's how you toggle a bit."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Test and set",
  "vo": "Now four things you can do to one bit while leaving the others alone. Start with a register holding hex A-A. To test bit 3, AND it with a mask that has only bit 3 set: hex zero-eight. Every other column of the mask is zero, so those bits come out zero. Only bit 3 survives. The result is hex zero-eight, not one. That works in an if, which only checks zero against nonzero, but comparing it to one would be a bug. To set a bit, OR it in: register or-equals hex zero-four. Bit 2 turns on. Where the mask is zero, OR keeps what was there, so the other seven bits don't move."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "Clear",
  "vo": "Clearing takes one more step: register and-equals not hex zero-eight. Start with the mask: only bit 3. NOT flips it: every bit is one except bit 3. hex F-seven, in eight bits. AND the register with that. Every bit comes through except bit 3, which becomes zero. The register holds hex A-two. This is the one people get wrong. Flip the mask first, then AND."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Toggle",
  "vo": "Toggling is where XOR earns its place. The long way: test the bit; if it's set, clear it, otherwise set it. A branch and five lines. The short way is one line: register x-or-equals hex zero-eight. Bit 3 was one, so XOR sees two ones and outputs zero. Run it again, and it comes back. The mask's other bits are zero, so nothing else changes. Five lines become one. XOR flips exactly the bits in the mask."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Pause: three lines on 0xAA",
  "vo": "Your turn again. The register starts at hex A A. Set with or-equals hex zero-four, clear with and-equals not hex zero-eight, toggle with x-or-equals hex zero-one. What does it hold at the end? or-equals hex zero-four sets bit 2: hex A-E. and-equals not hex zero-eight clears bit 3: hex A-six. x-or-equals hex zero-one toggles bit 0, which was zero: hex A-seven. Three operations, three bits, and bits 7, 6, 5, 4 and 1 never moved. That's the whole job."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Driving a pin: two steps",
  "vo": "Back to the L-E-D. Most processors have pins that software can read, as inputs, or drive, as outputs. They're called I-O pins, G-P-I-O, D-I-O, or occasionally G-I-O. Same thing. Driving an L-E-D takes two steps. First, make the pin an output. Then drive it high for on, and low for off. An L-E-D can also be wired to light when the pin is low: inverted logic, a classic trap that comes back below. Here, high means on."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Reading the schematic",
  "vo": "To find the pin, read the schematic. Here's the processor as a box with twelve pins. The numbers outside say where each pin sits on the package; the names inside say what it does. The L-E-D hangs off pin 10, then through a one-kilohm resistor to ground. So the pin drives high to light it. The software doesn't care about the number 10. It needs the name: S-C-L-K slash I-O-one-two. That name is shared. S-C-L-K is the S-P-I clock, another peripheral that can use this pin. I-O-one-two means port 1, pin 2. The manual says which is the default; assume plain I-O. Port 1 also has pins zero and one, so counting starts at zero. Pin 2 means bit 2: one shifted left by two, hex zero-four."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Finding the direction register",
  "vo": "Next, find the register that makes the pin an output. Look in the manual under I-O configuration or I-O ports, or search for the word direction. You could write straight to the address: cast it to a pointer and OR in bit 2. Please don't. Use the vendor's header, or write one, so registers read like variables. On a sixteen-bit M-S-P four-thirty: P-one-dir or-equals bit two. On an eight-bit A-T-tiny: D-D-R-B or-equals hex four. A different name, the same bit. A thirty-two-bit S-T-M thirty-two is different: it packs four configuration bits per pin, so pin 2's setting is a field, bits 8 to 11, not one bit. Different names, different widths, one idea: a register says which way the pin points."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Read, modify, write",
  "vo": "That or-equals looks like one operation, but it's three. Read the register into the processor. Modify the copy: OR in bit 2. Now suppose an interrupt handler runs right here, and sets bit 5 of the same register. Our write lands with the old copy, and bit 5 is wiped out. So a read-modify-write must be atomic: nothing may happen between the read and the write."
 },
 {
  "id": "F18",
  "ch": 5,
  "ti": "Turning it on",
  "vo": "Turning the L-E-D on is the same pattern, on the output register. On the S-T-M thirty-two: G-P-I-O-A arrow O-D-R or-equals (1 shifted left by 2). On the M-S-P four-thirty: P-one-out or-equals bit two. On the A-T-tiny: port B or-equals hex four. So each chip has two registers for this pin, one for direction and one for output, and both times it's bit 2."
 },
 {
  "id": "F19",
  "ch": 5,
  "ti": "Where GPIOA comes from",
  "vo": "Where does a name like G-P-I-O-A come from? The vendor's header. A few defines build the address. Add them up, and G-P-I-O-A's registers start at hex four-zero-zero-one, zero-eight-zero-zero. G-P-I-O-A is that address, cast to a pointer to a struct. The struct lays out the port's registers in order, four bytes each: C-R-L, C-R-H, I-D-R, O-D-R, and three more. Grouping them lets you treat one port like another. So arrow O-D-R is twelve bytes in: hex four-zero-zero-one, zero-eight-zero-C. A name is just an address with a struct laid over it, and the header does the arithmetic. A hardcoded address is the same thing, minus the names."
 },
 {
  "id": "F20",
  "ch": 5,
  "ti": "Off, and blink",
  "vo": "Off is a clear with the same mask: and-equals NOT bit 2. Bit 2 empties, and the L-E-D goes dark. Now blink. Set the direction once, then loop forever: on, wait, off, wait the same. On a scope, the pin is a square wave: high for one wait, low for the next. Make the wait too short, and the wave squeezes faster than your eye can follow. The L-E-D doesn't blink; it just looks dim. The delay needs at least tens of thousands of cycles. For example, at 1 megahertz, fifty thousand cycles is 50 milliseconds, a quick flicker. A calm half-second on, half-second off takes five hundred thousand."
 },
 {
  "id": "F21",
  "ch": 6,
  "ti": "When the LED won't light",
  "vo": "The L-E-D won't light. With a jay-tag debugger you'd step through and look. Without one, work by elimination, cheapest question first. One: check your math. Typos in hex and shifts are among the hardest bugs to see: a shift by three when you meant two lights the wrong bit. Check it's the right pin on the schematic, and that the board has power. You'd be surprised. Two: is the pin shared? If an alternate function, like the S-P-I clock, is switched on in a configuration register, the pin isn't plain I-O. Three: does the pin need more setup? A power control, or a feature that's on by default: don't make it an interrupt by accident. Low-power parts may keep subsystems off, and clocks may need configuring. Compare with the vendor's examples."
 },
 {
  "id": "F22",
  "ch": 6,
  "ti": "Still dark: code, wiring, parts",
  "vo": "Four: is your code even running? Bump a version number on a debug serial port, and check the build targets the right processor. Then strip it down: drop unneeded peripheral setup, and turn off interrupts, asserts and the watchdog. Five: inverted logic. That gets its own picture in a moment. Six: the hardware. Is the L-E-D on the pin you think? Try several boards, in case of assembly defects. L-E-Ds go in backwards easily. The pin may not supply enough current; check the datasheet. Look for broken parts, or shorted pins. Still dark? Ask for help, or get out the multimeter or the scope."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Inverted logic",
  "vo": "Here's inverted logic. On the left, the pin drives the L-E-D's anode, through a resistor to ground. The pin sources current. Write a one, current flows out of the pin, and the L-E-D lights. On the right, the anode goes to the supply, and the cathode comes back into the pin. Now the pin sinks current, and many pins can sink more than they source, so this wiring is common. Writing a zero turns it on. So the same line, P-one-out or-equals bit two, lights the left L-E-D and turns the right one off. You turned it on by turning it off. Check the schematic before you check your sanity."
 },
 {
  "id": "F24",
  "ch": 7,
  "ti": "The LED moved",
  "vo": "Good news: marketing liked the prototype, with its L-E-D on pin 10. Now the design moves to a real printed circuit board. And on the way, the L-E-D moved, to pin 11, I-O-one-three. Both boards must keep working. With one L-E-D that's trivial, but in a larger system pins get scrambled to make room for features, and code that names pins everywhere must change everywhere."
 },
 {
  "id": "F25",
  "ch": 7,
  "ti": "Pause: what changes?",
  "vo": "Here's the fix: a board-specific header with three names, for the direction register, the output register, and the L-E-D's bit. On the old board, the bit is one shifted left by two. The application code uses only the names. Now the L-E-D is on I-O-one-three. What's the new L-E-D bit, in hex? And how many of the blue lines change? In the header, the two becomes a three: hex zero-eight. And the blue lines? None of them change. One number, in one file."
 },
 {
  "id": "F26",
  "ch": 7,
  "ti": "Two boards, one build switch",
  "vo": "With many pins, three defines each gets unwieldy. So each board header gives just a port and a pin, and code works out the register and the bit. Version 1 says port 1, pin 2; version 2, port 1, pin 3. Same names, different numbers. A third header, I-O-mapping dot h, picks one, and main includes only that. The build says which board, for example with a compiler flag: compiling for V-two equals one. The chain follows the pound-el-if to version 2. Forget to choose, and the pound-error line stops the build. Main never knows which board it's on. A tip: teams often keep the I-O map in a spreadsheet. Export it as C-S-V, and a script can generate the header, so it always matches the schematic."
 },
 {
  "id": "F27",
  "ch": 8,
  "ti": "Each module brings its own setup",
  "vo": "Instead of writing registers everywhere, handle pins through an I-O module. It makes a pin an output, plain I-O rather than a peripheral, and sets it high or low. Who calls the setup? Let each subsystem initialize its own pins: the L-E-D module sets up the L-E-D pin, the button module the button. One big init function for every pin is tempting, and saves a little space. But pull a module out to reuse it, and its setup stays behind. Per-module setup comes along. The one exception is the I-O map: all the pins stay together in one header, on purpose, so the hardware interface is easy to see."
 },
 {
  "id": "F28",
  "ch": 8,
  "ti": "Two shapes for the interface",
  "vo": "There are two common shapes for that interface. One function: I-O-write, with a port, a pin and a level. Less code space. But three parameters per call means more stack, which is ram, and the caller keeps the pin's state in a variable: more ram. Or several functions: I-O-set and I-O-clear, with I-O-toggle wrapped around them. More code space, but fewer parameters and maybe no state: less ram. And a toggle costs no more cycles than a set. So the choice is flash versus ram. Neither is wrong; they spend different memory. Prototyping is too early to optimize, but never too early to pick an interface that lets you optimize later."
 },
 {
  "id": "F29",
  "ch": 8,
  "ti": "The main loop, and the architecture",
  "vo": "Here's the main loop with the I-O module. Set the L-E-D pin's direction once, then spin forever: toggle the pin, wait delay time milliseconds, repeat. Look for a register name in main. There isn't one. Main no longer depends on the processor. On a scope, the pin flips every delay time. Now the architecture. Before, main sat right on the processor's hal. Now main talks to an I-O pin handler, which sits on the hal, and the I-O mapping, with its version 1 and 2 headers, feeds in the port and pin. More boxes, but each has a clearer job."
 },
 {
  "id": "F30",
  "ch": 9,
  "ti": "Translate, or simplify?",
  "vo": "The I-O interface will grow with the features. To keep it easy to use, there's a standard pattern: the facade, a simplified interface to a piece of code, like a wrapper around a complicated library. Here, the library is the processor. How does it differ from an adapter? A scientist says, through an interpreter, to an alien: x equals y plus two, where y is one. An adapter translates: the same statement, in the alien's language. A facade simplifies: x equals three. The alien is happy. An adapter changes the language. A facade changes how much you have to know."
 },
 {
  "id": "F31",
  "ch": 9,
  "ti": "The LED facade",
  "vo": "Apply it to the L-E-D. Here's the main loop with the I-O module. The direction call becomes L-E-D-init. The toggle becomes L-E-D-blink. Each call flips the L-E-D once; the delay stays in main. The port and the pin are gone from main. Underneath sits a thin facade with those two functions. Behind it, out of sight, are the pin handler, the I-O map and the hal. They can change; main doesn't. Main doesn't know there are pins. It knows there's an L-E-D. And when requirements change, a facade makes the code easier to extend."
 },
 {
  "id": "F32",
  "ch": 9,
  "ti": "Increasing abstraction",
  "vo": "Here are the architectures side by side: main directly on the hal, then with the I-O pin handler and the I-O map. The facade adds one more box: an L-E-D module between main and the pin handler. And the I-O map now feeds the L-E-D module, not main. Left to right, each layer hides a little more of the hardware. Here's the payoff. Swap the chip at the bottom. Below the hal, things change. Above it, main and the L-E-D module don't move."
 },
 {
  "id": "F33",
  "ch": 10,
  "ti": "Recap",
  "vo": "So: flip one bit, and know exactly which one. Hex is binary in nibbles, and one shifted left by n is bit n, counting from zero. Test with AND, set with or-equals, clear with and-equals NOT, toggle with x-or-equals, and keep each read-modify-write in one uninterrupted piece. A pin has a name, a direction and an output register. Find all three, and check the schematic before you blame the code. Hide the hardware in layers: a board header, an I-O module, and a facade, so main only knows there's an L-E-D. And marketing has a new idea: a button. Reading a pin turns out to be harder than driving one. Know the hardware well enough to hide it."
 }
];
