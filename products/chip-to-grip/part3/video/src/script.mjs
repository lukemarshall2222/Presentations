// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "A Computer on a Chip";
export const SLUG = "a-computer-on-a-chip";
export const CHAPTERS = ["Cold open","What a microcontroller is","Four ways to sort them","From text to a blinking light","Two bits drive a motor","The usual chips","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Into the controller",
  "vo": "Every robot runs the same loop: sensors read the world, a controller decides, and actuators move. Look inside that middle box. {s1} You'll find a small circuit board, and at its heart, a single chip. {s2} Inside that chip is a whole computer: a processor, memory for the program and the data, timers, and connections to the outside world. It's called a microcontroller, and it's the robot's brain."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "This video opens that chip. {s1} First, what a microcontroller is, and the few ways they differ from each other. {s2} Then, how text you type on a computer ends up inside one, and makes a light blink. {s3} And finally, how two bits in the chip's memory make a motor turn."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "A whole computer on one chip",
  "vo": "Here are the parts. {s1} The CPU runs the program's instructions, one after another. The program itself lives in flash memory, which keeps it with the power off. The working data lives in RAM, which forgets when the power goes. {s2} Timers count the ticks of the clock, for delays and for switching things at exact moments. An analog-to-digital converter turns a sensor's voltage into a number the CPU can use. {s3} Input and output pins are the chip's wires to the world, each one either on or off. And a serial port sends bytes to other chips, one bit at a time. {s4} All of it on one chip, so it's cheap, small, and sips very little power."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Microprocessor or microcontroller",
  "vo": "That's the difference between a microcontroller and a microprocessor. {s1} A microprocessor is just the CPU. Memory, input and output, and timers are separate chips around it on the board. That's flexible and powerful, and it's how a laptop is built. {s2} A microcontroller puts all of them on one chip. It's far less powerful, but it's cheap, small and frugal, and for one fixed job, that's exactly right. {s3} So a laptop runs on a microprocessor, and a washing machine, or a small robot, runs on a microcontroller."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Three buses",
  "vo": "Inside the chip, the CPU talks to memory over three sets of wires, called buses. Memory is a long row of numbered boxes. Say the CPU needs the number in box two-A. {s1} It puts that box number, the address, on the address bus. {s2} On the control bus, it signals what it wants to do: read. {s3} And the value in the box, three-F, comes back along the data bus. {s4} Where, what to do, and the value itself. Every instruction the chip runs is made of moves like this."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Word size: how many lamps",
  "vo": "The first way to sort microcontrollers is by how many bits they handle at once. Think of eight lamps, each on or off. Each lamp is worth double the one to its right, so this pattern, the 4 lamp and the 1 lamp, means 5. {s1} Turn them all on and you get 255. Counting zero, that's 256 different patterns from eight bits. {s2} Sixteen bits give 65,536 patterns. {s3} Thirty-two give about 4.3 billion. A wider chip handles bigger and more precise numbers in a single step. {s4} The classic eighty fifty-one is an 8-bit chip, the sixty-eight H-C twelve is a 16-bit one, and the ARM Cortex-M family, inside most modern robot controllers, is 32-bit."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "One road or two",
  "vo": "The second way to sort them is how memory is wired to the CPU. {s1} In the von Neumann design, instructions and data share one memory and one road. Fetch an instruction, then fetch its data. They take turns. {s2} The Harvard design gives instructions and data separate memories, each with its own road. The next instruction can arrive while the data for this one is still on the move. {s3} That's faster, and it's how most microcontrollers are built. A third way to sort them is simpler: whether the program memory is on the chip itself, as it is in almost all of them today, or on a separate chip."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Many small steps or fewer big ones",
  "vo": "The fourth way is the instruction set, the chip's own vocabulary. Take one job: multiply two numbers stored in memory, and store the answer. {s1} A CISC chip, a complex instruction set computer, has one rich instruction that does all of it: fetch both numbers, multiply, store. It takes several ticks of the clock. {s2} A RISC chip, a reduced instruction set computer, only has simple instructions. Load one number, load the other, multiply, store: four instructions, each taking about one tick. Only loads and stores ever touch memory. {s3} So CISC needs fewer instructions per program, and RISC needs fewer clock ticks per instruction. Most modern microcontrollers are RISC."
 },
 {
  "id": "F09",
  "ch": 3,
  "ti": "From text to a running chip",
  "vo": "So how does a program get into the chip? {s1} You write it on an ordinary computer, usually in C, in an integrated development environment, or I-D-E, made for that family of chips. The compiler translates it into the chip's own machine code, {s2} and saves it as a hex file: the machine code written out as text. {s3} A programmer, a small cable and circuit, writes that file into the chip's flash memory. {s4} Give the chip power and a clock, usually a little quartz crystal, and it starts running the program. {s5} Switch it off and on again, and the program is still there, because flash keeps what's written into it."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "C on a diet",
  "vo": "The language is usually embedded C: ordinary C, on a diet. Three things change. {s1} Memory is tiny. A small chip might have two kilobytes of RAM, millions of times less than a laptop. So programs don't grow and shrink their memory as they run; everything is sized up front. {s2} You talk to the hardware directly. Each pin is a single bit in a special memory location called a register. Write a one to it, and a wire on the chip goes high. {s3} And the code is tied to its chip. Register names and libraries change from one family to the next, so the program won't simply run elsewhere. {s4} Even the sizes of numbers differ. On a small 8-bit chip, an int is often just 16 bits, and some compilers add a type that's a single bit."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "The shape of a program",
  "vo": "Here's a complete program for a classic eighty fifty-one chip. It blinks an LED. {s1} At the top, a comment saying what it does, and an include line that pulls in the names of this chip's registers. {s2} Then the global names. This line says: call bit 0 of port 1 'led'. That bit is wired to pin P1.0. {s3} Then main, the program itself. Its heart is while one, a loop that never ends, because an embedded program never finishes. It switches the LED, waits, switches it back, waits, forever. {s4} And at the bottom, a subprogram called delay, which waits by counting."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "The blink, bit by bit",
  "vo": "Watch the bit. Port 1 is a register of eight bits, and each bit is a real pin on the chip. Here the LED is wired from the supply into pin P1.0, so it lights when the pin goes low. {s1} led equals zero: bit 0 is cleared, the pin drops to zero volts, current flows, and the LED lights. {s2} led equals one: the pin goes high, and the LED goes dark. Writing a bit is switching a wire. {s3} And the delay? The chip just counts. With an eleven point oh five nine two megahertz crystal, counting to twelve seventy-five takes about one millisecond, so delay of 100 is about a tenth of a second. The chip waits by being busy."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "The same blink, friendlier",
  "vo": "On a hobby board like the Arduino Uno, which runs an ATmega three-twenty-eight P microcontroller, the same blink looks friendlier. {s1} setup runs once, at power-on, and makes pin 13 an output. {s2} loop runs forever. Write the pin high, five volts, and the LED, wired through a resistor to ground, lights. Wait a thousand milliseconds. {s3} Write it low, and wait again. {s4} It's the same idea with friendlier names. Underneath, digitalWrite still sets one bit in one register."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Two bits turn a motor",
  "vo": "Now make something move. A chip's pins can't power a motor directly; they're far too weak. So two pins, R-B-zero and R-B-one, feed a driver chip with an H-bridge inside: four switches with the motor across the middle. {s1} Write 1 into the register. R-B-zero goes high, the driver closes the top-left and bottom-right switches, current flows through the motor from left to right, and it turns clockwise for two seconds. {s2} Write 0, both pins low, and it stops. {s3} Write 2, and now R-B-one is high. The other two switches close, the current reverses, and the motor turns anticlockwise. {s4} That's a robot's very first motion: two bits in a register."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "The usual chips",
  "vo": "Four families of chips come up again and again. {s1} The eighty fifty-one, introduced by Intel in 1980: an 8-bit CISC chip that's still taught everywhere, and still made by many companies. {s2} PIC, pronounced \"pick\", a line that began at General Instrument in the 1970s and is now made by Microchip. RISC, Harvard, with lines from 8 to 32 bits, and built-in extras like PWM, analog inputs and serial ports. {s3} AVR, also RISC and Harvard, best known as the ATmega chip inside the classic Arduino Uno. {s4} And the 32-bit ARM Cortex-M family, in boards like the S-T-M thirty-two, which runs most robot controllers built today."
 },
 {
  "id": "F16",
  "ch": 6,
  "ti": "Recap",
  "vo": "So, in short. {s1} A microcontroller is a whole computer on one chip: processor, memory, timers and pins. {s2} They differ in how many bits they handle at once, how their memory is wired, and what their instructions are like. {s3} You write the program in C, compile it to machine code, and write it into flash, where it stays. {s4} And every pin is a bit in a register: {s5} programming a microcontroller means writing the bits that are its pins."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "Title card",
  "vo": "Text in, {s1} light out."
 }
];
