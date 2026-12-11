# A Computer on a Chip
### What a microcontroller is, the four ways they differ, how typed C ends up in flash and blinks a light, and how two bits in a register turn a motor
*An explainer for the microcontroller pages of N. M. Kakoty, R. Goswami and R. Vinjamuri, Introduction to Embedded Systems and Robotics: A Practical Guide (Springer, 2024), book pp. 35–50 (PDF pp. 41–56; `material/emb-sys-robots.pdf`). Numbers, dates and code are the old outline's checked values, never the source's slips (Appendix A).*

A rendered video (Remotion, 1920×1080) of 17 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 17 files `F01.mp3` … `F17.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "video 3 of 6", no *From Chip to Grip*, no "as we saw". The screen never says "the book", "the chapter", "the authors", a chapter number, a section, a figure or a table; page tags like *[pp. 38–39]* are production notes only. The recorded voice refers only to "this video" (F02), never outside it (Appendix D).
- **No people.** The recorded voice names none; it names companies and products only (Intel, General Instrument, Microchip, Arduino Uno, STM32), which are spoken and written as plain text, never drawn as logos. Anything drawn is a chip, a circuit, a city plan, a vehicle or a diagram, never a figure.
- **Forward references are dropped** on screen. The voice says nothing outside the video.
- **Numbers and worked examples are the old outline's checked values:** 256 patterns from eight bits (not 255), the 8051 from 1980, PIC from General Instrument in the 1970s, ARM Cortex-M as the 32-bit example, the program written into flash (not RAM), the corrected 8051 listing, and a driver chip between the PIC's pins and the motor (Appendix A). Anything drawn that is not from the source is labelled: the city pictures (*illustration*), sample values such as the ADC reading, the 16 GB laptop and the HEX records (*for example*, *sketch*), and the motor listing in plain C (*sketch*).
- **The voiceover is fixed.** Same 17 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (14.08 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "flash" (7.84 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds). This video has no pause beats.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: which part of the chip does what, which wires carry where, what and the value, how many patterns a row of bits holds, where instructions and data take turns, how a C file reaches flash, which bit is which pin, which switches of the H close. None is decoration.
  - No device is used twice. The exceptions are the three recurring elements below and the callbacks named as callbacks (S6-1 recalls S1-1's districts and gates, S2-1's lamps, S2-2's barriers, S2-3's junction and S3-1's flash rows; S6-2 recalls S0-1's city at dusk).
  - The metaphor world of this video is **a city seen from above**: the chip is a walled city, its parts are districts (the CPU downtown, flash a records archive, RAM a market square, the timers a clock tower, the ADC a weighbridge at a gate), its pins are the gates in the wall, its buses are roads, memory is a street of numbered houses, the clock is a traffic signal. Plain diagram motion (code highlighting, lamps, circuits, a motor turning) needs no metaphor. Nothing is borrowed from the other parts' worlds (a household, the human body, surveying, a helmsman, a competition pit) or from the earlier embedded explainers.
  - Nothing repeats the signature devices of earlier videos: no conveyor (the old deck's pipeline is redrawn), no x-ray, exploded view, split screen, camera pull-out, dolly or Droste zoom, odometer or lap tally, no staircase, lidded boxes, claim tickets, split-flap board or *VERIFIED* stamp; no queue of cars at a bridge.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `zigzag` (S1-1): the power going out of the RAM district, its values shaken into noise while the flash archive beside it stays sharp: RAM forgets, flash keeps;
    - `lines` (S1-2): the dozens of parallel wires a microprocessor needs between itself and its separate memory, I/O and timer chips, painted as lane lines on the highways between districts, and gone when everything moves inside one wall;
    - `magnify` (S1-3): a lens gliding along the long street of numbered houses to find box 2A, the one the CPU wants;
    - `scanlines` (S3-1): the programmer writing the HEX file into flash row by row, a write line sweeping down the archive;
    - `pattern` (S3-2): a laptop's memory as a city grid repeating to the edges of the screen beside a chip's two kilobytes, one block;
    - `invert` (S3-4): active low, the LED lighting when its pin goes to zero: the lit and dark of bit and LED swapped for a moment.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** 1/2, never ½; ⇒, never ⟹.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 10:19.1 of recorded speech (619.12 s over 17 frames), about **10:30** with ~0.65 s per scene for tails and gaps. 7 sections, 17 slides. |
| **Assumed audience** | A technically curious viewer, a first- or second-year engineering or CS student or a maker, who has written a little code and seen a circuit, but has never programmed a microcontroller. Binary is explained from scratch (S2.1); every line of C on screen is said in plain words. |
| **Thesis** | A microcontroller is a whole small computer on one chip: a CPU, flash for the program, RAM for the data, timers, an ADC, pins and a serial port, talking over buses. They differ in word size, memory wiring, where the program memory sits and the instruction set. A program is written in C, compiled to a HEX file and written into flash, where it stays. And every pin is a bit in a register, so writing a number moves the world: one bit lights an LED, two bits through an H-bridge turn a motor. |
| **One-line answer** | A microcontroller is a whole computer on one chip; programming it means writing the bits that are its pins. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **Microcontroller (MCU):** a processor with its memory, timers and I/O on one chip. **Microprocessor:** the CPU alone, with memory and I/O as separate chips.
- **CPU; flash** (keeps the program with the power off); **RAM** (working data, lost at power-off); **timer; ADC** (analog-to-digital converter: a voltage into a number); **I/O pins; serial port.**
- **Bus:** a set of wires between CPU and memory: **address** (which box), **control** (what to do), **data** (the value).
- **Word size:** how many bits a chip handles at once (8, 16, 32).
- **von Neumann / Harvard:** one shared memory and road for instructions and data, or separate ones.
- **CISC / RISC:** complex instruction set (one rich instruction, several ticks) / reduced instruction set (simple instructions, about one tick each, memory only by load and store).
- **IDE, compiler, HEX file** (machine code written out as text), **programmer** (the cable and circuit that writes it into flash), **crystal** (the clock).
- **Embedded C; register** (a special memory location whose bits are wired to the hardware); **`while (1)`**, **`delay`**, **`setup()` / `loop()`**, **`digitalWrite`**.
- **Driver chip, H-bridge:** four switches with the motor across the middle.

### Notation on screen
- **Code in JetBrains Mono, ligatures off,** short panels, at most 15 lines (the whole 8051 listing, S3.3). Hex as `0x2A`, `0x3F`, `0x01`; binary as `00000101`.
- **Chip and part names as written:** 8051, 68HC12, ARM Cortex-M, PIC, AVR, ATmega328P, STM32, RB0, RB1, P1.0, pin 13. The voice says them in their spoken forms (Appendix B); the screen never spells those out.
- **Large numbers with commas:** 65,536; about 4.3 billion; 11.0592 MHz; 1275.
- **Never more than ~3 lines of prose** beside a drawing. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the old deck: near-black ground #16181d, warm paper-white text #ebe7e0, Figtree for words, JetBrains Mono for code.
- **Series palette roles kept (old outline §10):**
  - **blue** #6aa9ff: the controller and the embedded electronics: the chip, its districts, code, signals, lit bits;
  - **amber** #ffbf5e: sensing, the world being read (the sensor box, the ADC's incoming voltage);
  - **lilac** #b39dff: actuation (the actuator box, the motor);
  - **teal** #5ec4b6: not used for geometry here; used only for the flash archive, so "kept with the power off" has its own colour;
  - **red** #ff6b6b: failure and things to avoid (pins too weak for a motor, the wrong register name, RAM losing its values);
  - **green** #5fd99a: the checked answer (256 patterns) and the takeaway banner;
  - **grey/white**: the analogies and everyday things (the laptop, the washing machine, the hobby board's outline).
- **Unlit bits** are dim slate #3a4150 rings; **lit bits** fill blue. The LED's light is a warm white glow #fff1c9, used for nothing else.
- **The city is drawn flat, from straight above:** slate roads #2e3440, dark blocks #222731, district fills in low-opacity blue, thin labels in caps. No people, no cars with faces; vehicles are rounded rectangles with a label.
- **The ground stays calm.** Panels are rounded cards; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The city plan.** The chip drawn as a walled city from above: a square wall with gates (the pins) along all four sides; inside, districts: downtown (CPU), the archive (flash, teal), the market square (RAM), the clock tower (timers), a weighbridge at the west gate (ADC), and a single-file lane out of the east wall (serial). First lit in S0-1, labelled in S1-1; appears in S0-2, S1-2 (as the walled town), S3-1 (the archive), S6-1 and S6-2.
2. **The register strip.** Eight round lamps in a row, unlit slate or lit blue, with labels under them that change by slide: place values (128 … 1), bit names (P1.7 … P1.0, RB1 RB0). First in S2-1; appears in S3-2, S3-3, S3-4, S3-5, S4-1 and S6-1.
3. **The code card.** A rounded card with a blue gutter bar; the line being said takes a highlight bar. It is how code appears, never a device on its own (S3-3, S3-4, S3-5, S4-1).

### Running examples
- **Box 2A holding 3F** (S1-3): one memory read in three moves.
- **Eight lamps** `00000101` = 4 + 1 = 5; all on `11111111` = 255; 256 patterns (S2-1).
- **c = a × b with a, b, c in memory** (S2-3): CISC `MUL c, a, b` vs RISC `LOAD r1, a / LOAD r2, b / MUL r3, r1, r2 / STORE c, r3` (*sketch*; generic mnemonics).
- **The 8051 blink**, corrected (S3-3, S3-4):
  ```c
  // blink an LED on pin P1.0
  #include <reg51.h>
  sbit led = P1^0;
  void delay(unsigned int ms);
  void main(void) {
    while (1) {
      led = 0; delay(100);
      led = 1; delay(100);
    }
  }
  void delay(unsigned int ms) {
    unsigned int i, j;
    for (i = 0; i < ms; i++)
      for (j = 0; j < 1275; j++);
  }
  ```
- **The Arduino blink** (S3-5):
  ```c
  void setup() {
    pinMode(LED_BUILTIN, OUTPUT);
  }
  void loop() {
    digitalWrite(LED_BUILTIN, HIGH);
    delay(1000);
    digitalWrite(LED_BUILTIN, LOW);
    delay(1000);
  }
  ```
- **Two bits and a motor** (S4-1), plain C, *sketch*:
  ```c
  while (1) {
    PORTB = 0x01; delay_ms(2000);  // clockwise
    PORTB = 0x00; delay_ms(2000);  // stop
    PORTB = 0x02; delay_ms(2000);  // anticlockwise
  }
  ```
  RB0 high closes S1 (top-left) and S4 (bottom-right); RB1 high closes S3 (top-right) and S2 (bottom-left), the series' H convention.

---

## S0. Cold open (~0.7 min) *[pp. 35–36]*

**S0.1: Into the controller**
- Every robot runs one loop: sensors read the world (amber), a controller decides (blue), actuators move (lilac).
- Inside the controller box: a small circuit board, and at its heart one chip.
- Inside the chip: a whole computer (a processor, memory for the program and the data, timers, connections to the outside). It is called a microcontroller: the robot's brain.

*Voiceover (recorded, F01, 27.12 s; cues s1 9.60 · s2 14.08):*
> Every robot runs the same loop: sensors read the world, a controller decides, and actuators move. Look inside that middle box. {s1} You'll find a small circuit board, and at its heart, a single chip. {s2} Inside that chip is a whole computer: a processor, memory for the program and the data, timers, and connections to the outside world. It's called a microcontroller, and it's the robot's brain.

*Animation, slide S0-1 · Into the controller*
- On "loop:" (1.68 s) three boxes draw left to right with arrows between them; each lights as named: on "sensors" (2.64 s) amber, on "controller" (4.32 s) blue, on "actuators" (5.92 s) lilac. On "inside" (7.84 s) the controller box's face thins to a dashed window; on "box." (8.72 s) the camera begins a slow push-in through it.
- **The device: flying in over a city at dusk.** s1 (9.60 s): through the window, the board is seen from straight above like land from a plane (*illustration*). On "circuit" (10.56 s) its copper traces draw on like roads at dusk, parts sitting along them like buildings; the push-in continues towards the middle; on "chip." (13.28 s) a single dark square settles in the centre: a walled city.
- s2 (14.08 s): on "computer:" (15.84 s) the push-in stops over the city plan (recurring 1), all unlit. Districts light like a city's lights coming on, one per word: on "processor," (17.04 s) downtown; on "memory" (18.00 s) two districts together, the archive and the market square; on "timers," (20.28 s) the clock tower; on "connections" (21.04 s) the gates all round the wall, in one sweep.
- On "microcontroller," (24.00 s) a name plate sets over the wall: *microcontroller*. On "brain." (26.56 s) the whole city pulses once, and a small blue echo of the loop's middle box pulses with it in the top-left corner.

**S0.2: Title and road map**
- The title, *A Computer on a Chip*.
- Three stops: what a microcontroller is and how they differ; how typed text ends up inside one and blinks a light; how two bits in memory turn a motor.

*Voiceover (recorded, F02, 17.52 s; cues s1 2.56 · s2 7.68 · s3 13.28):*
> This video opens that chip. {s1} First, what a microcontroller is, and the few ways they differ from each other. {s2} Then, how text you type on a computer ends up inside one, and makes a light blink. {s3} And finally, how two bits in the chip's memory make a motor turn.

*Animation, slide S0-2 · Title and road map*
- On "opens" (1.04 s) the title sets in large, centred; on "chip." (1.68 s) the city plan (recurring 1) fades up faint beneath it.
- **The device: a route drawn across the city, with a pin dropped at each stop.** s1 (2.56 s): the title lifts to the top third; a green route line starts at the west gate. On "microcontroller" (3.60 s) it reaches downtown and pin 1 drops: *what a microcontroller is*; on "differ" (6.24 s) a smaller line under it: *and how they differ*.
- s2 (7.68 s): on "text" (8.56 s) the route bends north towards the archive; on "inside" (10.92 s) pin 2 drops there: *from typed text to a blinking light*; on "blink." (12.56 s) a tiny lamp beside the pin blinks once.
- s3 (13.28 s): on "bits" (14.80 s) the route runs on to the east gate and pin 3 drops: *two bits that turn a motor*; on "motor" (16.72 s) a small lilac motor outside the gate turns a quarter turn and stops.

---

## S1. What a microcontroller is (~1.8 min) *[pp. 35–36]*

**S1.1: A whole computer on one chip**
- CPU: runs the program's instructions one after another. Flash: holds the program, kept with the power off. RAM: working data, forgotten when the power goes.
- Timers: count clock ticks, for delays and exact switching. ADC: turns a sensor's voltage into a number.
- I/O pins: the chip's wires to the world, each on or off. Serial port: bytes to other chips, one bit at a time.
- All on one chip, so it is cheap, small and low-power.

*Voiceover (recorded, F03, 42.96 s; cues s1 1.52 · s2 15.36 · s3 27.12 · s4 37.84):*
> Here are the parts. {s1} The CPU runs the program's instructions, one after another. The program itself lives in flash memory, which keeps it with the power off. The working data lives in RAM, which forgets when the power goes. {s2} Timers count the ticks of the clock, for delays and for switching things at exact moments. An analog-to-digital converter turns a sensor's voltage into a number the CPU can use. {s3} Input and output pins are the chip's wires to the world, each one either on or off. And a serial port sends bytes to other chips, one bit at a time. {s4} All of it on one chip, so it's cheap, small, and sips very little power.

*Animation, slide S1-1 · A whole computer on one chip*
- The city plan (recurring 1) fills the frame, districts outlined, unlabelled. s1 (1.52 s): on "CPU" (1.68 s) downtown lights blue, label *CPU*; inside it a row of small instruction tiles, and on "one" (4.48 s) a marker steps tile to tile, the last step on "another." (5.20 s). On "flash" (7.84 s) the archive lights teal, label *flash: the program*, its drawers shown closed; on "off." (10.08 s) a small power symbol at the wall dims and returns, the archive unchanged.
- **The device: a power cut through the market square. `zigzag`, the video's only one.** On "RAM," (12.40 s) the market square lights, label *RAM: working data*, with a few chalked values on its stalls (`17`, `0x3F`, `250`, *for example*). On "forgets" (13.28 s) the power symbol goes out and a zigzag distortion runs through the market square alone, shaking its values into noise; by "goes." (14.40 s) the effect stops and the square is blank, while the archive beside it stayed sharp throughout. Power returns, the square still empty.
- s2 (15.36 s): on "Timers" (15.36 s) the clock tower, label *timers*; on "ticks" (16.32 s) its hand ticks, once per tick; on "exact" (19.68 s) a gate in the wall swings exactly on a tick. On "analog-to-digital" (21.20 s) the weighbridge at the west gate, label *ADC*: an amber cart carrying a wavy voltage rolls onto it; on "number" (24.80 s) a blue ticket prints out, `512` (*for example*).
- s3 (27.12 s): on "pins" (28.24 s) all the gates in the wall outline, label *I/O pins*; on "on" (31.76 s) half of them open, lit; on "off." (32.40 s) the rest shut, dark. On "serial" (33.64 s) a single-file lane out of the east wall, label *serial*; on "one" (36.16 s) the bits of one byte leave along it in single file, `1 0 1 1 0 0 1 0`, one per beat.
- s4 (37.84 s): on "chip," (38.88 s) every district brightens at once inside the one wall; three green pills set under the city as said: on "cheap," (39.96 s) *cheap*, on "small," (40.60 s) *small*, on "power." (42.32 s) *low power*.

**S1.2: Microprocessor or microcontroller**
- A microprocessor is just the CPU; memory, I/O and timers are separate chips around it on the board. Flexible and powerful: how a laptop is built.
- A microcontroller puts them all on one chip: far less powerful, but cheap, small and frugal, and right for one fixed job.
- A laptop runs on a microprocessor; a washing machine or a small robot runs on a microcontroller.

*Voiceover (recorded, F04, 34.56 s; cues s1 4.24 · s2 17.04 · s3 27.60):*
> That's the difference between a microcontroller and a microprocessor. {s1} A microprocessor is just the CPU. Memory, input and output, and timers are separate chips around it on the board. That's flexible and powerful, and it's how a laptop is built. {s2} A microcontroller puts all of them on one chip. It's far less powerful, but it's cheap, small and frugal, and for one fixed job, that's exactly right. {s3} So a laptop runs on a microprocessor, and a washing machine, or a small robot, runs on a microcontroller.

*Animation, slide S1-2 · Microprocessor or microcontroller*
- On "difference" (0.68 s) two words set side by side at the top, *microprocessor* and *microcontroller*; the first brightens.
- **The device: a downtown with its suburbs, then a town that takes its suburbs inside its wall.** s1 (4.24 s): on "CPU." (6.24 s) a lone blue downtown on a wide slate board (*illustration*). Three suburbs set around it at a distance, each a separate grey chip: on "Memory," (7.44 s) *memory*; on "output," (8.80 s) *I/O*; on "timers" (9.60 s) *timers*. On "around" (11.44 s) wide highways draw from each suburb to downtown.
- **`lines`, the video's only one.** On "board." (12.00 s) the highways fill with fine parallel lane lines, many to each road, under a small label *dozens of wires per road*; on "powerful," (14.08 s) the lines brighten as traffic flows. The effect holds until "laptop" (15.60 s), when a grey laptop outline sets under the board and the lines settle to plain.
- s2 (17.04 s): on "puts" (18.24 s) the suburbs slide in towards downtown and the highways shorten to nothing; on "chip." (19.68 s) one wall closes round all four: the walled city (recurring 1), small, label *MCU*. On "less" (21.00 s) the city sits visibly smaller than the board did; tags set beside it: on "cheap," (22.48 s) *cheap*, on "small" (23.08 s) *small*, on "frugal," (23.52 s) *frugal*; on "job," (25.36 s) a fourth, *one fixed job*.
- s3 (27.60 s): the board (left) and the walled city (right) shrink side by side. On "laptop" (27.84 s) the laptop outline under the board; on "washing" (30.48 s) a washing-machine outline under the city; on "robot," (31.92 s) a small rover beside it; on "microcontroller." (33.48 s) both get their captions, *microprocessor* and *microcontroller*.

**S1.3: Three buses**
- The CPU talks to memory over three sets of wires, buses. Memory is a long row of numbered boxes.
- To read box `0x2A`: the address on the address bus; *read* on the control bus; the value, `0x3F`, back on the data bus.
- Where, what to do, and the value itself: every instruction is made of moves like this.

*Voiceover (recorded, F05, 32.08 s; cues s1 12.80 · s2 16.64 · s3 20.80 · s4 25.36):*
> Inside the chip, the CPU talks to memory over three sets of wires, called buses. Memory is a long row of numbered boxes. Say the CPU needs the number in box two-A. {s1} It puts that box number, the address, on the address bus. {s2} On the control bus, it signals what it wants to do: read. {s3} And the value in the box, three-F, comes back along the data bus. {s4} Where, what to do, and the value itself. Every instruction the chip runs is made of moves like this.

*Animation, slide S1-3 · Three buses*
- On "buses." (5.12 s) downtown (the CPU) on the left, and three roads draw from it to the right, labelled *address*, *control*, *data*. On "Memory" (6.24 s) a long street of small houses runs top to bottom on the right, receding; on "numbered" (7.76 s) tiny hex house numbers light along it, `00` … `FF`, too small to read.
- **The device: finding one house on a long street. `magnify`, the video's only one.** On "Say" (9.28 s) a round lens appears at the top of the street and glides down it, numbers swelling under it as it passes; by "two-A." (11.68 s) it rests on house `2A`, its door shut. The lens fades just before s1.
- s1 (12.80 s): on "address," (14.40 s) a blue tag `2A` rides the address road to the street; on "bus." (15.84 s) house `2A`'s outline turns blue. s2 (16.64 s): on "control" (16.88 s) a turn arrow painted on the control road lights; on "read." (20.00 s) the word *read* sets in it.
- s3 (20.80 s): on "value" (21.12 s) house `2A`'s door opens: `3F` inside; on "three-F," (22.40 s) the value rides the data road back, arriving downtown on "bus." (24.56 s).
- s4 (25.36 s): three captions tag the roads in turn: on "Where," (25.36 s) *where*, on "what" (26.08 s) *what to do*, on "value" (27.20 s) *the value itself*. On "Every" (28.56 s) the three roads pulse once in order (address, control, data), one full read; on "this." (31.52 s) all hold.

---

## S2. Four ways to sort them (~2.2 min) *[pp. 36–38]*

**S2.1: Word size: how many lamps**
- Eight lamps, each on or off; each worth double the one to its right (128 … 1). `00000101` = 4 + 1 = 5.
- All on: 255. Counting zero, eight bits give **256** patterns, 0 to 255.
- Sixteen bits: 65,536 patterns. Thirty-two: about 4.3 billion. A wider chip handles bigger, more precise numbers in one step.
- 8-bit: the 8051; 16-bit: the 68HC12; 32-bit: the ARM Cortex-M family.

*Voiceover (recorded, F06, 50.08 s; cues s1 15.92 · s2 24.64 · s3 29.60 · s4 37.60):*
> The first way to sort microcontrollers is by how many bits they handle at once. Think of eight lamps, each on or off. Each lamp is worth double the one to its right, so this pattern, the 4 lamp and the 1 lamp, means 5. {s1} Turn them all on and you get 255. Counting zero, that's 256 different patterns from eight bits. {s2} Sixteen bits give 65,536 patterns. {s3} Thirty-two give about 4.3 billion. A wider chip handles bigger and more precise numbers in a single step. {s4} The classic eighty fifty-one is an 8-bit chip, the sixty-eight H-C twelve is a 16-bit one, and the ARM Cortex-M family, inside most modern robot controllers, is 32-bit.

*Animation, slide S2-1 · Word size: how many lamps*
- On "eight" (5.72 s) the register strip (recurring 2) sets in, eight unlit lamps; on "off." (7.68 s) each flickers on and off once, left to right.
- On "double" (9.84 s) place values write in under the lamps from the right, each twice the last: 1, 2, 4 … 128. On "4" (12.88 s) the 4 lamp lights; on "1" (13.76 s) the 1 lamp; on "5." (14.88 s) their two values drop below the strip and add: `4 + 1 = 5`.
- s1 (15.92 s): on "all" (16.36 s) the lamps light right to left; on "255." (17.52 s) the eight values drop and sum: `= 255`. On "zero," (19.68 s) the strip flashes all-dark for a beat, `0`; on "256" (20.72 s) a green line: *256 patterns: 0 to 255*.
- **The device: a strip that doubles by unfolding.** s2 (24.64 s): on "Sixteen" (24.64 s) a second block of eight lamps unfolds out of the strip's left end like a hinged panel, all lamps halving in size; on "65,536" (25.92 s) the count *65,536 patterns*. s3 (29.60 s): on "Thirty-two" (29.60 s) it unfolds again, two more blocks, 32 small lamps across the width; on "4.3" (30.80 s) *about 4.3 billion*. On "single" (36.40 s) all 32 lamps flash together, once: one step.
- s4 (37.60 s): a mark drops under each length (8, 16, 32 lamps) and a chip card hangs from it as named: on "eighty" (38.16 s) *8051 · 8-bit*; on "sixty-eight" (41.08 s) *68HC12 · 16-bit*; on "ARM" (44.56 s) *ARM Cortex-M · 32-bit*, settling on "32-bit." (49.00 s).

**S2.2: One road or two**
- von Neumann: instructions and data share one memory and one road, so they take turns: fetch an instruction, then its data.
- Harvard: separate memories for instructions and data, each with its own road; the next instruction can arrive while this one's data is still moving. Faster; most microcontrollers are built this way.
- A third way to sort them: is the program memory on the chip itself (almost all today) or on a separate chip?

*Voiceover (recorded, F07, 37.44 s; cues s1 4.52 · s2 14.56 · s3 24.64):*
> The second way to sort them is how memory is wired to the CPU. {s1} In the von Neumann design, instructions and data share one memory and one road. Fetch an instruction, then fetch its data. They take turns. {s2} The Harvard design gives instructions and data separate memories, each with its own road. The next instruction can arrive while the data for this one is still on the move. {s3} That's faster, and it's how most microcontrollers are built. A third way to sort them is simpler: whether the program memory is on the chip itself, as it is in almost all of them today, or on a separate chip.

*Animation, slide S2-2 · One road or two*
- On "wired" (2.56 s) downtown (the CPU) sits on the left, and a memory district on the right, empty ground between them.
- **The device: boom barriers at the memory gate.** s1 (4.52 s): on "Neumann" (4.96 s) one road draws between them, and the memory district takes one label, *instructions + data*; on "road." (9.04 s) a red-and-white boom barrier at the district's gate, down. A blue van (*instruction*) and a grey van (*data*) wait at the gate. On "Fetch" (10.08 s) the barrier lifts for the blue van alone and drops behind it; on "data." (12.16 s) it lifts again for the grey van; on "turns." (13.44 s) a small caption: *one at a time*.
- s2 (14.56 s): on "Harvard" (14.72 s) the memory district splits in two, *instructions* above and *data* below, and a second road draws to the lower one, each with its own barrier; on "road." (19.32 s) both roads light. On "next" (20.24 s) both barriers lift together and the two vans move at once, arriving on "move." (23.68 s).
- s3 (24.64 s): on "faster," (24.88 s) a caption *both at once: faster*; on "most" (26.16 s) a second, *most microcontrollers*. On "third" (28.92 s) the picture shrinks into the city wall (recurring 1); on "itself," (32.72 s) the instruction district is shown inside the wall, label *on the chip: almost all today*; on "separate" (36.48 s) a dashed copy of it appears outside the wall, label *or a separate chip*.

**S2.3: Many small steps or fewer big ones**
- The instruction set is the chip's own vocabulary. One job: multiply two numbers in memory and store the answer.
- CISC: one rich instruction (fetch both, multiply, store) taking several clock ticks.
- RISC: four simple instructions (load, load, multiply, store), about one tick each; only loads and stores touch memory.
- CISC: fewer instructions per program. RISC: fewer clock ticks per instruction. Most modern microcontrollers are RISC.

*Voiceover (recorded, F08, 46.08 s; cues s1 10.00 · s2 21.68 · s3 37.36):*
> The fourth way is the instruction set, the chip's own vocabulary. Take one job: multiply two numbers stored in memory, and store the answer. {s1} A CISC chip, a complex instruction set computer, has one rich instruction that does all of it: fetch both numbers, multiply, store. It takes several ticks of the clock. {s2} A RISC chip, a reduced instruction set computer, only has simple instructions. Load one number, load the other, multiply, store: four instructions, each taking about one tick. Only loads and stores ever touch memory. {s3} So CISC needs fewer instructions per program, and RISC needs fewer clock ticks per instruction. Most modern microcontrollers are RISC.

*Animation, slide S2-3 · Many small steps or fewer big ones*
- On "vocabulary." (3.40 s) a heading, *the instruction set: the chip's vocabulary*. On "multiply" (6.08 s) the task card: `c = a × b` *with a, b, c in memory*. On "store" (8.56 s) a junction from above: downtown to the left, the memory street to the right, and a traffic signal at the crossing labelled *clock*.
- **The device: the clock as a traffic signal, cycling once per tick.** s1 (10.00 s): on "CISC" (10.16 s) a card *CISC* top-left. On "rich" (14.00 s) one long articulated truck pulls up, its side reading `MUL c, a, b` (*sketch*); on "fetch" (16.36 s) it enters the junction and, while it crosses (to the memory street and back), the signal cycles green to green, each cycle adding a tally mark; on "store." (18.68 s) it clears. On "several" (19.92 s) the tally reads *1 instruction · 6 ticks* (*for example*).
- s2 (21.68 s): on "RISC" (21.84 s) a card *RISC* below the first. Four small cars, one per instruction, each crossing on one green: on "Load" (27.04 s) `LOAD r1, a`; on "load" (28.28 s) `LOAD r2, b`; on "multiply," (29.40 s) `MUL r3, r1, r2`; on "store:" (30.20 s) `STORE c, r3`. On "four" (30.96 s) the tally: *4 instructions · about 4 ticks*. On "Only" (34.24 s) the tracks of the two LOAD cars and the STORE car into the memory street light, while the MUL car's track never leaves downtown; on "memory." (36.40 s) a label: *only loads and stores touch memory*.
- s3 (37.36 s): two lines set under the cards: on "CISC" (37.60 s) *CISC: fewer instructions per program*; on "RISC" (40.56 s) *RISC: fewer clock ticks per instruction*. On "RISC." (45.44 s) a small badge on the RISC card: *most modern microcontrollers*.

---

## S3. From text to a blinking light (~3.5 min) *[pp. 38–44, 49–50]*

**S3.1: From text to a running chip**
- You write the program on an ordinary computer, usually in C, in an IDE made for that family of chips.
- The compiler translates it to the chip's machine code and saves it as a HEX file: machine code written out as text.
- A programmer (a small cable and circuit) writes the file into the chip's **flash**. Power and a clock (usually a quartz crystal), and it runs.
- Switch off and on: the program is still there, because flash keeps what is written into it.

*Voiceover (recorded, F09, 39.12 s; cues s1 3.36 · s2 16.32 · s3 20.96 · s4 26.96 · s5 33.12):*
> So how does a program get into the chip? {s1} You write it on an ordinary computer, usually in C, in an integrated development environment, or I-D-E, made for that family of chips. The compiler translates it into the chip's own machine code, {s2} and saves it as a hex file: the machine code written out as text. {s3} A programmer, a small cable and circuit, writes that file into the chip's flash memory. {s4} Give the chip power and a clock, usually a little quartz crystal, and it starts running the program. {s5} Switch it off and on again, and the program is still there, because flash keeps what's written into it.

*Animation, slide S3-1 · From text to a running chip*
- On "program" (0.96 s) a small C card, `blink.c` (*for example*), top-left; on "chip?" (2.32 s) the chip, bottom-right, drawn as the city plan (recurring 1) with its archive (flash) outlined teal and empty.
- s1 (3.36 s): on "ordinary" (4.24 s) a grey laptop outline frames the C card; on "C," (6.16 s) four lines of C type in; on "I-D-E," (9.44 s) the window's title bar reads *IDE*. On "compiler" (13.16 s) the card passes through a blue slot marked *compiler*: the words squeeze down into a narrow column of bytes; on "machine" (15.28 s) the column is labelled *machine code*.
- s2 (16.32 s): on "hex" (17.20 s) the bytes line up into three text records, `:10000000…` (*sketch, not real bytes*), under a tab *blink.hex*; on "text." (19.84 s) a caption: *machine code, written as text*.
- **The device: writing the archive row by row. `scanlines`, the video's only one.** s3 (20.96 s): on "programmer," (21.12 s) a small cable and board run from the laptop to the chip, label *programmer*. On "writes" (23.92 s) the records travel down the cable, and the archive fills from the top, one row of records at a time, under a bright write line with a scanline texture over the block; the effect ends on "memory." (26.00 s), the archive full and teal.
- s4 (26.96 s): on "power" (27.60 s) a battery symbol connects; on "clock," (28.24 s) a crystal sets beside the chip; on "crystal," (30.08 s) a small square wave starts ticking from it; on "running" (31.60 s) an LED beside the chip begins to blink.
- s5 (33.12 s): on "off" (33.52 s) a switch flips to OFF: the LED, the wave and every district go dark except the archive's rows, still faintly lit. On "on" (34.08 s) the switch flips back; on "still" (35.80 s) the LED blinks again at once; on "flash" (36.96 s) the archive's outline turns green: *flash keeps it*.

**S3.2: C on a diet**
- The language is usually embedded C: ordinary C with three differences.
- **Memory is tiny:** a small chip might have 2 KB of RAM, millions of times less than a laptop, so nothing grows or shrinks at run time; everything is sized up front.
- **You talk to the hardware directly:** each pin is one bit in a register; write a 1 and the wire goes high. **The code is tied to its chip:** register names and libraries change between families.
- **Number sizes differ:** on a small 8-bit chip, `int` is often 16 bits, and some compilers add a 1-bit type (`bit`).

*Voiceover (recorded, F10, 49.12 s; cues s1 6.96 · s2 20.08 · s3 30.72 · s4 39.76):*
> The language is usually embedded C: ordinary C, on a diet. Three things change. {s1} Memory is tiny. A small chip might have two kilobytes of RAM, millions of times less than a laptop. So programs don't grow and shrink their memory as they run; everything is sized up front. {s2} You talk to the hardware directly. Each pin is a single bit in a special memory location called a register. Write a one to it, and a wire on the chip goes high. {s3} And the code is tied to its chip. Register names and libraries change from one family to the next, so the program won't simply run elsewhere. {s4} Even the sizes of numbers differ. On a small 8-bit chip, an int is often just 16 bits, and some compilers add a type that's a single bit.

*Animation, slide S3-2 · C on a diet*
- On "embedded" (1.36 s) a heading, *embedded C*; on "diet." (4.16 s) a subtitle, *ordinary C, on a diet*. On "Three" (5.20 s) three numbered tabs along the top: *tiny memory · direct hardware · tied to its chip*; the first lights.
- **The device: a city grid without end beside one block. `pattern`, the video's only one.** s1 (6.96 s): on "two" (10.08 s) a single small blue city block sits centre-left, label *chip: 2 KB* (*for example*). On "millions" (11.76 s) the generated pattern of grey city blocks spreads out from beside it across the whole frame to every edge, label *laptop: 16 GB* (*for example*), and keeps repeating as the camera eases back, until "laptop." (13.36 s) plus about a second; then the pattern fades and only the lone block is left.
- On "grow" (15.36 s) a dashed outline inside the block tries to swell and bumps against the block's edge (red flash); on "sized" (18.52 s) the block is zoned into fixed plots, each with a name, `char buf[16]`, `int count` (*for example*): *everything sized up front*.
- s2 (20.08 s): second tab. On "hardware" (20.88 s) the code line `P1 = 0x01;`; on "pin" (22.64 s) the register strip (recurring 2), labelled P1.7 … P1.0; on "register." (26.24 s) a bracket round it, *register P1*. On "one" (27.60 s) bit P1.0 lights; on "high." (29.92 s) a wire from it to the chip's edge lights, label *high*.
- s3 (30.72 s): third tab. On "tied" (31.76 s) two chip cards, *8051* with a slot marked `P1` and *PIC* with a slot marked `PORTB`. On "Register" (33.20 s) the line `P1 = 0x01;` lifts and slides towards the PIC card; on "elsewhere." (38.72 s) it fails to seat, red outline: *P1 doesn't exist here*. s4 (39.76 s): on "sizes" (40.36 s) a small card *on a small 8-bit chip*: bars of cells for `char 8 · int 16 · float 32 · bit 1`; on "int" (43.84 s) the `int` bar highlights with 16 cells; on "16" (45.04 s) its count; on "single" (48.24 s) the `bit` bar, one cell, lights.

**S3.3: The shape of a program**
- A complete 8051 program that blinks an LED (the corrected listing under Running examples).
- Top: a comment, and `#include <reg51.h>`, which brings in the chip's register names. Then globals: `sbit led = P1^0;` names bit 0 of port 1, wired to pin P1.0.
- `main`: its heart is `while (1)`, a loop that never ends, because an embedded program never finishes: switch, wait, switch back, wait, forever.
- At the bottom, the subprogram `delay`, which waits by counting.

