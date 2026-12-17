// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Draw It Four Ways";
export const SLUG = "draw-it-four-ways";
export const CHAPTERS = ["Cold open","The board and its parts","Build it, or take it apart","The context diagram","The block diagram","The organigram","The layering diagram","Designing for change","Delegation","The driver interface","Adapters and stacked drivers","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Two small changes",
  "vo": "Here's a small device with a screen. It shows a picture and a line of text, and behind it sits its code: a pile of source files. A change arrives. The flash chip that stores the pictures is being replaced. Which files does that touch? This one, this one, and a few over there. Then a second change: every unit needs its own serial number. More files light up, some of them the same ones. Which code do they touch? If you can't answer that before you start typing, the code will answer it for you."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Four sketches first",
  "vo": "There's a better place to start: four quick sketches of the same system, each from a different side. A context diagram: the device and the world around it. A block diagram: the chips, the wires, and the code from the wires up. An organigram: who gives orders to whom. And a layering diagram: what sits on what, and how big each piece is. Then you can make each change land in one box, instead of everywhere. Sketch the system, then design it for change."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "The device, and what hangs off it",
  "vo": "First, the device. In the middle, a processor. On the left, a flash chip: cheap memory that stores the pictures and fonts. It talks over S-P-I, the Serial Peripheral Interface: a few wires, one bit at a time. Most processors can't run code from a chip like this, so it's just storage. On the right, the L-C-D screen, wired through a parallel interface: many wires switching at once. Below it, the backlight, on one wire carrying P-W-M: a pin switched on and off quickly. The more of the time it's on, the brighter the light. Your code lives inside the processor, and the code that talks to one piece of hardware is called a driver. This video is about arranging that code so the chips around it can change."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "Two ways in",
  "vo": "There are two ways into a system. The first is composition. You start from a blank page, with a goal and nothing in place. You work outward from the goal, box by box, and the blank page can feel huge. The second is decomposition. You start from a product that already exists, and break it into parts to see how it works inside. That's the usual case when you join a team: a close deadline, lots of code, and little documentation. Either way, you end up with the same sketches."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "Sketches, not documents",
  "vo": "These drawings are sketches, not documentation. Each one looks at the system from one side. Keep them rough enough that redrawing one is easy. Pencil and paper are fine. If a box is wrong, cross it out and draw it again. You may want two: a local one for your piece, and a global one for the whole product, to see where your piece fits. When a drawing gets too busy, bundle some boxes into one, and expand it on its own sheet. We'll start from the hardware and work up, because everything above depends on it. Top-down works too, and is often better. Either way, the exact part can wait. Assume some processor exists that does what you need."
 },
 {
  "id": "F06",
  "ch": 3,
  "ti": "A toy and its world",
  "vo": "The first sketch is the context diagram: how the system fits into the world. For a children's toy, the world is small: a child, and an adult nearby. The toy talks to them. And they talk to it through some activity buttons on its paws. That's the whole context diagram, and it's still worth drawing. Don't worry about what's inside the toy. Focus on who uses it, and what goes in and out."
 },
 {
  "id": "F07",
  "ch": 3,
  "ti": "A sensor in a network",
  "vo": "For a bigger system, the diagram reaches past the piece you're building. Take a device in a network of seismic sensors. Draw it as a box. It talks both ways with a server, and the server with other people's devices. Down from the device, an extra output: a local scientist, who can talk back. And from the server, one way only, an early warning to the emergency services. Nothing inside the boxes, not even yours. Just who talks to whom. Ask what problem it solves, and what goes in and out. In practice, it's the sketch you come back to when you've lost track of what the device is for."
 },
 {
  "id": "F08",
  "ch": 4,
  "ti": "From schematic to block diagram",
  "vo": "The block diagram starts with the physical parts. Think in objects: each chip is one, and each set of wires is another. Here's what the hardware designer draws: a flash chip on the processor, with four signals: chip select, a clock, and data each way. A hardware block diagram simplifies that: flash, a line labelled S-P-I, and the processor. The software block diagram makes one change. S-P-I moves inside the processor, because that's code you'll write. For now it mirrors the hardware. It won't for long."
 },
 {
  "id": "F09",
  "ch": 4,
  "ti": "Keep the bus apart from the chip",
  "vo": "Start with the flash chip and its S-P-I box. Then add a flash driver, for the code that knows this particular chip. S-P-I is the bus. The flash driver is the chip. Keep them apart. Why? Because a bus can be shared. Put a second chip on the same lines, and it runs into the same S-P-I box. The diagram warns you: one resource, two users. Who goes first, and is it fast enough? Here, only the flash is on S-P-I, so the second chip goes away. And keep details out: each box gets a summary short enough to fit inside it."
 },
 {
  "id": "F10",
  "ch": 4,
  "ti": "Up to what the product does",
  "vo": "Now add what the product does. The flash holds pictures for the screen. So inside go boxes for images, and for text and fonts. Some graphics are generated on the fly. A tall rendering box pulls them together into a screen buffer. The screen needs a parallel L-C-D driver, and the backlight a box of its own, over P-W-M out. Outside, the L-C-D and backlight hang off their drivers, and the flash shows what it holds: a version, image data and font data. Too many boxes is better than too few. You can merge them later. Aim for everything from the wires up to what the product does."
 },
 {
  "id": "F11",
  "ch": 4,
  "ti": "Inheriting code",
  "vo": "What if the code already exists? List the source files, or the directories if there are too many. Someone decided these were modules, so each becomes a box. Placing them, and working out what touches what, is the puzzle. The file and directory names are someone's idea of the modules. Start there."
 },
 {
  "id": "F12",
  "ch": 5,
  "ti": "The organigram",
  "vo": "The third sketch is the organigram. It looks like an organisation chart, so read it as one. Main sits at the top, the boss, with the features under it: display, sensor and logging. The display hands its work to rendering. Rendering runs text and fonts, images, generated graphics, the L-C-D and the backlight. Under them, the pieces they use. Text and images both use the flash, which uses S-P-I. The L-C-D uses the parallel interface, the backlight P-W-M out. Orders go down. Answers come back up, and so do errors, especially when something goes wrong."
 },
 {
  "id": "F13",
  "ch": 5,
  "ti": "One boss, two workers",
  "vo": "Look at the flash. Two lines come into it, from text and fonts, and from images. Sharing is often necessary, but it's a red flag. Two users can contend for one resource, so you must make sure it's free when each one asks. Here, though, both users have the same boss: rendering. Rendering can make sure only one of them asks at a time. One boss decides who goes first."
 },
 {
  "id": "F14",
  "ch": 5,
  "ti": "Pause: two bosses",
  "vo": "Now a new requirement. Every unit gets a serial number, written at the factory and reported on request. A new memory chip would add cost, board space and code. The flash has room, so the number goes there. Logging gets a new box: print serial number. It needs the flash. Which box now answers to two bosses? The flash, and the S-P-I under it. Rendering keeps text and images in line, but it doesn't manage logging. Two bosses, and nobody in charge of both."
 },
 {
  "id": "F15",
  "ch": 5,
  "ti": "A collision, and a flag",
  "vo": "Here's how it goes wrong. Say images are used in an interrupt, or the two run in separate threads. Print serial number is halfway through a read when images grabs the flash. The reads collide, and one gets corrupted data. Here a simple flag fixes it: a marker for who owns the flash right now. But every rule like 'A and B, but watch out for C' makes the system less robust, and it's hard to write down. Every shared box deserves a second thought. Inheriting code? Step through it from main in a debugger, and draw who calls whom."
 },
 {
  "id": "F16",
  "ch": 6,
  "ti": "Layers, built from the bottom",
  "vo": "The last sketch is the layering diagram. Each box is drawn at its estimated size, and size means how hard it is to build. Start at the bottom, with what goes off the processor: S-P-I, the parallel I-O, and P-W-M out. The flash sits on S-P-I, and its users land on it: the serial number, text and fonts, and images. Each box should touch everything it uses, so the flash stretches under all three. The L-C-D sits on the parallel I-O, the backlight on P-W-M out. Generated graphics joins the row, with nothing below it. And logging lands on the serial number."
 },
 {
  "id": "F17",
  "ch": 6,
  "ti": "The sneaky part",
  "vo": "Now rendering. It starts small. Moving pixels from the flash to the screen is easy. But it has to reach text and fonts, images, generated graphics, the L-C-D and the backlight, so it stretches across. That's the sneaky part. A box that many things touch has to be big, and big means complicated. Each job is simple. Coordinating them isn't. On a real project, rendering became a large module, and then two."
 },
 {
  "id": "F18",
  "ch": 6,
  "ti": "Pause: what can fold?",
  "vo": "Here's the finished layering diagram. Which low-level boxes have exactly one user, and could fold into the box above? The parallel I-O only touches the L-C-D, and P-W-M out only touches the backlight. Each pair can become one module. S-P-I has one user too, but keep it. The flash chip is the part most likely to change, and other chips on the same bus would share S-P-I."
 },
 {
  "id": "F19",
  "ch": 6,
  "ti": "Sideways, and splitting",
  "vo": "Read the diagram sideways, too. Text and fonts and images touch the same things: rendering above, the flash below. Maybe they're one module. And when several modules reach for one lower box, think about splitting it. The flash has three users and two bosses. So give the serial number its own small flash driver. It reads the number once at start-up, and the display keeps the flash to itself. A good design saves time and money, in building and in maintenance."
 },
 {
  "id": "F20",
  "ch": 7,
  "ti": "What will change?",
  "vo": "With the drawings done, ask one question before designing any interface: what is going to change? The flash chip probably will. So might the L-C-D. So might the image data, the font data, and how they're stored. Some things are safe bets. The device needs a display, flash is the best way to feed it pictures, and many flash chips speak S-P-I. The exact chip isn't a safe bet. Harden the design against the changes you can see coming."
 },
 {
  "id": "F21",
  "ch": 7,
  "ti": "The idea of a flash chip",
  "vo": "Draw each box as the idea of the thing, not one particular part. The flash box isn't this exact chip. It's a flash chip: it stores bytes and gives them back. Then a different chip is a swap, not a rewrite. That's encapsulation: interfaces that don't depend on what's behind them. Four places to look. A box used by only one other box. If they change together, combine them. If not, don't. Boxes always used together. Put one interface over them: a hardware abstraction layer. Boxes tangled up with each other: break them apart, or group them. And neighbours whose interface fits in a few sentences. That's a good place for an interface, for reuse and testing."
 },
 {
  "id": "F22",
  "ch": 7,
  "ti": "Hide it, or make a mess",
  "vo": "In this device, the L-C-D uses the parallel interface, and nothing else does. So hide the parallel interface inside the L-C-D module. Everything else sees one L-C-D interface. Now take rendering away. Fonts, images, the L-C-D and the backlight reach for each other, and you get a tangle. Put rendering back, and the tangle becomes four clean lines. A cleaner drawing and cleaner code are the same thing."
 },
 {
  "id": "F23",
  "ch": 8,
  "ti": "Hand off a whole branch",
  "vo": "The diagrams also help you split the work. Don't hand off just the chores: write my test code, do my documentation, fold my laundry. That drives good people away. Hand off a whole box, or a whole branch, like the display and everything under it. Then try describing where it connects to the rest. If you can't in a few sentences, you've learned something about your design. Sometimes a simple flag for who owns a resource, a semaphore, is enough to start."
 },
 {
  "id": "F24",
  "ch": 8,
  "ti": "Build a wall, with one gate",
  "vo": "Now assume your helper's code is a little bit wrong, and protect yours from it. Picture a wall between the modules, with one narrow gate. What's the least data that has to cross? Would moving a box to one side cut it down? And how can it be stored so it stays safe? The flash sits at the border, so it carries its owner flag: a semaphore. No helpers? Do the thought experiment anyway. It finds the places where a simple interface fits."
 },
 {
  "id": "F25",
  "ch": 9,
  "ti": "Down, up, yo-yo",
  "vo": "So far, the design went top-down. Top-down means thinking about what you want, and digging into what you need. Bottom-up means building what you can from what you have. Real designs go both ways: yo-yo design. Now let's come up from the bottom, from the modules that talk to hardware: the drivers."
 },
 {
  "id": "F26",
  "ch": 9,
  "ti": "Five calls",
  "vo": "Many embedded drivers copy one shape: the POZZ-ix device interface from Unix. It fits almost any device. Open gets the driver ready. It's often called in-it. Close cleans up. Read takes data in. Write sends data out. And I-O-control covers everything else. It's popular, but it has little structure. Think of it as the junk drawer: useful, and easy to abuse."
 },
 {
  "id": "F27",
  "ch": 9,
  "ti": "Unix shape, no Unix",
  "vo": "In Unix, a driver lives in the kernel. Open takes the device's path and returns a file descriptor: a number that stands for the device. Read, write, I-O-control and close all take that number. With no operating system, keep the shape and drop the descriptor. The spelling varies: an object, a prefix, or camel case. A control can be its own function, or a code passed to one I-O-control function. Either way, readers know what to expect. Unix drivers sometimes add select or poll, to wait for the device to change, and M-map, to share memory with the caller. And if your device doesn't fit the shape, don't force it."
 },
 {
  "id": "F28",
  "ch": 10,
  "ti": "Every driver is an adapter",
  "vo": "Why does a common driver shape matter? Hardware hands you an awkward shape. S-P-I looks like this, and I-squared-C like that. They're the adaptees. A driver fits that shape on one side, and offers a clean, standard one on the other: open, close, read, write, I-O-control. The client can't tell them apart. That's the adapter pattern, or wrapper: it turns an interface into one that's easier to use, and it often hides an ugly A-P-I, or one that keeps changing. Every driver is an adapter."
 },
 {
  "id": "F29",
  "ch": 10,
  "ti": "Drivers stack",
  "vo": "Drivers stack. The display uses the flash, the flash uses S-P-I, and each joint is the same five calls. Open the display, and it starts its own pieces, like rendering. They open the flash, and the flash opens S-P-I. Three adapters deep. Ideally, you could move to a new platform and rework only the bottom."
 },
 {
  "id": "F30",
  "ch": 10,
  "ti": "The price of layers",
  "vo": "Layers aren't free. Each adapter is more code, and may cost memory and a little delay. In return, the code is simpler, and easier to maintain, test, and move. Unless you're very short on resources, that's a good trade. With a consistent interface at each level, the code above is nearly immune to change."
 },
 {
  "id": "F31",
  "ch": 10,
  "ti": "Pause: a new memory chip",
  "vo": "Let's test that. The S-P-I flash is replaced by an I-squared-C E-E-prom: a different bus, and a different memory. Which layers have to change? Only the bottom two. S-P-I becomes I-squared-C, and the flash driver becomes an E-E-prom driver, with the same five calls on top. The display talks to open, read and write, and those didn't change. At most, its flash calls get renamed. That's the payoff of everything in this video."
 },
 {
  "id": "F32",
  "ch": 11,
  "ti": "Four sketches, two changes",
  "vo": "So, four sketches. Context: who and what the device talks to. Block: the chips, the wires, and the code from the wires up. Organigram: who tells whom what to do. Watch for two bosses. Layering: size is complexity, and boxes that only touch each other can merge. Ask what will change, and hide it in one box. Every driver is an adapter. Back to the two changes. The new flash chip stops at the flash drivers. The serial number stops at its own small boxes. Same two changes. This time, you know exactly where they land."
 }
];
