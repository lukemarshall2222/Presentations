// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Sense, Decide, Act";
export const SLUG = "sense-decide-act";
export const CHAPTERS = ["Cold open","What an embedded system is","Kinds, traits and where they live","What a robot is","The words for a robot body","Robots at work","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Three machines, one idea",
  "vo": "A washing machine. A pacemaker. A robot arm on a factory line. {s1} Open any of them up and you'll find the same thing: a small computer, built right into the machine. {s2} Each one does a single job, over and over, and does it on time. That kind of computer is called an embedded system. And a robot is what you get when you give one a body that moves."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "This video is about both halves of that sentence. {s1} First, what an embedded system is, what's inside one, and what makes it different from a laptop. {s2} Then, what turns one into a robot, with a little history along the way. {s3} And finally, the handful of words roboticists use to describe a robot's body. Almost everything in robotics is built on them."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Hardware plus software, for one job",
  "vo": "An embedded system is a computer built into a machine to do one specific job. {s1} It has two halves. The hardware: a processor, with memory, and connections to the outside world. {s2} And the software: a program, usually written in a language like C, compiled into machine code and loaded onto the chip. {s3} Together, they're built and programmed for one task, and nothing else."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "A laptop versus a microwave",
  "vo": "Compare that with a laptop. {s1} A laptop is general-purpose. Right now it might be playing a video, holding a document open and running a browser, all at once, and tomorrow you'll install something new. {s2} A microwave runs one program. Read the keypad, heat, count down, beep. It will run that same program for its whole life. {s3} That's the difference. A general-purpose computer is for anything. An embedded one is married to its job."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "The embedded loop",
  "vo": "Every embedded system runs the same basic loop. {s1} Read the inputs: a button press, a temperature, a sensor value. {s2} Decide: the processor runs its program, with memory to hold the code and the data. {s3} Act: drive the outputs, a motor, a light, a display. {s4} Then do it again, thousands of times a second, paced by a clock. Read, decide, act, repeat. A robot is built around exactly this loop."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Inside the box",
  "vo": "Open the box and you'll find a handful of parts. {s1} The processor, or CPU. Usually it's a microcontroller or a microprocessor, sometimes a digital signal processor. It runs the instructions. {s2} Memory, to hold the program and the data it's working on. {s3} Input and output ports. Some talk to other devices, like USB or a radio link. Others talk to people, through keys, lights and displays. {s4} And the support crew: a power supply to keep the voltage steady, and timers driven by a crystal clock, so the system can measure time and wait exactly as long as it needs to."
 },
 {
  "id": "F07",
  "ch": 1,
  "ti": "Memory and the off switch",
  "vo": "Memory comes in two kinds, and you can tell them apart the moment the power goes off. {s1} Volatile memory, RAM, forgets everything. Non-volatile memory, like ROM or flash, keeps it. That's why the program lives in flash: switch the machine back on and it's still there. {s2} RAM comes in two flavours. Static RAM holds each bit in a little loop of transistors: fast, but bulky. Dynamic RAM stores each bit as charge on a tiny capacitor that slowly leaks, so it has to be refreshed constantly. It's slower, but cheaper and denser. {s3} The non-volatile family grew up over the decades, from memory fixed at the factory, through chips you could erase with ultraviolet light or with electricity, to the flash in almost every device today."
 },
 {
  "id": "F08",
  "ch": 1,
  "ti": "The software layers",
  "vo": "The software side has layers too. {s1} Firmware is the low-level software that ships with the hardware and gets it running. On modern devices it can usually be updated. {s2} Some systems add a real-time operating system: a small operating system whose whole job is to make sure every task finishes before its deadline. {s3} On top sits the program for this one machine, written for its exact hardware. {s4} Developers write it in an integrated development environment: an editor to write the code, a compiler to turn it into machine code, and a debugger to step through it while it runs."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Word size grows",
  "vo": "Embedded systems go back to the 1960s, when a computer helped guide the Apollo spacecraft to the Moon. The first ones built on microprocessors, in the 1970s, handled just 4 bits at a time. {s1} Then 8, {s2} then 16, {s3} then 32, which is where most of the controllers inside robots sit today. {s4} And 64 bits in phones, where a whole system, with several processor cores, sits on a single chip. That number, the word size, is how much data the processor handles in one go."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Four kinds",
  "vo": "Embedded systems are also sorted by what they need to do. {s1} Stand-alone systems work by themselves, like a digital camera. {s2} Real-time systems must finish each task within a deadline. For a flight controller, an answer that comes late is a wrong answer. {s3} Networked systems share data over a network, like a home security system. {s4} Mobile systems run on batteries, like the phone in your pocket. {s5} A robot is usually all four at once. It works on its own, it must react in time, it often talks to a network, and it carries its own power."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Four traits that matter in a robot",
  "vo": "Four traits matter most when the embedded system is inside a robot. {s1} Real time: a pacemaker has to fire each beat on schedule, not roughly on schedule. {s2} Power: it also has to last for years on one small battery, so every bit of current counts. {s3} Size and weight: whatever you put on a drone, it has to lift. {s4} Reliability: a pump that delivers medicine can't crash. {s5} Add a few more, being specialised, working as part of a larger system, and coping with heat, cold and wind, and you have the designer's checklist."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "Everywhere, and where next",
  "vo": "Embedded systems are everywhere: at home, at work, in sports watches and hospitals, in cars, cash machines and security cameras. {s1} Three trends are pushing them further. The internet of things connects them, so billions of sensors produce big data, and better algorithms and faster chips turn that data into decisions on the device itself. Cyber-physical systems tie computing tightly to the physical world, as in remote surgery or space exploration. And context-aware systems sense their surroundings and adapt, like a smart speaker that knows who's talking. {s2} But the biggest step is a simple one. Put the loop inside a body that moves, and you have a robot."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Where the word comes from",
  "vo": "The word robot is about a century old. It comes from a 1921 play by the Czech writer Karel Chapek, called R-U-R, about factory-made workers who eventually rebel. {s1} The word came from the Czech robota, meaning forced labour, and it was Chapek's brother Josef who suggested it. {s2} Today the word means something more precise: a machine that senses its surroundings, decides what to do, and moves to do it."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "A century of milestones",
  "vo": "From there, the milestones come quickly. {s1} In 1942 the writer Isaac Asimov set out his Three Laws of Robotics. The first industrial robot, Unimate, was patented in the 1950s and went to work on a General Motors line in 1961, lifting hot metal out of die-casting machines. {s2} From 1966, Shakey, at the Stanford Research Institute, was the first mobile robot that could reason about its own actions. In 1985 a robot arm helped guide a needle during brain surgery. {s3} Honda's walking humanoid, ASIMO, arrived in 2000, and the Roomba vacuum in 2002. {s4} BigDog, a four-legged robot that kept its balance on rough ground, came in 2005. And in 2012 the Curiosity rover landed on Mars."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "The Three Laws, and why they stay fiction",
  "vo": "Asimov's laws are the most famous rules ever written for robots. {s1} One: a robot may not injure a human being or, through inaction, allow a human being to come to harm. {s2} Two: it must obey orders given by human beings, unless they conflict with the first law. {s3} Three: it must protect its own existence, unless that conflicts with the first two. {s4} But they're fiction, and nobody knows how to build them in. No sensor measures harm. A real robot only knows what its sensors tell it and what its program decides, which is exactly why sensing and control matter so much."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "A robot: the loop with a body",
  "vo": "In 1979 the Robot Institute of America wrote a formal definition: a reprogrammable, multi-functional manipulator, designed to move material, parts, tools or specialised devices through variable programmed motions, for a variety of tasks. {s1} Strip that down and a robot has four parts: sensors, a controller, actuators and a power supply. Sensors feed the controller, the controller drives the actuators, and power runs all three. {s2} It's the same read, decide, act loop as any embedded system. The difference is the body. Here the outputs move the machine itself, and that changes what the sensors see next. {s3} And today we expect more: a robot that learns and reacts, even in places it was never programmed for."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Links and joints",
  "vo": "Now the words for a robot's body. Take a simple arm. {s1} The rigid pieces are called links. {s2} The connections between them are joints. A joint lets one link move relative to the one before it. {s3} There are two basic kinds. A revolute joint rotates, like your elbow. {s4} A prismatic joint slides, like a drawer, or a telescope."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "End-effector and workspace",
  "vo": "Now look at the very end of the arm. {s1} The tool there is the end-effector: a gripper, a welding torch, a paint nozzle, whatever does the actual work. {s2} Swing the joints through all their positions, {s3} and the end-effector sweeps out a region. That region is the workspace: every place the robot can reach. Anything outside it, the robot simply cannot touch."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Position, orientation, pose, degrees of freedom",
  "vo": "To say where something is, you need its position: three numbers, x, y and z, measured along three axes. {s1} To say which way it's facing, you need its orientation: three more numbers, the angles it's turned about each axis. {s2} Position and orientation together are called its pose. {s3} And the number of independent ways something can move is its degrees of freedom. A point floating in space has three: it can slide along x, y and z. A solid object has six: three slides, and three turns."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Why arms have six joints",
  "vo": "A robot's degrees of freedom usually equal its number of joints. {s1} This arm has two joints, moving in a flat plane, so it has two degrees of freedom. It can put its hand on a point, but then it can't also choose which way the hand points. {s2} That's why so many industrial arms have six joints. A full pose takes six numbers, so with six joints the hand can reach a point and face any direction there, anywhere inside its workspace."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Kinematics, dynamics, and three more words",
  "vo": "Two words describe how a robot moves. {s1} Kinematics is motion without forces: where the joints are, where the hand goes, and how fast. {s2} Dynamics adds the forces and torques: how hard each motor has to push to make that motion happen, against gravity and the arm's own weight. {s3} And three more words to finish. An actuator is whatever makes a part move: electric, hydraulic or pneumatic. A sensor turns a physical quantity into an electrical signal. And a co-robot, or collaborative robot, is one designed to work right next to people."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Where robots work",
  "vo": "So where do robots work? {s1} Industrial robots came first. In factories, articulated arms weld, paint, assemble, and pick and place, over and over, in carefully controlled surroundings. In warehouses, mobile robots carry the goods, and there are more of them every year as online shopping grows. {s2} Service robots help people more directly: at home, cleaning floors or helping older people live independently; in hospitals, as surgical robots and prosthetic limbs; and in the military, defusing bombs and flying drones. {s3} Others entertain, like robot pets. Others explore, like the rovers on Mars. And some teach: kits that let students watch their code move something in the real world."
 },
 {
  "id": "F23",
  "ch": 6,
  "ti": "Recap",
  "vo": "So, in short. {s1} An embedded system is a small computer married to one job: read, decide, act, on time, for as long as the machine runs. {s2} A robot is that loop with a body: sensors in, a controller deciding, actuators moving. {s3} And a robot's body is described with a short list of words: links and joints, the end-effector and its workspace, its pose, and its degrees of freedom."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "Title card",
  "vo": "Sense. Decide. Act. {s1} And then do it all again."
 }
];