*Voiceover (recorded, F11, 42.16 s; cues s1 5.84 · s2 12.72 · s3 22.80 · s4 37.52):*
> Here's a complete program for a classic eighty fifty-one chip. It blinks an LED. {s1} At the top, a comment saying what it does, and an include line that pulls in the names of this chip's registers. {s2} Then the global names. This line says: call bit 0 of port 1 'led'. That bit is wired to pin P1.0. {s3} Then main, the program itself. Its heart is while one, a loop that never ends, because an embedded program never finishes. It switches the LED, waits, switches it back, waits, forever. {s4} And at the bottom, a subprogram called delay, which waits by counting.

*Animation, slide S3-3 · The shape of a program*
- On "complete" (0.40 s) the 15-line listing sets in on the left in the code card (recurring 3); on "LED." (4.72 s) a small LED icon to the right.
- s1 (5.84 s): on "comment" (7.08 s) lines 1–2 take a highlight bar and a bracket, *comment + register names*. On "include" (9.28 s) the include line opens like a folded list beside it, the names it brings in (`P0`, `P1`, `P2`, `P3`, `TMOD`, …); on "registers." (11.60 s) the list folds shut.
- s2 (12.72 s): on "global" (13.20 s) lines 3–4, bracket *globals*. On "call" (15.84 s) `P1^0` lights, and a mini register strip (recurring 2) sets beside it; on "bit" (16.24 s) its bit 0 lights and a name tag `led` hangs on it. On "P1.0." (20.88 s) a short wire runs from that bit to a pin on the edge of a small chip outline, labelled *P1.0*.
- **The device: `while (1)` as a roundabout with no exit.** s3 (22.80 s): on "main," (23.28 s) lines 5–10, bracket *main*. On "while" (26.64 s) a roundabout draws from above to the right of the listing, with four stops round it: `led = 0` · `delay` · `led = 1` · `delay`; on "never" (28.48 s) its one exit road is drawn and barred. A marker enters and goes round, one stop per word: "switches" (32.24 s), "waits," (33.68 s), "back," (34.96 s), "waits," (35.68 s); on "forever." (36.48 s) it begins a second lap, the matching listing line lighting at each stop.
- s4 (37.52 s): the marker slows and stops at a `delay` stop. On "bottom," (38.04 s) lines 11–15, bracket *a subprogram*; on "delay," (39.84 s) a short side street opens off the roundabout at that stop; on "counting." (41.44 s) a small counter on it starts ticking up, `0, 1, 2, …`.

**S3.4: The blink, bit by bit**
- Port 1 is a register of eight bits, and each bit is a real pin. The LED is wired from the +5 V supply, through a resistor, into pin P1.0, so it lights when the pin goes low.
- `led = 0;`: bit 0 cleared, the pin at 0 V, current flows, the LED lights. `led = 1;`: the pin high, the LED dark. Writing a bit is switching a wire.
- The delay just counts: with an 11.0592 MHz crystal, counting to 1275 takes about 1 ms, so `delay(100)` is about 0.1 s. The chip waits by being busy.

*Voiceover (recorded, F12, 45.84 s; cues s1 14.32 · s2 22.56 · s3 30.24):*
> Watch the bit. Port 1 is a register of eight bits, and each bit is a real pin on the chip. Here the LED is wired from the supply into pin P1.0, so it lights when the pin goes low. {s1} led equals zero: bit 0 is cleared, the pin drops to zero volts, current flows, and the LED lights. {s2} led equals one: the pin goes high, and the LED goes dark. Writing a bit is switching a wire. {s3} And the delay? The chip just counts. With an eleven point oh five nine two megahertz crystal, counting to twelve seventy-five takes about one millisecond, so delay of 100 is about a tenth of a second. The chip waits by being busy.

*Animation, slide S3-4 · The blink, bit by bit*
- On "bit." (0.48 s) the register strip (recurring 2) sets top-centre, labelled P1.7 … P1.0, bit 0 lit; the loop's four lines sit in a code card (recurring 3) on the left. On "Port" (1.36 s) a bracket, *port 1: a register*. On "real" (5.20 s) each lamp drops a thin wire straight down to a pin on the edge of a blue chip below.
- On "LED" (7.68 s) the circuit draws on from the right: a `+5 V` rail, a resistor, the LED, and a wire into pin P1.0; on "supply" (8.88 s) the `+5 V` label lights; on "P1.0," (10.16 s) the wire's end at the pin.
- **The device: the moment of active low. `invert`, the video's only one.** On "lights" (12.24 s) the bit lamp (lit) and the LED (dark) are ringed together; on "low." (13.44 s) an inversion washes over just that ringed pair for under a second, so the lit lamp reads dark and the dark LED reads lit, with a caption *0 lights it*; the effect clears just before s1.
- s1 (14.32 s): on "zero:" (15.36 s) `led = 0;` highlights; on "cleared," (17.04 s) bit 0 goes dark; on "zero" (18.72 s) the pin's label reads `0 V`; on "current" (19.84 s) a stream of dots runs from `+5 V` through the resistor and LED into the pin; on "lights." (21.52 s) the LED glows warm white.
- s2 (22.56 s): on "one:" (23.60 s) `led = 1;` highlights; on "high," (25.04 s) bit 0 lights, the pin reads `5 V`, the dots stop; on "dark." (26.72 s) the LED goes dark. On "wire." (29.36 s) a caption: *writing a bit is switching a wire*.
- s3 (30.24 s): on "delay?" (30.48 s) `delay(100)` highlights and a card opens along the bottom with the inner loop, `for (j = 0; j < 1275; j++);`. On "counts." (32.08 s) a thin bar starts filling with tick marks; on "crystal," (35.60 s) a crystal at its left end, `11.0592 MHz`; on "twelve" (36.96 s) the bar fills to `1275`; on "millisecond," (38.96 s) it is labelled `≈ 1 ms`. On "100" (40.80 s) it copies into a stack of 100 thin bars: `delay(100) ≈ 0.1 s`. On "busy." (45.20 s) the chip's downtown glows steadily: *busy, counting*.

**S3.5: The same blink, friendlier**
- On a hobby board like the Arduino Uno (an ATmega328P inside), the same blink: `setup()` runs once at power-on and makes pin 13 an output.
- `loop()` runs forever: write the pin HIGH (5 V), the LED (wired through a resistor to ground) lights; wait 1000 ms; write it LOW; wait again.
- Same idea, friendlier names; underneath, `digitalWrite` still sets one bit in one register.

*Voiceover (recorded, F13, 33.44 s; cues s1 8.96 · s2 13.92 · s3 24.08 · s4 26.40):*
> On a hobby board like the Arduino Uno, which runs an ATmega three-twenty-eight P microcontroller, the same blink looks friendlier. {s1} setup runs once, at power-on, and makes pin 13 an output. {s2} loop runs forever. Write the pin high, five volts, and the LED, wired through a resistor to ground, lights. Wait a thousand milliseconds. {s3} Write it low, and wait again. {s4} It's the same idea with friendlier names. Underneath, digitalWrite still sets one bit in one register.

*Animation, slide S3-5 · The same blink, friendlier*
- On "hobby" (0.24 s) a generic board outline (grey, a row of header pins, no logo) on the right, label *hobby board*; on "ATmega" (3.36 s) its chip lights blue, `ATmega328P`; on "friendlier." (7.64 s) the 9-line Arduino blink sets in the code card (recurring 3) on the left.
- s1 (8.96 s): on "setup" (8.96 s) the `setup()` lines highlight; on "once," (9.84 s) a small *runs once* badge; on "13" (11.84 s) pin 13 on the header lights; on "output." (13.04 s) an arrow out of it, *output*.
- s2 (13.92 s): on "loop" (13.92 s) a circular arrow round the `loop()` lines, *forever*. On "high," (16.56 s) the HIGH line highlights; on "five" (17.04 s) `5 V` over the pin's wire; on "resistor" (19.76 s) the circuit draws: pin 13, resistor, LED, ground symbol; on "lights." (21.36 s) the LED glows. On "thousand" (22.40 s) a thin bar labelled `1000 ms` fills in real time, one second.
- s3 (24.08 s): on "low," (24.64 s) the LOW line highlights, `0 V`, the LED dark; on "again." (25.68 s) the bar empties and fills again.
- **The device: the street sign lifted off the old name.** s4 (26.40 s): on "names." (28.64 s) `digitalWrite(LED_BUILTIN, HIGH)` is lifted out of the card onto a street-name plate. On "Underneath," (29.36 s) the plate hinges up like a sign on a post and shows what it covered: the register strip (recurring 2), labelled `PORTB`, with bits PB7 … PB0; on "one" (31.68 s) bit PB5 lights, and a thread ties it to pin 13; on "register." (33.12 s) a caption: *pin 13 = bit 5 of PORTB*.

---

## S4. Two bits drive a motor (~0.7 min) *[pp. 46–49]*

**S4.1: Two bits turn a motor**
- A chip's pins are far too weak to power a motor, so two pins, RB0 and RB1, feed a driver chip with an H-bridge inside: four switches with the motor across the middle.
- Write 1: RB0 high; the top-left and bottom-right switches close; current flows left to right through the motor; it turns clockwise for two seconds.
- Write 0: both pins low; it stops. Write 2: RB1 high; the other two switches close; the current reverses; anticlockwise.
- A robot's very first motion: two bits in a register.

*Voiceover (recorded, F14, 44.88 s; cues s1 15.52 · s2 28.08 · s3 31.76 · s4 40.56):*
> Now make something move. A chip's pins can't power a motor directly; they're far too weak. So two pins, R-B-zero and R-B-one, feed a driver chip with an H-bridge inside: four switches with the motor across the middle. {s1} Write 1 into the register. R-B-zero goes high, the driver closes the top-left and bottom-right switches, current flows through the motor from left to right, and it turns clockwise for two seconds. {s2} Write 0, both pins low, and it stops. {s3} Write 2, and now R-B-one is high. The other two switches close, the current reverses, and the motor turns anticlockwise. {s4} That's a robot's very first motion: two bits in a register.

*Animation, slide S4-1 · Two bits turn a motor*
- On "move." (0.88 s) a lilac motor, a disc with a rotor bar, sits on the right. On "pins" (2.60 s) a single thin wire runs to it from a blue chip on the left; on "directly;" (4.12 s) a faint trickle of dots creeps along it and the rotor twitches and stops; on "weak." (5.68 s) the wire turns red: *too weak*.
- The red wire fades. On "two" (6.64 s) the register strip (recurring 2) sets above the chip, labelled `PORTB`, its last two lamps tagged RB1 and RB0; on "R-B-zero" (7.52 s) a wire from RB0, on "R-B-one," (8.64 s) one from RB1, running right. On "driver" (10.28 s) a dashed box at their end, *driver chip*; on "H-bridge" (11.32 s) inside it the H: a `+V` rail on top, ground below, four open switches, S1 top-left, S2 bottom-left, S3 top-right, S4 bottom-right; on "motor" (13.84 s) the motor slides into the middle bar. The motor listing (*sketch*) sits in a code card (recurring 3) bottom-left.
- **The device: the current's route through the H, set by two bits.** s1 (15.52 s): on "1" (15.84 s) `PORTB = 0x01;` highlights and the strip reads `00000001`; on "R-B-zero" (17.60 s) the RB0 lamp and its wire light. On "closes" (19.96 s) S1 and S4 swing shut; on "current" (22.80 s) dots stream from `+V` through S1, the motor left to right, S4, to ground; on "clockwise" (26.00 s) the rotor turns clockwise, a curved arrow beside it; on "seconds." (27.04 s) a `2 s` bar fills under it.
- s2 (28.08 s): on "0," (28.48 s) `PORTB = 0x00;`, the strip all dark; on "low," (29.84 s) both wires dark, all four switches open, the dots stop; on "stops." (30.72 s) the rotor stops. s3 (31.76 s): on "2," (32.08 s) `PORTB = 0x02;`, the strip `00000010`; on "R-B-one" (33.28 s) RB1 and its wire light; on "close," (35.92 s) S3 and S2 shut; on "reverses," (37.12 s) the dots stream right to left through the motor; on "anticlockwise." (39.16 s) the rotor turns the other way, the arrow flipped.
- s4 (40.56 s): on "first" (41.92 s) a green caption: *a robot's first motion*; on "two" (43.20 s) the RB1 and RB0 lamps are ringed together; on "register." (44.08 s) the caption completes: *two bits in a register*.

---

## S5. The usual chips (~0.8 min) *[pp. 44–49]*

**S5.1: The usual chips**
- **8051:** introduced by Intel in 1980; 8-bit, CISC; still taught everywhere and still made by many companies.
- **PIC** (said "pick"): began at General Instrument in the 1970s, now made by Microchip; RISC, Harvard; lines from 8 to 32 bits; built-in PWM, analog inputs and serial ports.
- **AVR:** RISC, Harvard; best known as the ATmega chip inside the classic Arduino Uno.
- **ARM Cortex-M:** 32-bit, in chips like the STM32; most robot controllers built today.

*Voiceover (recorded, F15, 45.84 s; cues s1 3.76 · s2 13.52 · s3 30.48 · s4 37.68):*
> Four families of chips come up again and again. {s1} The eighty fifty-one, introduced by Intel in 1980: an 8-bit CISC chip that's still taught everywhere, and still made by many companies. {s2} PIC, pronounced "pick", a line that began at General Instrument in the 1970s and is now made by Microchip. RISC, Harvard, with lines from 8 to 32 bits, and built-in extras like PWM, analog inputs and serial ports. {s3} AVR, also RISC and Harvard, best known as the ATmega chip inside the classic Arduino Uno. {s4} And the 32-bit ARM Cortex-M family, in boards like the S-T-M thirty-two, which runs most robot controllers built today.

*Animation, slide S5-1 · The usual chips*
- On "families" (0.40 s) four empty card frames in a row, each with a ruler under it marked 8 · 16 · 32.
- **The device: four cards, each with a width gauge that fills to the chip's word size.** s1 (3.76 s): on "eighty" (4.00 s) the first card fills, *8051*; on "Intel" (6.08 s) *Intel*; on "1980:" (6.72 s) *1980*; on "8-bit" (8.08 s) its gauge fills to 8; on "CISC" (8.64 s) a chip tag *CISC*; on "everywhere," (10.32 s) *still taught*; on "companies." (12.32 s) *made by many*.
- s2 (13.52 s): on "PIC," (13.52 s) *PIC* (with *"pick"* small under it); on "General" (16.72 s) *General Instrument, 1970s*; on "Microchip." (20.00 s) an arrow to *Microchip*. On "RISC," (21.44 s) and "Harvard," (22.36 s) two tags; its gauge fills as a range, starting on "8" (23.76 s) and stretching to 32 on "32" (24.32 s). Three small tags drop in: on "PWM," (26.72 s) *PWM*, on "analog" (27.84 s) *ADC*, on "serial" (28.96 s) *serial*.
- s3 (30.48 s): on "AVR," (30.48 s) *AVR*, its gauge to 8; on "RISC" (32.00 s) and "Harvard," (32.56 s) two tags; on "ATmega" (34.08 s) *ATmega*; on "Arduino" (36.08 s) a tiny grey board outline under the card, *Arduino Uno*.
- s4 (37.68 s): on "32-bit" (38.20 s) the fourth card's gauge fills to 32; on "Cortex-M" (39.36 s) *ARM Cortex-M*; on "S-T-M" (41.76 s) *e.g. STM32*; on "robot" (44.20 s) a small rover outline under the card, *today's robots*.

---

## S6. Outro (~0.5 min)

**S6.1: Recap**
- A microcontroller is a whole computer on one chip: processor, memory, timers and pins.
- They differ in word size, how their memory is wired, and what their instructions are like.
- You write the program in C, compile it to machine code, and write it into flash, where it stays.
- Every pin is a bit in a register: programming a microcontroller means writing the bits that are its pins.

*Voiceover (recorded, F16, 28.80 s; cues s1 1.68 · s2 8.88 · s3 15.44 · s4 21.76 · s5 24.72):*
> So, in short. {s1} A microcontroller is a whole computer on one chip: processor, memory, timers and pins. {s2} They differ in how many bits they handle at once, how their memory is wired, and what their instructions are like. {s3} You write the program in C, compile it to machine code, and write it into flash, where it stays. {s4} And every pin is a bit in a register: {s5} programming a microcontroller means writing the bits that are its pins.

*Animation, slide S6-1 · Recap*
- On "short." (0.80 s) the city plan (recurring 1) fills the frame, dim. s1 (1.68 s): on "whole" (3.12 s) its wall brightens; districts relight as named, callbacks to S1-1: on "processor," (5.76 s) downtown; on "memory," (6.52 s) the archive and the market square; on "timers" (7.08 s) the clock tower; on "pins." (7.76 s) the gates.
- s2 (8.88 s): three small callback pictures set along the top as named: on "bits" (10.00 s) the eight lamps (callback S2-1); on "wired," (12.64 s) the two boom barriers lifting together (callback S2-2); on "instructions" (14.08 s) the junction signal (callback S2-3).
- s3 (15.44 s): on "C," (16.64 s) a small C card at the west gate; on "machine" (17.92 s) it turns into hex lines; on "flash," (19.76 s) they file into the archive, its rows filling (callback S3-1, without the effect); on "stays." (20.64 s) the archive holds lit, teal.
- **The device: the register laid over the city's gates.** s4 (21.76 s): on "pin" (22.32 s) the gates along the east wall outline; on "register:" (23.68 s) the register strip (recurring 2) drops onto the wall, each lamp settling over one gate. s5 (24.72 s): on "programming" (24.72 s) the strip's bits change to `00000101`, and the matching gates open as their lamps light; on "writing" (26.64 s) they change again, to `00000010`, the gates following. On "pins." (28.08 s) the green takeaway banner: *A microcontroller is a whole computer on one chip; programming it means writing the bits that are its pins.*

**S6.2: Title card**
- *Text in, light out.* The title over the chip.

*Voiceover (recorded, F17, 2.08 s; cues s1 1.12):*
> Text in, {s1} light out.

*Animation, slide S6-2 · Title card*
- **The device: the city at dusk, once more, lit from one gate (callback S0-1).** On "Text" (0.00 s) the city plan sits faint and dark, and a small line of C slides in through the west gate.
- s1 (1.12 s): on "light" (1.12 s) a warm lamp lights at the east gate and the districts light from west to east; on "out." (1.44 s) the title, *A Computer on a Chip*, sets over the city and holds to the scene's end.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (C2G/OUTLINE.md §4) and its checked values. Those that bear on what is shown:
1. **Eight bits give 256 values, 0–255.** The source says "255 numbers". The screen and voice say 256 (S2.1); 16 bits give 65,536; 32 bits give 4,294,967,296, "about 4.3 billion".
2. **The 32-bit example.** The source's "Intel/Atmel 251" (the 80C251 is not a 32-bit part) and "PIC3x" (the line is PIC32) are not used. The 32-bit example is ARM Cortex-M (S2.1, S5.1), with the STM32 named as one such chip.
3. **RISC.** The source's first sentence describes orthogonality, not RISC. The screen shows RISC as simple instructions of about one tick each, memory only by load and store, and CISC as richer instructions taking several ticks (S2.3). The cycles-per-instruction vs instructions-per-program contrast is the source's and is right. The tick count *6* for the CISC instruction is *for example*.
4. **Flash, not RAM.** The source says the program is uploaded to the microcontroller's RAM. It goes into flash, which is why it survives power-off (S1.1, S3.1, S6.1).
5. **Compiler, not debugger.** The source says the debugger lists errors on compilation; compile errors come from the compiler. Not shown on screen; the IDE is only named (S3.1).
6. **The 8051 listing is corrected** (S3.3, S3.4): the inner `for (j = 0; j < 1275; j++);` gets its empty body `;`; `main` and `while` are lower-case; `delay` is declared with the parameter it is defined with; `P1^0` has no stray space. The 1275 is a hand-tuned count for about 1 ms with an 11.0592 MHz crystal, so `delay(100)` is about 0.1 s.
7. **Data sizes.** The source's "data types on a 32-bit machine" table holds 8051 (Keil C51) sizes. The screen labels them *on a small 8-bit chip*: char 8, int 16, float 32, bit 1 (S3.2).
8. **8051 year:** Intel introduced the MCS-51 in **1980** (the source says 1981) (S5.1).
9. **PIC history:** PIC began at **General Instrument** in the mid-1970s, as a peripheral controller for its CP1600 CPU; Microchip took the line over around 1989. The source's "developed in 1993", the PDP story, "world's smallest" and the "GENIE range" are not used (S5.1).
10. **The PIC motor example needs a driver.** The pins cannot drive a motor directly; the screen draws a driver chip with an H-bridge between them (S4.1). The source's listing is mikroC syntax (`PORTB.F0`, `Delay_ms`); the screen shows the same three states in plain C as a *sketch*, `PORTB = 0x01 / 0x00 / 0x02` with `delay_ms(2000)`. Switch naming follows the series' H: RB0 closes S1 (top-left) and S4 (bottom-right); RB1 closes S3 (top-right) and S2 (bottom-left). Never both switches of one leg (not said in this video).
11. **The 8051 LED is active low.** It is wired from +5 V through a resistor into P1.0, so `led = 0` lights it (S3.4), as the recorded voice says; this suits the 8051's port pins, which sink current far better than they source it.
12. **Arduino pin 13** is bit 5 of PORTB (PB5) on the ATmega328P (checked against the Uno's pin mapping). S3.5 shows it, as the one detail added beyond the voice.
13. **2 KB of RAM** is the ATmega328P's SRAM; the 16 GB laptop is *for example*. 16 GB / 2 KB = 8,388,608, so "millions of times less" holds (S3.2).
14. **Harvard, "most microcontrollers".** PIC, AVR and the 8051 keep program and data memory apart; the larger ARM Cortex-M cores have separate instruction and data buses. The voice's "most" is kept.
15. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the board as land from a plane and the chip as a walled city (S0-1, S0-2, S1-1, S6-1, S6-2); the chalked RAM values and the ADC ticket `512` (S1-1); the suburbs and highways (S1-2); the street of numbered houses (S1-3); the vans and barriers (S2-2); the truck, cars and junction signal (S2-3); `blink.c` and the HEX records (S3-1); the city grid and zoned plots (S3-2); the roundabout (S3-3); the street-name plate (S3-5).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied the forms marked †; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| 8051 † | "eighty fifty-one" | F06, F11, F15 |
| 68HC12 † | "sixty-eight H-C twelve" | F06 |
| box 2A † | "box two-A" | F05 |
| 3F † | "three-F" | F05 |
| IDE † | "I-D-E" | F09 |
| HEX file † | "hex file" | F09 |
| 11.0592 MHz † | "eleven point oh five nine two megahertz" | F12 |
| 1275 † | "twelve seventy-five" | F12 |
| ATmega328P † | "ATmega three-twenty-eight P" | F13 |
| RB0, RB1 † | "R-B-zero", "R-B-one" | F14 |
| PIC † | "PIC, pronounced "pick"" | F15 |
| STM32 † | "S-T-M thirty-two" | F15 |
| `led = 0;`, `led = 1;` | "led equals zero", "led equals one" | F12 |
| `while (1)` | "while one" | F11 |
| `delay(100)` | "delay of 100" | F12 |
| 65,536 | "65,536" (read as sixty-five thousand five hundred and thirty-six) | F06 |
| P1.0 | "P1.0" (as written) | F11, F12 |
| CISC, RISC | "CISC", "RISC" (as written) | F08, F15 |
| `digitalWrite` | "digitalWrite" | F13 |

## Appendix C: Build plan

A Remotion project in `products/chip-to-grip/part3/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/every-time-round/video/` (the current Remotion kit): `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/lib.tsx`, `src/chrome.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`, `src/Root.tsx`, `src/index.ts`, `src/Board.tsx`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out `src/creusot.tsx` (the Creusot-specific code helper) and that video's `motifs.tsx` and `scenes/`. Recolour to this series' roles: controller blue, sensing amber, actuation lilac, flash teal, failure red, checked/takeaway green, analogies grey; text #ebe7e0; the LED glow #fff1c9. Write a small C code card (gutter bar, line highlight, ligatures off) in place of the Creusot one, and `motifs.tsx` for the recurring elements: the city plan (wall, gates with open/shut state keyed to a time, districts with a lit state, the archive's row fill), the register strip (8 lamps, label row, `value` and `lit` keyed to times, unfold to 16/32) and the H-bridge (four switches, current dots with a direction).
2. **Audio.** Copy `deck/audio/F01.mp3 … F17.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 17 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` (all empty here) and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F17`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'13.28s'`, the word's start as written in this outline); a helper `at('forgets', 13.28)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Heavy effects** (`@remotion/effects/<name>`, applied through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and region:
   - `zigzag` (S1-1, F03): the market-square district only, 13.28–14.40 s plus a short ease-out;
   - `lines` (S1-2, F04): masked to the three highway bands, 12.00–15.60 s;
   - `magnify` (S1-3, F05): a round lens on the street of houses, 9.28–12.80 s, its centre animated down the street to house `2A`;
   - `scanlines` (S3-1, F09): the archive block only, 23.92–26.00 s, with the write line drawn as plain DOM above it;
   - `pattern` (S3-2, F10): the frame outside the lone 2 KB block, 11.76 s to about 14.4 s;
   - `invert` (S3-4, F12): the ringed bit-lamp and LED pair only, 13.44–14.2 s.

   **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling: `lines` and `pattern` are generated, so render each on its own layer and mask it (to the highway bands; to everything but the 2 KB block); `magnify` needs its centre and radius animated from the frame; `zigzag` and `invert` act on their input, so wrap only the district or the lamp-and-LED pair in the canvas. Test each on a full-size still before building the scene round it.
5. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence, no series line, no product logos, every *illustration* / *for example* / *sketch* label present); then render to `out/a-computer-on-a-chip.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 10:30.
6. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**As built (storyboard, 2026-12-10).** All 17 scenes are in `video/src/scenes/s0–s6.tsx` with the shared drawings in `video/src/motifs.tsx`; the storyboard (`storyboard/remotion/index.html`, 77 stills) runs 10:41 with the kit's own tail and end hold. Deviations from the plan above:
- `zigzag` (F03) does not distort its input; it draws stripes. It is used masked to the market district's own shapes (a cropped copy of the city), as a burst of noise stripes over values that jitter, in the same window.
- `lines` (F04), `magnify` (F05), `scanlines` (F09), `pattern` (F10) and `invert` (F12) work as planned, each on a cropped copy or its own layer, gated to its window. `magnify` gets a plain lens ring drawn above it; `pattern` tiles one grey block, its scale clamped to at least 0.05.
- Times that aren't in the outline are frame offsets from an outline key (F03's stepping marker, F11's last roundabout visit), never new time keys.
- F04: as the two boards shrink side by side, the labels inside the microprocessor diagram fade out (they would fall below 24 px); the captions under the two pictures name them.
- F05: the house numbers along the street are texture (about 12 px); the one that matters is drawn large in the 2A house card.
- F08: the junction, houses and signal sit lower than sketched, under the `c = a × b` card; the *most modern microcontrollers* pill sits under the RISC card.
- F11: the roundabout's barred exit is drawn as a short road with a boom barrier and *no exit*.
- F13: the street-name plate drops over the PORTB strip, then hinges up and fades out to show it.

## Appendix D: Decisions

- **Title.** *A Computer on a Chip*, the old deck's title and the old outline's working title for this video.
- **Recorded lines that break a rule:** none. F02 ("This video opens that chip") refers only to this video. The voice names companies and products (Intel, General Instrument, Microchip, Arduino Uno, ATmega328P, STM32), no people, no source and no other video.
- **Recorded lines kept although loose (left as recorded):**
  - F15 says "in boards like the STM32": STM32 is a family of chips, not a board. The screen writes *e.g. STM32* under the ARM Cortex-M card, without the word "board".
  - F15's "which runs most robot controllers built today" and F06's "inside most modern robot controllers" are broad claims; the screen says only *today's robots*.
  - F07's "most microcontrollers are built this way" (Harvard) is kept; see Appendix A.14.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere; nothing says "video 3" or *From Chip to Grip*.
  - The old dashed zoom lines (F01) become a push-in over the board seen as land from the air, ending on the chip as a walled city; the old die diagram becomes that city plan, kept as recurring element 1.
  - The old three numbered road-map rows (F02) become a route drawn across the city with three pins.
  - The old glossary beside the die (F03) becomes districts lit and labelled as named, each showing its own job (the CPU's stepping marker, the archive's closed drawers, the market's chalked values, the clock tower, the weighbridge, the gates, the single-file lane).
  - The old split frame for microprocessor vs microcontroller (F04) becomes one board whose suburbs are drawn into one wall; no split screen.
  - The old memory column (F05) becomes a long street of numbered houses, found with a lens.
  - The old lamp rows (F06) become one strip that unfolds to 16 and 32 lamps; the old trucks on roads (F07) become vans at boom barriers; the old tick squares (F08) become a junction signal cycling once per tick.
  - The old pipeline conveyor (F09) is dropped (the conveyor is an earlier signature device); the steps are drawn in place round the laptop and the chip, ending in the archive's rows.
  - The old "16 GB vs 2 KB" squares (F10) become a city grid without end beside one block; the old two chip icons become a code line that won't seat in the other chip's slot.
  - The old four highlight bars (F11) are kept as brackets; `while (1)` becomes a roundabout with a barred exit.
  - The old lamp-and-LED pair (F12) is kept, with the active-low moment marked; the delay card becomes a bar of 1275 ticks copied 100 times.
  - The old Arduino board (F13) is a generic outline with no logo; the closing caption becomes a street-name plate lifted off PORTB bit 5.
  - F14 keeps the series' H (S1–S4 as in its convention) and adds the "too weak" wire the voice opens with.
  - The old four chip cards (F15) keep their facts and gain a width gauge each.
  - The old recap cards (F16) become callbacks drawn into the city, ending with the register laid over its gates.
- **Page numbers.** The brief gave book page N = PDF page N + 8; in this PDF the printed folios show book page 35 on PDF page 41 (Chapter 4's first page) and book page 50 on PDF page 56, so the offset here is +6. The page tags use the printed book numbers.
- **Heavy effects.** All six were allotted to this video; none is used elsewhere in it, and each sits where its meaning is the slide's idea: `zigzag` RAM losing power, `lines` the wiring between separate chips, `magnify` finding one address, `scanlines` writing flash row by row, `pattern` the sheer size of a laptop's memory, `invert` active low.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Book pages |
|---|---|---|---|
| F01 | S0.1 | 4.hook | p. 35 |
| F02 | S0.2 | 4.hook | — |
| F03 | S1.1 | 4.1 | pp. 35–36 |
| F04 | S1.2 | 4.1 | pp. 35–36 |
| F05 | S1.3 | 4.1 | p. 36 |
| F06 | S2.1 | 4.1.1 | pp. 36–37 |
| F07 | S2.2 | 4.1.1 | pp. 37–38 |
| F08 | S2.3 | 4.1.1 | p. 37 |
| F09 | S3.1 | 4.2 | pp. 38–39 |
| F10 | S3.2 | 4.2.2 | pp. 39–40 |
| F11 | S3.3 | 4.2.6 | pp. 40–44 |
| F12 | S3.4 | 4.2.6 | pp. 43–44, 46 |
| F13 | S3.5 | 4.4 | pp. 49–50 |
| F14 | S4.1 | 4.3.pic | pp. 48–49 |
| F15 | S5.1 | 4.3 | pp. 44–49 |
| F16 | S6.1 | recap | — |
| F17 | S6.2 | end | — |

Not used, as in the old outline: the AT89C51 pin diagram and programming hardware (USBasp, parallel programmers), the PIC pin diagram, the four PIC tiers, Keil µVision / MPLAB / PICkit by name, Proteus simulation, keywords and local variables, variables vs constants, the source's listings as printed.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (city plan, register strip, code card) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | flying in over a board seen as land at dusk; the chip's city lights coming on district by district | — |
| S0-2 | a route drawn across the city, a pin dropped at each of three stops | — |
| S1-1 | districts lit with their own jobs; a power cut shaking the market square's values to noise | `zigzag` |
| S1-2 | a downtown linked to suburbs by many-laned highways, then the suburbs drawn inside one wall | `lines` |
| S1-3 | a lens finding house 2A on a long street; a read in three road trips | `magnify` |
| S2-1 | a lamp strip with place values that doubles by unfolding to 16 and 32 | — |
| S2-2 | boom barriers lifting for one van at a time, then on two roads together | — |
| S2-3 | the clock as a junction signal; one long truck for several cycles vs four cars, one green each | — |
| S3-1 | text squeezed to bytes and HEX records; the archive written row by row; a power cycle it survives | `scanlines` |
| S3-2 | a city grid repeating to the edges beside one 2 KB block, zoned into fixed plots; a line that won't seat | `pattern` |
| S3-3 | `while (1)` as a roundabout with a barred exit; a side street that counts | — |
| S3-4 | bit and LED swapped for a moment (active low); current dots; a 1275-tick bar copied 100 times | `invert` |
| S3-5 | a street-name plate lifted off PORTB bit 5; a real-time 1000 ms bar | — |
| S4-1 | the current's route through the H set by two bits; the motor turning each way | — |
| S5-1 | four chip cards, each with a width gauge filling to its word size | — |
| S6-1 | callbacks into the city; the register laid over the gates, gates opening with their bits | — |
| S6-2 | the city lit from one gate to the other under the title (callback S0-1) | — |
