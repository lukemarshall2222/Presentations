# From Chip to Grip *(working title)*
### How a robot senses, thinks and moves: embedded systems, sensors and motors, microcontrollers, frames, kinematics, dynamics and control, and the student-built robots that put them together
*An outline for a presentation of the whole of N. M. Kakoty, R. Goswami and R. Vinjamuri, Introduction to Embedded Systems and Robotics: A Practical Guide (Springer, 2024): 8 chapters, book pp. 1–118 (PDF pp. 9–126).*

This is one outline for the whole book. It may be split into several videos later; the split points are suggested in § 9, not fixed.

The format is the same as the earlier explainers: an animated reveal.js deck with ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video assumes no other video in the series.
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "Chapter 3", "Section", "Figure 4.x", "Table", "Example" or "equation". Section tags like *[§1.3]* are production notes only.
- **The source's teaching frame.** The source is built around "ABC": *Acquire* the basics, *Build* circuits and subsystems, *Create* solutions. The video uses the idea without the label: each part ends with something built.
- **Facts are checked, not copied.** Where the source has a date, a name or a number that is wrong or doubtful, the outline says so under **Check** and the video uses the corrected fact (or leaves it out).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 87 min as one piece (≈ 145 frames), across 8 parts; see § 9 for the per-part estimates and the suggested split into six videos of 11–19 min. |
| **Assumed audience** | A technically curious viewer: a first- or second-year engineering or CS student, or a maker, who has written a little code and seen a circuit, but has not built a robot. Matrices and derivatives are used from the coordinate-frame part onward and are recapped when they first appear. |
| **Thesis** | A robot is an embedded system with a body. A small computer reads sensors, decides, and drives actuators, over and over, in real time. Everything else is the detail of that loop: what the parts are, how the computer is programmed, how the body's position is described, how the motion is computed, and how the loop is closed so the body does what was asked. |
| **One-line answer** | Sense, decide, act, again, fast enough to matter. |

---

## 1. What an embedded system is *[§1, book pp. 1–10]*

**What the source covers:**
- **Definition** *[§1.1]:* an embedded system is hardware plus software, a programmable electronic or electro-mechanical system designed to do one specific task. The program is written in a high-level language, compiled to machine code and uploaded to the hardware. It differs from a general-purpose computer, which runs many tasks at once. Examples: digital camera, washing machine, microwave, MP3 player, printer.
- **Four generations** *[§1.2.1]:*
  1. 8-bit microprocessors / 4-bit microcontrollers (the 8085, motor control units, machine-language programming);
  2. 16-bit microprocessors / 8–16-bit microcontrollers (e.g. SCADA systems);
  3. 32-bit processors / 16-bit microcontrollers (DSPs, ASICs, Pentium);
  4. 64-bit processors / 32-bit microcontrollers (systems on chip, multi-core, smartphones).
- **Four kinds by function** *[§1.2.2]:*
  - **stand-alone** (camera, microwave; an engine control unit is the counter-example, since it talks to the gearbox and ABS units);
  - **real-time** (flight control, missile guidance; a washing machine is not real-time in this sense);
  - **networked** (a home security system on a LAN);
  - **mobile** (smartphone, camera).
- **Components** *[§1.3]:* hardware, software, and a real-time operating system (RTOS). Their job is to read input, process it, and produce output that changes the world.
  - **CPU:** a microcontroller or microprocessor; alternatively a DSP, CISC, RISC or ARM processor.
  - **Memory:**
    - non-volatile ROM: PROM, EPROM, EEPROM, flash;
    - volatile RAM: SRAM, where a bit is held as a voltage, and DRAM, where it is held as a charge and must be refreshed, so it is slower and cheaper;
    - SSDs.
  - **I/O ports:** communication ports (USB, printer, RF, infrared) and user-interface ports (keys, switches, buzzers, lights, displays).
  - Also power supply, timers and counters. The delay a timer gives depends on the clock / crystal frequency.
  - **Software** *[§1.3.2]:* embedded software is reprogrammable and written for its hardware. Firmware is described as not reprogrammable, with embedded software running on top of it. Tools: editor, compiler, assembler, debugger, simulator, usually inside one IDE. Languages: embedded C/C++, Python, JavaScript, assembly.
- **Eight characteristics** *[§1.4]*, each with an example:
  - specialized operation (glucose meter);
  - real time (pacemaker);
  - distributed (an ATM is several cooperating units);
  - small size and weight (phone);
  - built on a microcontroller or microprocessor (washing machine);
  - power management (a pacemaker battery lasts 6–7 years);
  - adaptability to harsh environments (rescue drone in wind);
  - reliability (drug-delivery pump).
- **Applications** *[§1.5]:* home, workplace, sports, healthcare, entertainment, e-commerce, travel (cruise control, engine control, avionics) and security.
- **Futures** *[§1.6]:*
  - **IoT** as "ABC": Algorithms, Big data, Computational power. This is a different ABC from the Acquire–Build–Create teaching frame.
  - **Cyber-physical systems:** remote surgery, space exploration.
  - **Context-aware systems:** smart speakers, context-aware power management.
- **Link to robotics** *[§1.7]:* industrial pick-and-place robots, now controllable remotely through IoT; tele-surgery (da Vinci today needs the surgeon in the room); a humanoid that reads facial expressions.

**Check (do not copy into the video unchecked):**
- "Embedded systems introduced in 1970": the usual first example is the Apollo Guidance Computer (1960s), and the source itself says the field has developed "since 1960". Say "since the 1960s", or drop the date.
- **Firmware "cannot be reprogrammed":** most firmware today is flash and is updated routinely. In the video, firmware is the low-level software that ships with the hardware, often updatable.
- **SRAM "voltage" vs DRAM "charge":** the version for the video is that SRAM holds a bit in a latch of transistors, and DRAM holds it as charge on a capacitor that leaks and must be refreshed. The source's conclusion (DRAM is slower and cheaper) stands.
- **The generation list mixes processor examples** (Pentium is not an embedded part). Treat it as a rough timeline of word size, not a taxonomy.
- **RTOS** is named as a third component, but the source never explains it. If the video names it, it needs one sentence of its own: a small operating system that guarantees tasks run by their deadlines.
- **The humanoid citizen** is Sophia (Hanson Robotics), 2017. Keep the person and the product unnamed and undrawn, or name it in the voiceover only.

**How it plays in the video:**
- **Hook:** a washing machine, a pacemaker and a robot arm sit side by side. What do they have in common? Each holds a small computer that does one job, forever, on time.
- **The one picture to build:** the **embedded loop**. Inputs (sensors, buttons) go into a CPU with memory, which drives outputs (motors, lights, displays), and the whole loop runs on a clock. Every later part hangs on this diagram.
- **Contrast beat:** a laptop juggles many programs; a microwave runs one program forever. The source uses this same "one specific task" contrast.
- **Memory in one frame:** a power switch flips off; ROM/flash keeps its contents, and RAM empties.
- **Characteristics:** keep four of the eight, the ones that matter for robots: real time, power, size/weight, reliability. Each gets one example icon. The other four go in one quick montage frame at most.
- **Classifications:** the generations become a 5-second "word size grows: 4 → 8 → 16 → 32 → 64 bits" bar. The four functional kinds are one sorting frame (stand-alone, real-time, networked, mobile), with a robot shown to be all four at once.
- **Applications and futures:** one fast montage, ending on the bridge line: *put this loop inside a body that moves, and you have a robot.*
- **Takeaway banner:** *An embedded system is a small computer married to one job: read, decide, act, on time.*

**Terms introduced:** embedded system, microcontroller vs microprocessor, firmware, RTOS, volatile / non-volatile memory, real-time, IoT, cyber-physical system.

---

## 2. What a robot is *[§2, book pp. 11–17]*

**What the source covers:**
- **History** *[§2.1, timeline figure]:*
  - Leonardo's mechanical knight sketches (1495);
  - Čapek's play *R.U.R.* and the word "robot", from Czech *robota*, forced labour (1921);
  - Asimov's Three Laws (1942);
  - Devol and Engelberger's Unimate, the first industrial robot, which did die-casting and spot welding at General Motors;
  - SRI's Shakey, the first mobile robot (1966);
  - the first robot-assisted surgery, on a PUMA 560 arm (1985);
  - NASA's autonomous Deep Space 1 (1998);
  - Honda's ASIMO (2000);
  - Canadarm2, and Global Hawk's autonomous flight (2001);
  - the Roomba (2002);
  - Cornell's self-replicating robot and Boston Dynamics' BigDog (2005);
  - Tomy's i-SOBOT (2007);
  - Robonaut 2 (dated 2014 in the source);
  - Sophia's citizenship (2017);
  - nanorobots from semiconductor technology at Penn (2019).
- **Laws** *[§2.2]:* Asimov's three laws, quoted. The source notes there is no automatic way to implement them.
- **Definitions** *[§2.3]:*
  - Robot Institute of America (1979): a robot is "a reprogrammable, multi-functional manipulator designed to move material, parts, tools, or specialized devices through variable programmed motions for performing a variety of tasks".
  - Today, intelligence (learning, reacting in unknown environments) is the most sought-after trait.
  - **Basic components** *[Fig. 2.2]:* sensor ↔ controller → actuator, all fed by a power supply.
  - **Robotics** is the interdisciplinary science of robots; the people who do it are roboticists.
- **Core vocabulary** *[§2.3]:* this list is the backbone of everything later.
  - **Position:** three translational coordinates of a point P in {X, Y, Z}.
  - **Orientation:** angles α, β, γ to the axes.
  - **Pose:** position plus orientation.
  - **Degrees of freedom:** the number of independent ways an object can translate and rotate. A point in free space has 3; a rigid body has 6 (3 translations + 3 rotations).
  - **Link:** a rigid piece. **Joint:** what lets one link move relative to another; **revolute** (rotates) or **prismatic** (slides).
  - **End-effector:** the gripper or tool at the end.
  - **Workspace:** the volume the end-effector can reach.
  - **Kinematics:** motion without forces. **Dynamics:** forces and torques and the motion they cause.
  - **Actuator:** changes the pose of parts of the robot; electric, hydraulic or pneumatic.
  - **Sensor:** turns a physical quantity into an electrical one.
  - **Co-robot:** works close to people, in a shared space.
- **Applications** *[§2.4]:*
  - **industrial:**
    - manufacturing arms that weld, paint, assemble and pick-and-place (KUKA);
    - logistics: mobile warehouse robots;
  - **service:**
    - domestic (floor cleaners, elder assistance);
    - medical (da Vinci; prosthetic limbs as rehabilitation robots);
    - military (bomb disposal, drones, underwater vehicles);
    - entertainment (Aibo, QRIO, RoboSapien);
    - space (Curiosity, Robonaut);
    - educational (Lego Mindstorms, VEX, Thymio; the simulators RoboAnalyzer and GraspIt!; teaching robots ABii, NAO, EMYS).

**Check:**
- **Unimate dates disagree in the source:**
  - the preface gives 1950;
  - the text says it was "designed and patented in 1954" and that the company started in 1958;
  - the timeline says it was patented in 1956.

  The facts: Devol filed the patent in 1954, granted 1961. Devol and Engelberger founded Unimation in 1956. The first Unimate went to work at GM in 1961. Video: *"patented in the 1950s, at work on a General Motors line by 1961."*
- **Robonaut 2** launched to the ISS in February 2011, not 2014.
- The word "robot" was suggested to Karel Čapek by his brother **Josef**. The play premiered in 1921. "Čapek coined" is the usual shorthand and is fine to keep.
- **"Nanorobots at Penn, 2019":** the well-known work is the Penn/Cornell microscopic robots made with semiconductor processes, published in 2020 (*Nature*). Say "microscopic robots built like computer chips (around 2020)", or drop the item.
- **Global Hawk 2001:** this was its autonomous flight across the Pacific to Australia, not its first autonomous flight. The video says "flew itself across the Pacific", or drops it.
- **i-SOBOT** is by **Tomy** (the source's "TONY" is a typo).
- Asimov's laws appeared in **"Runaround" (1942)**. Fine as given.

**How it plays in the video:**
- **Hook:** "robot" first meant *forced labour*, a word from a 1921 play about machines that rebel. A century later it means a machine that senses, decides and moves.
- **Timeline:** one winding road with about 8 milestones, not 18. They are R.U.R. (1921), Asimov (1942), Unimate (1961), Shakey (1966), the PUMA surgery (1985), ASIMO (2000), Roomba (2002), BigDog (2005), and Curiosity (2012, from the applications list). Each is a flat icon; names are spoken, never drawn as products.
- **Asimov's laws:** three stacked cards, then the honest twist: these are fiction. No robot can check "do not harm a human" by itself, because no sensor reads "harm". This sets up why sensing, and later control, matter.
- **The robot block diagram** *[Fig. 2.2]* is drawn as the embedded loop from part 1, with a body attached. Sensor → controller → actuator, power feeding all three. **This is the spine of the whole video:** each later part zooms into one box of it.
- **Vocabulary through one arm:** a two-link arm on screen builds the terms in order: link, joint (revolute rotates, prismatic slides), end-effector, workspace (sweep the reach to shade it). Then DoF:
  - a dot in space slides 3 ways (3 DoF);
  - a box also turns 3 ways (6 DoF);
  - so position (3) + orientation (3) = pose.
- **Kinematics vs dynamics:** one split frame. The same arm moving, with and without force arrows: "where it goes" vs "what it takes to get there".
- **Applications:** a two-branch sorting tree, industrial and service, with icons dropping onto leaves. Keep KUKA, da Vinci and Curiosity as spoken names only.
- **Takeaway banner:** *A robot is the embedded loop with a body: sensors in, controller deciding, actuators moving, and its pose is what all the maths is about.*

**Terms introduced:** robot (RIA definition), robotics, position, orientation, pose, degree of freedom, link, joint (revolute, prismatic), end-effector, workspace, kinematics, dynamics, actuator, sensor, co-robot.

---

## 3. Senses and muscles: sensors, actuators and the circuits between *[§3, book pp. 19–33]*

**What the source covers:**
- **Opening analogy:** you touch a hot plate. Skin = sensor, brain = controller, hand = actuator. Humans have five senses, each tuned to one kind of energy.
- **Sensor basics** *[§3.1]:* a sensor turns a physical quantity (pressure, temperature, light, sound, touch) into an electrical signal, analog or digital, and feeds it to the controller.
- **Proprioceptive vs exteroceptive** *[§3.2]:*
  - proprioceptive sensors read the robot itself (encoder for motor speed, potentiometer for joint angle, current sensor for battery state);
  - exteroceptive sensors read the world (IR or ultrasonic for obstacles, gas, fingertip pressure on a prosthetic hand).
- **How sensors work** *[§3.3]:* the quantity measured is the **measurand**. Most sensors turn it into a change in **resistance, capacitance or inductance**, and are made by semiconductor processes or micro-machining (MEMS).
- **Sixteen sensors** *[§3.3.1–16]*, each with its principle and a robot use:
  - **Infrared**, two kinds:
    - *active*: an LED and a receiver; the beam bounces off a nearby object; used for obstacle detection;
    - *passive* (PIR): two pyroelectric elements compare IR levels, so a moving warm body triggers it; used to detect people.
  - **Ultrasonic:** sends out a ping and hears the echo, so it measures distance; it works in the dark.
  - **Light:** an LDR or a photovoltaic cell.
  - **Colour:** its output frequency tracks colour intensity; used in colour-sorting robots.
  - **Rotary encoder:** shaft angle and speed, used as feedback for position and speed control.
  - **MEMS accelerometer:** static and dynamic acceleration, and tilt.
  - **Touch:** capacitive; used in prosthetic hands and grippers.
  - **Pressure:** piezo-resistive.
  - **Thermal:** LM35, TMP36 and similar.
  - **GPS position:** e.g. the Neo-6M module.
  - **Magnetic / compass:** e.g. the KMZ51, read through a bridge circuit.
  - **"Emotion" / face sensor:** e.g. the Omron B5T HVC.
  - **Sound:** a microphone plus an amplifier; clap-controlled robots, speech.
  - **Water flow:** a rotor and a Hall sensor give one pulse per turn (YF-S201). **Rain drop:** a resistance change.
  - **Gas:** a heated element whose resistance changes (the MQ series).
  - **Biosensors:** a biological membrane reacts with an analyte, and a transducer reads the change; used in assistive robots and human–machine interfaces.
- **Performance characteristics** *[§3.4]:*
  - **accuracy:** how close to the true value;
  - **precision:** how close repeated readings are to each other (100.2, 100.3, 100.2 kPa);
  - **resolution:** the smallest change that can be detected (0.01 kPa);
  - **sensitivity:** how much the output changes per unit of input;
  - **linearity:** the largest deviation from the ideal straight line;
  - **repeatability** and **reproducibility**;
  - **range**;
  - **response time:** time to reach, say, 95% of the final value after a step;
  - **saturation:** the output pinned at the end of the range.
- **Actuators** *[§3.5–3.6]:* "the muscles of a robot". They turn energy into force or torque and are electric, pneumatic or hydraulic. They drive joints directly or through gears, chains, wires, tapes or ball screws.
  - **Rotational** actuators are specified by torque and speed: AC, DC, servo and stepper motors.
  - **Linear** actuators are specified by stroke (minimum to maximum distance), force and speed: DC linear actuators, solenoids, muscle wire, pneumatic and hydraulic cylinders.
- **Seven actuators** *[§3.7]:*
  - **AC motor:** a rotating stator field induces current in the rotor, which produces torque; the three-phase induction motor; high-torque industrial use.
  - **DC motor:** a current-carrying conductor in a magnetic field feels a force; drives wheels; the shaft angle is read by an encoder or potentiometer.
  - **Servo:** a DC motor, gears, a driver and a position sensor in one box, with three wires (power, ground, control); it moves to a commanded angle and holds it.
  - **Stepper:** stator coils energized in sequence pull a magnet rotor round in fixed steps.
  - **DC linear actuator:** a motor, gears and a lead screw, with the screw as an inclined plane; a linear potentiometer gives position feedback; used for lifting and tilting.
  - **Pneumatic:** compressed air drives a piston, for linear or rotary motion.
  - **Hydraulic:** pressurized oil drives a piston, for the largest forces.
- **Circuits** *[§3.8]:*
  - **power supply:** converts the source (grid, battery, fuel cell, solar) to the voltage and current each part needs;
  - **H-bridge:** four switches (transistors or MOSFETs) with the motor in the middle. Closing opposite pairs reverses the current, so the motor reverses; switching timing sets the speed;
  - **amplifier / buffer:** boosts a weak signal's voltage or current (e.g. a microphone's).

**Check:**
- **PIR physics:** the source pairs the correct pyroelectric description with a paragraph and figure about electron–hole recombination in a P–N junction. That second account describes a photodiode, not a PIR sensor. Video: a PIR sensor holds a pyroelectric crystal that produces a small charge when its temperature changes; two elements wired against each other cancel steady warmth and respond to motion.
- **DC motor "principle of electromagnetic induction":** what the source describes is the motor effect, the force on a current in a field (**Lorentz force**; the source spells it "Lorenz"). Induction is the generator principle (and is how the AC induction motor's rotor gets its current). Say "a current in a magnetic field feels a push".
- **Servo:**
  - A hobby servo has a potentiometer, not an encoder that "stores the last position".
  - It is commanded by **pulse width** (≈1–2 ms pulses every 20 ms), not by a voltage level.
  - Its point is that it is a **closed feedback loop in a box**, which part 7 builds on.
- **LM35 / TMP36 "resistive sensing":** these are silicon IC sensors whose output voltage is proportional to temperature (LM35: 10 mV/°C). Thermistors and RTDs are the resistive kind.
- **"MQ5 CO2 sensor":** the MQ-5 detects LPG and natural gas, and MQ-series sensors are not CO₂ sensors. Avoid part numbers in the video.
- **Magnetic sensor:** it measures the magnetic **field** (the KMZ51 is magnetoresistive), not "the magnetization of a material".
- **Accelerometer:** it measures acceleration, including gravity, which is how tilt is read, not the "change in acceleration".
- **H-bridge speed** is set by **PWM**: switching on and off fast, with the duty cycle setting the average voltage. Never close both switches on one side (shoot-through, a short circuit).
- **Definitions to tighten:**
  - range is normally given on the **input** side;
  - reproducibility is "the same input under *changed* conditions (another instrument, operator or lab)";
  - "accuracy = difference between measured and true" is the definition of **error**; accuracy is closeness to the true value.

**How it plays in the video:**
- **Hook:** the hot-plate reflex, animated. A hand touches, a red heat wave, a nerve signal to the brain, the hand jerks back. Then the same three boxes from part 2 (sensor → controller → actuator) slide over the hand. This part opens two of those three boxes.
- **Sensing in one sentence:** *a sensor is something whose resistance, capacitance or inductance changes when the world does.* Then three quick pictures:
  - a resistor whose value bends with light (LDR);
  - two plates that move closer under acceleration (MEMS capacitor);
  - a coil near a magnet.
- **Inside vs outside:** one small mobile robot (a reused icon). Sensors pop onto it, sorted into two colours:
  - proprioceptive: wheel encoders, a battery monitor, an accelerometer;
  - exteroceptive: an ultrasonic eye in front, IR cliff sensors underneath, a gas sniffer on top, GPS, a compass.

  Keep about 8 of the 16. The biosensor is held for the prosthetic-hand part.
- **Ultrasonic as the worked sensor:** the ping goes out, the echo comes back, then distance = speed of sound × time ÷ 2. For example, an echo after 5.8 ms puts the wall at 1 m (343 m/s × 5.8 ms ÷ 2 ≈ 0.99 m). This is the one number worked on screen.
- **Spec sheet in two pictures:**
  1. **dartboard:** accurate vs precise, four boards;
  2. **one input–output curve** that builds the rest in turn:
     - its slope = sensitivity;
     - its wobble from the straight line = linearity;
     - the smallest step = resolution;
     - the flat top = saturation;
     - the x-extent = range;
     - a step input with a lagging output = response time (95%).
- **Actuators as muscles:** two families side by side, rotary (torque, speed) and linear (stroke, force, speed). Then the motor lineup, one frame each:
  - DC motor: a current in a field gets a push; flip the current and it spins the other way;
  - stepper: coils light up in turn and the rotor clicks around step by step;
  - servo: open the box to show motor + gears + pot + driver. *It already contains a sensor and a controller: a whole robot loop in miniature.* (This sets up control.)
  - linear actuator: a screw as a ramp wrapped round a rod;
  - air vs oil: the same piston, soft and springy with air, stiff and strong with oil.
- **The circuits between:**
  - **H-bridge:** four switches in an H with the motor in the middle. Close the top-left and bottom-right pair and the current flows → the motor turns one way. Close the other diagonal pair and it turns back. Then PWM: the switch flickers, and the duty-cycle bar sets the speed.
  - **Power supply:** one battery fans out into several voltage rails.
  - **Amplifier:** a tiny microphone wiggle comes out as a big one.
- **Takeaway banner:** *Sensors turn the world into voltages; actuators turn voltages back into motion; a few small circuits make sure each gets the power and the signal it needs.*

**Terms introduced:** measurand, proprioceptive / exteroceptive, MEMS, accuracy, precision, resolution, sensitivity, linearity, range, saturation, response time, torque, stroke, servo, stepper, H-bridge, PWM.

---

## 4. The brain on a chip: microcontrollers and how to program one *[§4, book pp. 35–50]*

**What the source covers:**
- **Framing:** the microcontroller is the robot's brain. It turns inputs from sensors into outputs. It is found in washing machines, printers, ATMs, warehouse trolleys and manufacturing robots.
- **What it is** *[§4.1]:*
  - A microcontroller is a processor with on-chip RAM, ROM, timers, I/O ports and a serial port, all on one chip *[Fig. 4.1]*. It is cheap, small, low-power and capable.
  - Unlike a bare microprocessor, it carries its peripherals (ADC, timers, registers) on the chip.
  - The CPU talks over three **buses**: data, address and control.
  - **Memory:** non-volatile ROM/flash for the program; RAM for working data.
  - **Instruction set:** the machine-language commands specific to one family.
- **Four ways to classify them** *[§4.1.1]:*
  1. **Data width:**
     - 8-bit (8051, PIC1x, 68HC11), handling 0x00–0xFF;
     - 16-bit (8051XA, 8096, 68HC12);
     - 32-bit (examples given: Intel/Atmel 251, "PIC3x").

     Wider means more precision and speed per cycle.
  2. **Memory:** embedded (all on chip, e.g. the 8051) vs external (the 8031 has no on-chip program memory).
  3. **Instruction set:**
     - RISC: fewer clock cycles per instruction;
     - CISC: fewer instructions per program, since one instruction does the work of several.
  4. **Memory architecture:**
     - **Harvard:** separate memories and buses for instructions and data, so both can be fetched at once (PIC, AVR); faster.
     - **von Neumann:** one shared memory and bus, so instructions and data take turns.
- **Programming** *[§4.2]:*
  - Assembly or a high-level language (C, embedded C, C++, Python), written in an IDE specific to the family: editor, compiler, debugger.
  - **Pipeline** *[Fig. 4.2]:* write → compile to a **HEX file** → upload with a **programmer** (also family-specific) → power and a crystal → run.
  - The language is chosen for code **size** (memory is small) and **speed** (machine cycles). Embedded C is the most common choice.
- **Embedded C** *[§4.2.2–4.2.6]:*
  - **Data types** *[Table 4.1]:*
    - 8051 / Keil sizes: int 16 bits, char 8, float 32;
    - plus the 8051-specific `bit`, `sbit` (one bit of a special function register, SFR), `sfr` and `sfr16`.
  - **Variables vs constants.**
  - **Embedded C vs general C** *[Table 4.2]:*
    - constrained memory and CPU;
    - hardware-specific libraries and direct register access;
    - not portable;
    - special toolchains (Keil µVision, MPLAB, AVR Studio);
    - static rather than dynamic memory allocation.
  - **Program structure:**
    - documentation comments;
    - pre-processor directives (`#include <reg51.h>`, `#define`);
    - globals (`sbit led = P1^0;`);
    - `main()` with an endless `while(1)`;
    - subprograms (a `delay()` built from nested counting loops).
  - **Worked example:** an LED blink on the 8051.
- **The common chips** *[§4.3]:*
  - **8051 (Intel MCS-51):**
    - the classic 8-bit teaching microcontroller;
    - the AT89C51 variant: CMOS, 40 pins, 4 KB flash, 32 GPIO in four ports, a UART, no ADC (so an external ADC0804/0808 is used);
    - programmed with Keil µVision; simulate in Proteus first.
  - **PIC (Microchip):**
    - "Peripheral Interface Controller";
    - RAM, flash, EEPROM, timers, USART, CCP (capture/compare/**PWM**), SSP, comparator, ADC;
    - the 8-bit line comes in four tiers (baseline, mid-range, enhanced mid-range, PIC18);
    - programmed through MPLAB and a PICkit 3;
    - **worked example:** a DC motor on two pins of port B: RB0 high = clockwise, all low = stop, RB1 high = anticlockwise, 2 s each.
  - **ATmega (AVR, Atmel):**
    - 8-bit, RISC, Harvard;
    - on-chip flash, RAM, EEPROM, timers, ADC and serial.
- **Arduino blink** *[§4.4]:*
  - Wiring: pin 13 → resistor → LED → ground.
  - `setup()` calls `pinMode(LED_BUILTIN, OUTPUT)`.
  - `loop()` switches HIGH (5 V), waits 1000 ms, switches LOW, waits 1000 ms.

**Check:**
- **Number ranges are off by one:**
  - 8 bits give 2⁸ = **256** values (0–255), not "255 numbers";
  - 16 bits give 65 536;
  - 32 bits give 4 294 967 296.

  The video shows 256.
- **"Table 4.1: data types on a 32-bit machine":** these are 8051 (Keil C51) sizes. On a 32-bit ARM, `int` is 32 bits and `double` is 64. Show the table only as "on a small 8-bit chip".
- **32-bit examples:** the 80C251 is not a 32-bit part, and "PIC3x" does not exist (the 32-bit line is **PIC32**). Use ARM Cortex-M (e.g. the STM32) as the 32-bit example.
- **RISC description:** the source's first sentence describes orthogonality, not RISC. RISC = a small set of simple instructions, typically one clock each, with memory reached only by load/store. CISC = richer instructions that each do more. The cycles-per-instruction vs instructions-per-program contrast in the source is right.
- **"Uploaded to the microcontroller RAM":** the program goes into **flash** (non-volatile). That is why it survives power-off, and the memory frame in part 1 depends on this.
- **"The debugger lists the errors on compilation":** compile errors come from the **compiler**. A debugger steps through the running program and inspects it.
- **The 8051 C listings would not compile as printed:**
  - the inner `for (j=0; j<1275; j++)` has no body before `}` (it needs `;`);
  - `Main`/`While` are capitalized;
  - `delay` is declared without a parameter but defined with one;
  - `port 1^0` has a stray space.

  The video shows a corrected, minimal version. The 1275 is a hand-tuned count for ≈1 ms at an 11.0592 MHz crystal: worth one line, since it shows that a "delay" is just counting.
- **8051 year:** Intel introduced the MCS-51 in **1980** (the source says 1981).
- **PIC history:**
  - PIC began at **General Instrument** in the mid-1970s, as a peripheral controller for its CP1600 CPU, not for PDP computers;
  - Microchip took over the line around 1989;
  - "developed in 1993" is wrong;
  - "world's smallest microcontrollers" and the "GENIE range" are marketing; drop both.
- **AT89C51 programming:**
  - the C51 needs a parallel programmer;
  - the USBasp programs the in-system-programmable **AT89S** parts;
  - "Arduino" is not a usual AT89C51 platform.

  Not needed in the video.
- **The PIC motor listing** is mikroC syntax (`PORTB.F0`, `Delay_ms`), not MPLAB XC8. It needs a driver (an H-bridge such as the L293D) between the pins and the motor; the pins cannot drive a motor directly. The video draws that driver.

**How it plays in the video:**
- **Hook:** zoom into the controller box from the robot diagram, past the board, to the chip, then inside the chip. It is a whole small computer: CPU, flash, RAM, timers, I/O pins and serial, on one die *[Fig. 4.1 redrawn]*.
- **Microprocessor vs microcontroller:** a CPU alone on a board with memory chips around it, vs everything shrunk onto one chip. One frame.
- **Bits as a row of lamps:**
  - 8 lamps on/off count from 0 to 255: 256 patterns;
  - double to 16 lamps: 65 536;
  - 32 lamps: about 4.3 billion.

  This is "word size". Name one chip per width: 8051 (8), 68HC12 (16), ARM Cortex-M (32).
- **Harvard vs von Neumann:** a CPU fetching from memory along roads.
  - von Neumann: one road, and instruction and data trucks take turns;
  - Harvard: two roads, both trucks at once.

  RISC vs CISC is one aside: many small recipe steps vs fewer big ones.
- **From text to light:** the pipeline as a conveyor: editor → compiler → HEX file → programmer cable → **flash** on the chip → power and crystal → it runs. The program stays after power-off, a callback to the memory frame in part 1.
- **Embedded C is C on a diet:** three contrasts from the source's table, each with one icon:
  - **memory is tiny:** no `malloc`; everything sized up front;
  - **you talk to the hardware directly:** a pin is one bit in a register;
  - **code is tied to its chip.**
- **The blink, twice:**
  1. **8051 style:** `sbit led = P1^0;` plus `while(1){ led = 0; delay(100); led = 1; delay(100); }`. Highlight that `P1^0` *is* a wire on the chip: write a 1 and the pin goes high.
  2. **Arduino style:** `setup()` / `loop()` / `digitalWrite` / `delay(1000)`. The same idea with friendlier names.

  The LED on screen blinks in time with the highlighted line. The `delay` counting loop gets one beat: the chip waits by counting very fast.
- **Two bits drive a motor** (the PIC example plus part 3's H-bridge): pins RB0 and RB1 feed an H-bridge.
  - 10 → clockwise;
  - 00 → stop;
  - 01 → anticlockwise.

  Each state lights the matching switches in the H drawn in part 3. *The robot's first motion is two bits in a register.*
- **Chip lineup:** 8051, PIC and AVR ATmega as three flat chip cards with three facts each (bits, architecture, typical tool). Say that the classic Arduino Uno runs an ATmega328P.
- **Takeaway banner:** *A microcontroller is a whole computer on one chip; programming it means writing bits into the registers that are its pins.*

**Terms introduced:** microcontroller, bus (data / address / control), word size, flash, register / SFR, RISC / CISC, Harvard / von Neumann, IDE, compiler, HEX file, programmer, GPIO, ADC, UART, embedded C, `setup()` / `loop()`.

---

## 5. Where is everything? Frames and transformations *[§5, book pp. 51–56]*

**What the source covers:**
- **Why** *[intro]:* to command a joint with an electrical signal, the robot must first describe, in numbers, where each part is and which way it points. That takes coordinate systems and the transformations between them.
- **Coordinate systems** *[§5.1]:*
  - **Cartesian:** position = the perpendicular projections (Px, Py, Pz) onto three perpendicular axes; orientation = the angles α, β, γ to those axes; the frame is written {X, Y, Z}.
  - **"Polar" (3-D):** a point is (ρ, θ, φ): the distance from the origin, the angle from the zenith, and the azimuth of its projection in the reference plane.
- **Fixed vs moving frames** *[§5.1.1]:* a **fixed (global)** frame {X, Y, Z} at O, and a **moving (local)** frame {U, V, W} attached to a body at O_M. A body's pose is given by the moving frame's pose relative to the fixed one.
- **Transformations** *[§5.2]:* translation changes location; rotation changes orientation. Both are written as matrices, given in final form. The derivation is skipped, and the reader is pointed to Saha, *Introduction to Robotics*, ch. 5.
  - **Translation:** T = [Px Py Pz]ᵀ.
  - **Rotations:**
    - Rx(γ) = [[1,0,0],[0,cos γ,−sin γ],[0,sin γ,cos γ]];
    - Ry(β) = [[cos β,0,sin β],[0,1,0],[−sin β,0,cos β]];
    - Rz(α) = [[cos α,−sin α,0],[sin α,cos α,0],[0,0,1]].
- **Homogeneous transformation** *[§5.3]:* one 4×4 matrix H = [[R, T],[0 0 0, 1]] carries both. The example is a rotation α about Z plus a translation (Px, Py, Pz).
- **Denavit–Hartenberg parameters** *[§5.4]:*
  - To place the end-effector relative to the base, a frame is attached to every link and each frame is expressed relative to the one before.
  - Four numbers per joint (Saha's naming):
    - **joint offset bᵢ:** distance between Xᵢ and Xᵢ₊₁ along Zᵢ;
    - **joint angle θᵢ:** angle from Xᵢ to Xᵢ₊₁ about Zᵢ;
    - **link length aᵢ:** distance between Zᵢ and Zᵢ₊₁ along Xᵢ₊₁;
    - **twist angle αᵢ:** angle from Zᵢ to Zᵢ₊₁ about Xᵢ₊₁.

**Check:**
- **"Polar coordinates in 3-D"** are **spherical** coordinates. The video uses that name, and uses cylindrical / polar only for the planar case.
- **"Orientation = the angles α, β, γ with the three axes":** these are direction cosines. They fix one *direction* (they satisfy cos²α + cos²β + cos²γ = 1, so only two are free). They cannot capture a twist about that direction. A rigid body's orientation needs three independent numbers, e.g. roll–pitch–yaw, or the 3×3 rotation matrix. The video says this plainly, since it is the reason rotation matrices exist.
- **Angle letters collide:**
  - Rx uses γ, Ry uses β and Rz uses α;
  - the same α, β, γ were just used as angles *to* the X, Y, Z axes;
  - the DH twist is also α.

  The video uses θ for each elementary rotation and keeps α for the DH twist only.
- **"Denavit Hertenberg"** is **Denavit–Hartenberg** (1955).
- **The H in the example** is printed with a "½" artefact and "O 1×3". Render it cleanly as [[R, p],[0 0 0, 1]].
- **No derivation in the source.** The video derives the 2-D rotation itself in one frame (see below), so the matrices are not handed down.
- **Order matters, and the source never says so.** Rotations do not commute, and the video shows it. **Order of the four DH steps:** rotate θ about Z, slide b along Z, slide a along the new X, then twist α about it. That is why the four come in that order.

**How it plays in the video:**
- **Hook:** "Pick up the cup." Where is the cup? *From where?* Relative to the camera, the gripper, the table? The same cup gets three different sets of numbers. A robot needs a way to translate between them.
- **Frames as rulers glued to things:**
  - a fixed frame painted on the floor;
  - a moving frame glued to a toy block;
  - the block slides (translation: add a vector) and turns (rotation: the glued frame turns with it).
- **Pose needs six numbers.** Three for where (x, y, z), three for which way. Direction cosines are shown as the tempting wrong answer: spin a pen about its own length and the angles to the axes don't change. So orientation needs more than "angles with the axes".
- **Derive the 2-D rotation on screen:**
  - rotate the unit arrows of a frame by θ;
  - the new x-arrow lands at (cos θ, sin θ), the new y-arrow at (−sin θ, cos θ);
  - stack them as columns, and that is the matrix.

  *The columns of a rotation matrix are where the axes go.*
- **Up to 3-D:** Rz is the 2-D matrix with z left alone (a 1 in the corner). Rx and Ry follow the same pattern. A small aside on Ry's flipped sign: it comes from the cyclic order of the axes, z then x.
- **Order matters:**
  - a book is rotated 90° about X then 90° about Z;
  - a second book does the same turns in the other order;
  - they end up facing different ways.
- **The homogeneous trick:**
  - rotation is a multiplication but translation is an addition, so they don't chain;
  - add a fourth coordinate fixed at 1, and translation becomes a multiplication too;
  - so a whole chain of moves is one product of 4×4 matrices.
- **Worked example on screen:** rotate 90° about Z, then shift by (2, 0, 1). The point (1, 0, 0) in the block's frame lands at (2, 1, 1) in the floor frame. Show the 4×4 times [1 0 0 1]ᵀ, one row lighting at a time.
- **DH: four numbers per joint.**
  - A two-link arm gets a little frame at each joint;
  - each hop from one frame to the next is built from exactly four moves: turn θ about Z, slide b along Z, slide a along the new X, twist α about X;
  - the arm becomes a table, one row per joint;
  - multiply the rows' matrices together and you know where the gripper is.

  This is the setup for the next part.
- **Takeaway banner:** *Every part of a robot carries its own frame; a 4×4 matrix says how to get from one frame to the next, and multiplying them walks you from the base to the hand.*

**Terms introduced:** frame (fixed / moving), Cartesian, spherical coordinates, translation, rotation matrix, homogeneous transformation, Denavit–Hartenberg parameters (joint offset, joint angle, link length, twist angle).

---

## 6. Moving the arm: kinematics, the Jacobian and dynamics *[§6, book pp. 57–83]*

The longest and most mathematical part of the source (27 pages). In the video it is the heaviest stretch, and the most likely place to split (see § Possible split).

**What the source covers:**
- **Two kinematics problems** *[§6.1, Fig. 6.1]:*
  - **forward:** joint angles → end-effector pose; always one answer;
  - **inverse:** pose → joint angles; there may be several answers or none.

  Inverse solutions are **analytical**, either geometric (for simple, e.g. 2-DoF planar, arms) or algebraic (for larger 3-D arms), or else **numerical**.
- **Forward position analysis** *[§6.2]:*
  - **Planar 3-DoF arm** *[Fig. 6.2]:*
    - Xe = l₁cos θ₁ + l₂cos(θ₁+θ₂) + l₃cos(θ₁+θ₂+θ₃), and the same with sin for Ye;
    - orientation φe = θ₁+θ₂+θ₃.
  - **In 3-D, four steps:** attach frames → DH table → one homogeneous matrix per joint → multiply them. T = T₁T₂…Tₙ is the **closure equation**; the orientation part is Q = Q₁Q₂…Qₙ.
  - **Example 6.1:** a two-link planar arm, its DH table (b = 0, α = 0) and the product T₁T₂.
- **Inverse kinematics** *[§6.3]:* multiple solutions; sometimes none; the equations are nonlinear and trigonometric, so closed forms are not always possible.
  - **"Geometric" 2-DoF solution** *[§6.3.1]:*
    - square and add the two position equations to get px² + py² = l₁² + l₂² + 2l₁l₂ cos θ₂, so cos θ₂ = (px² + py² − l₁² − l₂²) / (2l₁l₂);
    - θ₂ = atan2(±√(1−cos²θ₂), cos θ₂), giving two solutions;
    - θ₁ then follows from two more combinations of the equations.
  - **Algebraic 6-DoF method** *[§6.3.2]:*
    - write ⁰₆T = ⁰₁T(q₁)·¹₂T(q₂)···⁵₆T(q₆);
    - pre-multiply by ⁰₁T⁻¹ so that only q₁ is left on the left-hand side;
    - match elements (12 nonlinear equations) to solve for q₁, then repeat for q₂, … q₆.
  - **Table 6.2:** the standard trig equation forms (a sin θ + b cos θ = c, …) and their atan2 solutions.
- **The Jacobian** *[§6.4]:* it maps joint velocities to end-effector linear and angular velocity, V = J θ̇. There are two ways to compute it:
  - **Partial differentiation:** differentiate the position equations, ẏ = J ẋ.
    - Example 6.2: a two-link planar arm, giving the velocity in frame 0 and then in frame 2 through ²J = ²₀R·⁰J.
  - **Velocity propagation:** walk from the base outward. For each link:
    - ω_{i+1} = R·ω_i + θ̇_{i+1} Ẑ;
    - v_{i+1} = R·(v_i + ω_i × P_{i+1}) + ḋ_{i+1} Ẑ.
    - Example 6.3: an RRP arm, with its Jacobian in the end frame and in the base frame.
- **Dynamics** *[§6.5]:*
  - **The equation of motion:** M(q) q̈ + C(q, q̇) q̇ + G(q) = u, where
    - M is the inertia matrix (positive definite, so it can be inverted);
    - C holds the centripetal and Coriolis terms;
    - G is gravity;
    - u is the joint torques.
  - **Forward dynamics** (torques → motion): q̈ = M⁻¹(u − F); used for simulation.
  - **Inverse dynamics** (desired motion → torques): needed for real-time control and for sizing actuators, bearings and links.
  - **Two formulations** *[Table 6.3]:*
    - **Euler–Lagrange:** energy-based. L = T − U, and d/dt(∂L/∂q̇ᵢ) − ∂L/∂qᵢ = φᵢ. Constraint forces drop out and the result is closed-form; good for analysis and control design.
      - Generalized coordinates for the two-link arm: 6 coordinates minus 4 constraints = 2 DoF.
      - Kinetic energy Tᵢ = ½mᵢċᵢᵀċᵢ + ½ωᵢᵀIᵢωᵢ, summing to ½θ̇ᵀ I θ̇ with the generalized inertia matrix (GIM) I.
      - Potential energy U = −Σ mᵢcᵢᵀg.
      - Result: I θ̈ + h + γ = τ.
    - **Newton–Euler:** vector-based. f = m c̈ for the centre of mass, and n = Iω̇ + ω × Iω (Euler). It is link by link and recursive, includes the constraint forces, and is good for numerical forward and inverse dynamics.
- **Closing:** simulation tools for kinematics and dynamics are described in the projects and tools part.

**Check (the worked examples need rebuilding, not copying; verified numerically):**
- **Example 6.1, eqs. 6.6–6.7:**
  - the source gives Px = a₁c₁ + a₂**c₂**;
  - the product T₁T₂ actually gives Px = a₁c₁ + a₂**c₁₂** and Py = a₁s₁ + a₂s₁₂;
  - the printed product matrix carries the same error. Its own planar formula (6.1) has the right form.
- **Example 6.2 is wrong throughout:**
  - its DH matrices put the link length un-rotated in the translation column (l₁, 0 instead of l₁c₁, l₁s₁);
  - its product does not even follow from those matrices;
  - the "Jacobian" has one column for a two-joint arm.

  The correct planar Jacobian is J = [[−l₁s₁ − l₂s₁₂, −l₂s₁₂], [l₁c₁ + l₂c₁₂, l₂c₁₂]].
- **Example 6.3 is internally inconsistent:**
  - the printed ¹₂T rotation is not a rotation: its first two columns are not orthogonal, and its determinant is not ±1;
  - it also disagrees with the ²₁R used two lines later;
  - ⁰₃T has s₃d₃ where s₂d₃ belongs;
  - the matrix in (6.51) does not reproduce the velocity vector (6.50) it was read from: its prismatic column puts the 1 in the wrong row;
  - (6.52) is garbled ("d_S").

  Do not reuse any of it. The video builds its Jacobian on the two-link arm.
- **θ₁ in the 2-DoF inverse solution (6.23–6.24):**
  - taking ± again on sin θ₁ produces four candidate pairs, two of them false;
  - once θ₂ is chosen, θ₁ is fixed: θ₁ = atan2(py, px) − atan2(l₂s₂, l₁ + l₂c₂).

  The video uses that form. The source's "geometric" derivation is really algebra; the video uses the actual geometric route, the law of cosines on the triangle formed by the two links.
- **"Forward analysis always has a single solution"** is true for serial arms (the only kind here). For parallel robots it is the reverse. Not needed in the video.
- **Jacobian definitions:**
  - "v is the joint linear velocity" should read **end-effector** linear velocity;
  - for a spatial arm V stacks v and ω, so J is 6 × n;
  - eq. 6.32 has index typos (∂f/∂x₁ twice; x₁ for δx₁).
- **"Coriolis components appear whenever there is a sliding joint on a rotary link":** too narrow. The plain two-link planar arm (two revolute joints) already has Coriolis and centripetal coupling, a −m₂l₁l_{c2}s₂(2θ̇₁θ̇₂ + θ̇₂²) term.
- **Equation slips:**
  - (6.67) is missing the double dot on θⱼ;
  - in (6.68) the second partial should be ∂iⱼₖ/∂θᵢ;
  - "for i = 1" should be "for i = 1, …, n";
  - "d₁ and d₁" should be "d₁ and d₂";
  - (6.75) is numbered twice;
  - the M(q) sentence ("moment of inertia of that matrix") is garbled. M depends on the arm's configuration.
- **Inverse dynamics** is "the desired q, q̇, q̈ → the joint torques that produce them". The source's "for a particular force at the end-effector" muddles this.
- **Table 6.2's atan2 forms check out** (verified).

**Video's own worked numbers (verified):** a two-link arm with l₁ = l₂ = 1.
- **Forward:** θ₁ = 0°, θ₂ = 90° puts the tip at (1, 1).
- **Inverse:** the target (1, 1) gives cos θ₂ = 0, so θ₂ = ±90°.
  - Elbow one way: (θ₁, θ₂) = (0°, 90°).
  - Elbow the other way: (90°, −90°).
  - Both land on (1, 1).
- **Jacobian** at (0°, 90°): J = [[−1, −1], [1, 0]].
  - Turning only the shoulder at 1 rad/s moves the tip at (−1, 1).
  - det J = l₁l₂ sin θ₂ = 1.
- **Pendulum torque:** holding 1 kg at 0.3 m horizontal takes m g l ≈ 2.94 N·m.

**How it plays in the video:**
- **Hook:** two questions about one arm.
  - "I set the joints. Where is the hand?" is easy, with one answer.
  - "I want the hand *there*. How do I set the joints?" is hard: maybe two answers, maybe none.

  Forward and inverse, as two arrows between joint space and task space *[Fig. 6.1 redrawn]*.
- **Forward, by adding arrows:**
  - link 1 is an arrow of length l₁ at angle θ₁; link 2 is an arrow at θ₁ + θ₂ (angles add along the chain);
  - tip = l₁(cos θ₁, sin θ₁) + l₂(cos(θ₁+θ₂), sin(θ₁+θ₂));
  - a third link adds a third arrow;
  - the hand's heading = θ₁ + θ₂ + θ₃.

  Then one line: in 3-D the same chaining is the product of part 5's 4×4 matrices, T = T₁T₂…Tₙ.
- **Inverse, by the triangle:**
  - the shoulder, the elbow and the target form a triangle with sides l₁, l₂ and r = distance to the target;
  - the law of cosines gives the elbow angle;
  - the triangle can flip, which gives **elbow up and elbow down**;
  - if r > l₁ + l₂ or r < |l₁ − l₂|, there is no triangle: **unreachable**. This is the workspace, an annulus, shaded.

  Worked: the target (1, 1) gives two ghost arms, at (0°, 90°) and (90°, −90°). For bigger arms, one sentence: peel the matrices off one joint at a time, or let a computer search numerically.
- **The Jacobian: how fast does the hand move?**
  - Wiggle one joint while the others are frozen: the tip moves along a tiny arc, perpendicular to the line from that joint to the tip. That arc's velocity vector is one **column** of J.
  - Two joints give two columns. J × joint speeds = hand velocity.
  - Worked at (0°, 90°): J = [[−1, −1], [1, 0]].
  - **Singularity:** straighten the arm and both columns point the same way; det J = l₁l₂ sin θ₂ = 0. The hand cannot move outward at all, at any joint speed.
- **Dynamics: what does it take?**
  - **One link first:** a pendulum. τ = m l² θ̈ + m g l sin θ. Derive it in one line from energy (L = T − U), the Lagrange route.
    - Holding it straight out costs m g l: about 2.9 N·m for 1 kg at 30 cm, shown against a small servo's rating.
  - **Then the full form, M(q) q̈ + C(q, q̇) q̇ + G(q) = τ**, each term with a picture:
    - inertia that changes as the arm folds;
    - one joint's motion flinging the other (Coriolis / centripetal);
    - gravity.
  - **Forward vs inverse dynamics:** two arrows again. Simulate (torques in → motion out) vs control (motion wanted → torques needed).
  - **Lagrange vs Newton–Euler** in one split frame: keep the energy books for the whole arm vs balance forces link by link.
- **Takeaway banner:** *Kinematics says where the hand goes; the Jacobian says how fast; dynamics says how hard the motors must push to make it happen.*

**Terms introduced:** forward / inverse kinematics, joint space / task space, closure equation, elbow-up / elbow-down, reachable workspace, Jacobian, singularity, forward / inverse dynamics, inertia matrix, Coriolis / centripetal, gravity term, Lagrangian, Newton–Euler.

---

## 7. Closing the loop: control *[§7, book pp. 85–100]*

**What the source covers:**
- **What a control system is** *[§7.1, Fig. 7.1]:* it manages a system's behaviour to produce a desired response. It has three parts:
  - **input:** the command;
  - **logic operation:** the strategy, usually programmed into an embedded controller;
  - **output:** the response.
- **Classification** *[§7.2]*, in pairs, each with the source's example:
  - natural vs man-made (digestion vs an engine);
  - **combinational**, mixing the two (a prosthetic hand driven by body signals);
  - time-varying vs time-invariant (a spacecraft whose fuel mass drops vs a weighing balance);
  - linear vs non-linear (by additivity and homogeneity; the source's examples are a refrigerator vs car speed control);
  - continuous vs discrete-time (a power regulator vs stepper control);
  - deterministic vs stochastic (a room heater vs a random number generator);
  - SISO vs MIMO (a speedometer vs aircraft control);
  - **open-loop vs closed-loop:**
    - open loop has no feedback (washing machine, coffee machine);
    - closed loop has feedback (temperature control, missile guidance);
    - the source says feedback "improves stability".
- **The robot-control vocabulary** *[§7.3.1–7.3.5, Fig. 7.2]:*
  - **state** x: pose, speed, force;
  - **estimate** y: the state as the sensors see it; the true state is never known exactly;
  - **reference** r: the desired state;
  - **error** e = r − y;
  - **control signal** u.

  The engineer's job: make u so that e → 0 and x → r, despite model errors, workpiece tolerances, static friction, link compliance, sensor noise and limited numerical precision.
- **Open loop vs feedback loop** *[§7.3.6]:*
  - open loop is only as good as its calibration, and is helpless against disturbances;
  - in a feedback loop the error drives the controller.
- **Four control techniques** *[§7.3.7]:*
  - **PID** (proportional, integral, derivative): the most common in automation;
  - **LQR** (linear quadratic regulator): optimal state-space control for multi-input multi-output plants;
  - **predictive control:** a model forecasts the future output from past data and planned inputs;
  - **adaptive control:** feedback updates the process model over time. It corrects slow drift but not fast local disturbances.
- **Control architectures** *[§7.3.8]*, a history:
  - **Shakey** (late 1960s): sensing → planning → executing *[Fig. 7.3]*. It became the general **sense–plan–act** pattern *[Fig. 7.4]*.
  - **Model-based** architectures keep internal models (maths, maps, solid models). They cost compute, memory and constant updating.
  - **Hierarchical / deliberative (SPA)** *[Fig. 7.5]:*
    - build a detailed world model, plan, then act without looking again;
    - the world changes while the robot thinks;
    - so the robot looks, thinks for a long time, takes a few steps, and repeats.
  - **Reactive** *[Fig. 7.6]:* sensing wired straight to acting.
    - **Brooks's subsumption architecture (1986)** *[Fig. 7.7]:* layers of finite-state "behaviours", each linking sensors to actuators, with higher layers able to override lower ones.
    - Its traits: no world model; organized by task, not function; behaviours subsumed by higher ones; tight sensor–actuator coupling.
  - **Hybrid** *[Fig. 7.8]:* plan over the long horizon, sense–act in real time. The common form has three layers:
    - reactive **controller** (millisecond loops);
    - **sequencer / executive**;
    - deliberative **planner**.
  - **Sensor-based** *[§7.3.8.3, Fig. 7.9]:* internal vs external sensors. Robot-hand sensors in more depth:
    - **contact:**
      - **tactile** arrays on a gripper (layers like skin) *[Fig. 7.10]*;
      - **slip:** a rotating disc moves a plunger along a resistive plate *[Fig. 7.11]*;
      - **force:** a membrane deflects, changing resistance or capacitance *[Fig. 7.12]*;
    - **non-contact:**
      - **range** by triangulation, d = b tan θ *[Fig. 7.13]*;
      - **proximity:** a high-frequency field disturbed by a target *[Fig. 7.14]*;
      - **vision:** compare a part with a stored image to pass or fail it *[Fig. 7.15]*.
- **Intelligent control** *[§7.3.9, Fig. 7.16]:* fixed procedures and PID work in limited conditions. For complex environments a robot needs self-diagnosis, reorganization and learning.
  - **Fuzzy logic:** degrees of truth. Crisp readings → fuzzifier (linguistic classes) → if–then rules in an inference engine → defuzzify to an actuator command.
  - **Artificial neural networks:** neurons with **weights, a threshold, and an activation function**, connected like synapses.

**Check:**
- **PID is named but never written down,** and none of its three terms is explained. The video supplies u(t) = K_p e + K_i ∫e dt + K_d de/dt and what each term does. This is the heart of the part.
- **The LQR paragraph is garbled** ("present day control", "MIMO outline methodology", "examination of a system"); it reads like a machine-paraphrased textbook passage. The video uses the standard idea instead: choose the feedback gains u = −Kx that minimize a cost ∫(xᵀQx + uᵀRu) dt, which trades error against effort.
- **"A refrigerator is a linear control system":** a household fridge is a thermostat switching a compressor on and off, the textbook *non*-linear (on/off, bang-bang) controller. Use a correct pair: a spring or an ideal amplifier (linear) vs a thermostat or a saturating motor (non-linear).
- **"A speedometer is a SISO control system":** a speedometer only measures. Use cruise control (one input, the throttle; one output, the speed).
- **"A random number generator is a stochastic control system":** it is not a control system. Better: a drone in gusty wind (stochastic disturbances).
- **"Feedback improves stability":** feedback reduces the effect of disturbances and of model errors, but it can also *destabilize* a system (too much gain gives oscillation). The video shows both; the overshooting P-only response below is exactly this.
- **"State refers to the output":** the state is the system's internal variables. The output (or estimate) is what the sensors report. The source's own Fig. 7.2 keeps x and y apart; follow the figure.
- **Shakey** was built at **SRI** (the Stanford Research Institute), not Stanford University. The robotics-history part already says SRI.
- **Proximity sensor:** the description is of an **inductive** sensor (a high-frequency field). The closing line "generally a photoelectric sensor" contradicts it. Pick one per picture.
- **Brooks 1986** checks out: "A robust layered control system for a mobile robot", *IEEE J. Robotics and Automation*. The three layers, controller / sequencer / deliberator, are Gat's three-layer architecture.

**How it plays in the video:**
- **Hook:** two ways to make toast.
  - A timer (open loop): two minutes, whatever the bread. Thick bread comes out pale.
  - Someone watching the colour (closed loop): stop when it's golden.

  The second one *measures*.
- **The loop, built once:** reference r → (−) → error e → controller → u → robot → state x → sensor → estimate y → back to the minus sign. Each letter is lit as it is named. This is part 2's sensor → controller → actuator chain bent into a circle.
- **Open loop vs closed, on a robot:**
  - a wheel robot is told "drive 1 m" by counting motor turns (open loop);
  - it hits a rug and falls short;
  - with wheel-encoder feedback (closed loop) it keeps going until the encoder says 1 m.
- **PID, one term at a time, on one joint** (the arm from part 6) told to go to 90°:
  - **P:** push in proportion to the error. It gets close, but under gravity it *droops*: a steady error remains, because some error is needed to make the torque that holds the arm up. This calls back the m g l term from dynamics. Turn P up and it overshoots and rings, which shows feedback can destabilize.
  - **I:** add up the past error. The droop slowly fills in and the arm reaches 90°.
  - **D:** react to how fast the error is changing. The ringing is damped and the arm settles smoothly.

  Three small response curves sit side by side. Then the reveal: *the hobby servo from part 3 is exactly this loop, sealed in a plastic box.*
- **Beyond PID, one frame each:**
  - **LQR:** two sliders, "how much error do I tolerate" vs "how much effort do I spend", and the math picks the best gains;
  - **predictive (MPC):** look ahead a few steps, plan, take one step, look again;
  - **adaptive:** the arm picks up a heavy cup, and the controller relearns its model.
- **The classifications, compressed:** one sorting frame with pairs (linear / non-linear, time-invariant / time-varying, continuous / discrete, SISO / MIMO, deterministic / stochastic). Each pair gets a *correct* example icon (see Check). About 15 seconds.
- **How to organize a robot's mind** (architectures):
  1. **Shakey, sense–plan–act:** camera → world model → planner → act. It thinks so long that the world has moved. A clock ticks while a box slides away.
  2. **Brooks, subsumption:** no model, just stacked reflexes:
     - "avoid obstacles";
     - "wander";
     - "explore", above both.

     The higher behaviour overrides the lower when it has something to say. A bug-like robot scurries well.
  3. **Hybrid, three layers:** a reflex layer (milliseconds), a sequencer (seconds), a planner (minutes). The arrangement most modern robots use.
- **Senses for a hand** (a bridge to the projects): tactile skin, a slip sensor and a force sensor appear on one gripper. Range by triangulation is a single labelled triangle, d = b tan θ.
- **Intelligent control:**
  - **fuzzy logic:** "the wall is *fairly* near" gives a membership curve; the rule "if near then slow" gives a smooth slow-down, not a jerk;
  - **one artificial neuron:** inputs × weights, sum, compare with a threshold, activation → output.

  The neuron leads into the next part: these networks are how a prosthetic hand reads muscle signals.
- **Takeaway banner:** *Control is the loop that turns "where I am" and "where I want to be" into "what to do next", again and again; PID is the workhorse, and architecture decides how many loops run at once.*

**Terms introduced:** open loop / closed loop, feedback, reference, error, state, estimate, disturbance, PID (proportional, integral, derivative), overshoot, steady-state error, LQR, model predictive control, adaptive control, sense–plan–act, subsumption, hybrid three-layer architecture, tactile / slip / force sensing, triangulation, fuzzy logic, artificial neuron.

---

## 8. Built for real: student robots, and the workbench *[§8, book pp. 101–118]*

**What the source covers:** five published student projects from one university robotics lab, each tied to earlier material, then a catalogue of tools.
- **A three-fingered EMG-controlled hand (2011–12)** *[§8.1, Fig. 8.1]:*
  - **Project plan:** requirements → literature review → timeline → contingency plan → documentation.
  - **Motivation:** about 220,000 upper-limb amputees in India (a 2011 estimate).
  - **EMG** (electromyogram): the electrical activity of muscles, recorded at the skin surface.
  - **The hand:** 6 DoF from only **3 actuators**; each motor drives one active and one passive joint, so the hand closes around the object's shape.
  - **Control:** a fuzzy classifier recognizes shoulder abduction / adduction from the RMS of the EMG; a proportional controller, with position and touch sensors, closes the fingers.
  - It grasps an egg, a phone, a cricket ball and a cup.
- **A biomimetic prosthetic finger (2013)** *[§8.2, Fig. 8.2]:*
  - **The problem:** finger prostheses are rejected for too few DoF, too little range of motion and unnatural actuation, and they lack side-to-side (abduction–adduction) motion.
  - **The finger:** it copies human dimensions, range of motion and DoF. It flexes, extends and spreads on EMG command.
  - **Drive:** **antagonistic tendons**, pulling in pairs like flexor and extensor muscles.
  - **Biomimetic method in three stages:** study the anatomy → derive functions (CAD, materials, actuation and tendon routing, constraints) → imitate them in the prototype.
- **A mobile robot for hazardous gas sensing (2018–20)** *[§8.3, Table 8.1, Fig. 8.3]:*
  - **Plan:** four tasks with sub-tasks on a six-month Gantt chart:
    1. design and build (CAD, body, motors, sensors, GPS, ZigBee);
    2. test each part;
    3. navigation algorithm (flowchart, code, test in an unknown environment);
    4. send the gas readings and the robot's position to the soldier's handset.
  - **The robot:** a six-wheel **rocker-bogie** chassis that crosses rough ground and turns on the spot. It carries:
    - an ultrasonic sensor for obstacle avoidance;
    - a **PIR** sensor to detect people;
    - **gas sensors** (CO₂, LPG, alcohol vapour);
    - **GPS**, to map where gas was found;
    - **ZigBee** radio to a handheld controller.
  - A neural-network classifier identifies the gas, with 98% average accuracy.
- **A real-time EMG prosthetic hand with human-like grasp time** *[§8.4, Figs. 8.4–8.8, Table 8.2]* (patent application; journal papers). The signal chain:
  1. Ag/AgCl electrodes on the **biceps brachii**;
  2. an instrumentation amplifier (gain 100, CMRR 110 dB);
  3. a band-pass filter (10–500 Hz);
  4. a **10-bit ADC at 8.2 kHz**;
  5. **50 ms windows**, reduced to their **RMS** value;
  6. a **finite-state algorithm** to detect the intent to grasp, chosen over machine learning because it is cheap enough for real-time embedded use;
  7. the actuators.
  - **Testing:** 5 subjects, 4 sessions of 20 trials, sitting and standing. Grasp accuracy **96.2 ± 2.6 %**.
  - **Grasp time: 250.8 ± 1.1 ms**, against roughly 300 ms for a human hand. It was measured with a data glove with six force sensors, where ≥ 3 N on two or more sensors counts as a stable grasp.
  - **Also reported:** a "success to EMG intensity" ratio, with a two-way ANOVA showing that users varied their effort to keep a grip, using visual feedback.
- **A real-time EMG prosthetic hand with 16 grasp types** *[§8.5, Figs. 8.9–8.11]:*
  - It uses **one EMG channel** plus an Android app ("Graspy"), instead of many electrodes.
  - Force-sensing resistors and joint sensors feed **PID** loops on each finger, which adjust the joint angle to the fingertip force so the grip neither slips nor crushes.
  - **Reported:** joint-angle repeatability 0.16°, and 16 grasp types at 100 % accuracy, with 4 able-bodied subjects. Objects included a tennis ball, a cookie, an egg, a knife and a pen.
  - The time-line figure shows EMG RMS → fingertip forces → MCP joint angles → grasp close / open.
- **Tools and equipment** *[§8.6]:*
  - **mechanical:** tape, vice, screwdrivers, wrenches, saw, vernier caliper, files, centre punch, drill press, utility knife, hot glue, safety goggles;
  - **electrical / electronic:** soldering iron and anti-static strap, soldering gun, bench power supply, sensors, ICs (regulators, motor drivers, microcontrollers), actuators (including piezo and shape-memory alloy);
  - **software:**
    - **RoboAnalyzer:** 3-D models for DH parameters, kinematics and dynamics;
    - **Peter Corke's Robotics Toolbox;**
    - **jmeSim:** a Java simulator with a ROS link;
  - **equipment:**
    - **3-D printer:** FDM, with slicer → G-code;
    - **PCB printer:** conductive and insulating ink, plus paste and pick-and-place heads;
    - **CNC machine:** CAD → G-code (G01 is a straight line, G02/G03 are arcs) → an embedded controller → axis motors, with encoders for feedback.
- **Closing:** the examples are meant to inspire readers to plan, design and build projects of their own.

**Check:**
- **"Wheel formula 6 × 6 × 4 = 144":** the rocker-bogie wheel formula (total × actuated × steerable wheels) is *notation*, written 6×6×4. Multiplying it out to 144 means nothing. The video says "six wheels, all driven, four of them steerable".
- **"biceps branchii"** is **biceps brachii**.
- **IEMG (eq. 8.3):** it normalizes by 1/N (sessions) but sums over T (trials). Not needed in the video. Drop the success-to-intensity ratio and the ANOVA: they are a research detail, not a concept the video teaches.
- **"16 grasp types at 100 % accuracy"** comes from 4 able-bodied subjects. Say "reported", with the sample size, and don't present it as a general result.
- **Attribution:**
  - these are real, published projects by named students and staff;
  - the video does not say "our lab" or name the source;
  - it describes them as "student teams have built …";
  - it draws them as flat icons, never their photos;
  - it names no individuals;
  - the YouTube links stay out of the video.
- **RoboAnalyzer** is free to download (the source says "licensed"). Corke's toolbox now also exists for Python. **jmeSim** is little used today; if simulators are shown, a generic "simulator" icon is enough. The source again spells "Denavit-Hertenberg".
- **Small slips:**
  - a vernier caliper typically reads to 0.02–0.05 mm; 0.01 mm is a digital or micrometer reading;
  - solder makes an *electrical* joint, not a strong mechanical bond;
  - "actuator = electrical → mechanical", but the same list then includes pneumatic and hydraulic.

  None needed in the video.

**Video's own worked numbers (EMG chain):**
- a 50 ms window at 8.2 kHz is **410 samples**, reduced to one RMS number, √(mean of x²);
- a 10-bit ADC gives **1024** levels;
- a 10–500 Hz band needs sampling above 1 kHz (Nyquist), and 8.2 kHz is comfortably above it;
- the hand closes in about **¼ s**, faster than the ~0.3 s a human hand takes.

**How it plays in the video:**
- **Hook:** a hand that closes when you *think* about closing it. Muscles fire before they move, and that electrical whisper can be read through the skin.
- **Case 1: the rover** (the whole robot diagram at once).
  - Build the gas-sensing rover piece by piece, and tag each piece with the part of the video it came from:
    - rocker-bogie body (DoF, part 2);
    - ultrasonic and PIR sensors (part 3);
    - gas sensors with a neural-net classifier (parts 3 and 7);
    - GPS (part 3);
    - DC motors with H-bridge drivers (parts 3 and 4);
    - a microcontroller (part 4);
    - a ZigBee radio to a handheld unit (part 1, networked);
    - obstacle avoidance as a reactive behaviour (part 7).
  - Then its **six-month Gantt chart** builds: plan → build → test parts → navigation → communications. *Robots are projects before they are machines.*
- **Case 2: the EMG hand** (the signal chain, the best payoff in the video). A muscle twitch travels left to right through the chain:
  1. skin electrodes;
  2. the amplifier (×100), with the common-mode hum cancelled;
  3. the band-pass filter (10–500 Hz) trims the wiggle;
  4. the ADC chops it into 10-bit numbers, 8 200 a second;
  5. a 50 ms window of 410 samples squeezes into one RMS bar;
  6. a little state machine (open → intent detected → closing → holding) decides;
  7. the motors close the hand.

  Then a stopwatch: the prosthetic takes ~0.25 s, a human hand ~0.3 s.
- **Case 3: smarter fingers** (callback to control). The 16-grasp hand: each finger runs its own **PID loop** on fingertip force. A finger squeezes an egg; the force rises to its set point and holds, without slipping or crushing. One EMG channel and a phone app choose *which* grasp.
- **Case 4: copy the body** (biomimetics), two quick beats:
  - the three-finger hand: 6 joints but only 3 motors, so the fingers wrap around whatever shape they meet (underactuation);
  - the biomimetic finger: tendons in antagonistic pairs, like the flexor and extensor in your own finger.
- **The workbench:** a fast montage of tools, about 12 icons in 10 seconds. It slows on the **3-D printer and CNC machine**, with a twist: the G-code `G01 X10 Y5` moves a tool in a straight line. *The machines that build robots are robots too: an embedded controller reading instructions and driving motors, with encoders closing the loop.* That last frame callbacks part 1 (embedded loop), part 3 (motors and encoders), part 4 (code to motion) and part 7 (feedback).
- **Closing:** the whole robot diagram one last time, every box lit with the name of its part. The final line: *each box is something you can buy, wire and program; the rest is deciding what to build.*
- **Takeaway banner:** *A real robot is every idea at once: sensors, a chip, motors, frames, maths and loops, planned and built one box at a time.*

**Terms introduced:** EMG, instrumentation amplifier, CMRR, band-pass filter, sampling rate, RMS window, finite-state machine, underactuation, antagonistic tendons, biomimetics, rocker-bogie, ZigBee, Gantt chart, G-code, FDM.

---

## 9. Running order, runtime and possible split

The whole book as one video would run about **87 minutes**, too long to watch in one sitting. The estimates come from the pace of the earlier voiced decks (about 2 frames a minute) and how much each part has to show.

| Part | Content | Frames (est.) | Runtime (est.) | Maths |
|---|---|---|---|---|
| 1 | What an embedded system is | 10 | 6 min | none |
| 2 | What a robot is | 12 | 7 min | none |
| 3 | Sensors, actuators, circuits | 22 | 13 min | arithmetic |
| 4 | Microcontrollers and programming | 18 | 11 min | binary |
| 5 | Frames and transformations | 15 | 9 min | trig, matrices |
| 6 | Kinematics, Jacobian, dynamics | 28 | 17 min | trig, matrices, derivatives |
| 7 | Control | 22 | 13 min | derivatives, integrals (pictured) |
| 8 | Projects and tools | 18 | 11 min | arithmetic |
| | **Total** | **≈ 145** | **≈ 87 min** | |

**Suggested split: six standalone videos of 11–19 minutes.** Each video stands alone. Shared motifs (§ 10) are redrawn in each video, never referred back to ("as we saw"), and the part-to-part callbacks written in the sections above become re-introductions.

| Video | Parts | Est. runtime | Working title |
|---|---|---|---|
| A | 1 + 2 | 13 min | *Sense, Decide, Act*: what embedded systems and robots are |
| B | 3 | 13 min | *Senses and Muscles*: sensors, actuators, H-bridges |
| C | 4 | 11 min | *A Computer on a Chip*: microcontrollers, from C to a blinking LED and a turning motor |
| D | 5 + 6 (forward and inverse kinematics, Jacobian) | 19 min | *Where Is the Hand?*: frames, transforms and arm geometry |
| E | 6 (dynamics) + 7 | 18 min | *Closing the Loop*: forces, PID and robot architectures |
| F | 8 | 11 min | *Built for Real*: a rover and a hand that reads muscles |

Five is possible by folding F into C (a 22-minute "chip to working robot" video), but six keeps every video under 20 minutes. Recommendation: **six**. The two non-maths videos (A, B) and the hands-on ones (C, F) are approachable alone; D and E carry the maths and are the ones a viewer chooses on purpose.

---

## 10. Visual language and recurring motifs *(provisional)*

- **Canvas:** the same as the earlier explainers: near-black background, flat pastel shapes, rounded cards, Figtree for text and JetBrains Mono for code and formulas.
- **Colour code, fixed across every part:**
  - 🟦 **Blue:** the controller and the embedded electronics (chip, code, signals)
  - 🟧 **Amber:** sensing (sensors, measurements, the world being read)
  - 🟪 **Lilac:** actuation and the body (motors, links, joints, forces)
  - 🩵 **Teal:** geometry (frames, axes, vectors, matrices)
  - 🟥 **Red:** error, disturbance, failure, things to avoid (shoot-through, singularity)
  - ✅ **Green:** the reference or target, the checked answer, the takeaway banner
  - ⬜ **Grey/white:** people, hands and the natural body (the analogies)
- **Motifs:**
  1. **The Loop:** sensor → controller → actuator, powered, on a clock. It is born in part 1, gets a body in part 2, has its boxes opened in parts 3–4, is bent into a feedback circle in part 7, and is fully lit in part 8.
  2. **The Rover:** one small wheeled robot icon. It collects sensors in part 3, counts encoder ticks in part 7 and becomes the gas-sensing rover in part 8.
  3. **The Two-Link Arm:** introduces the vocabulary (part 2), carries frames (part 5), solves forward and inverse kinematics, gets a Jacobian and dynamics (part 6), and runs PID on a joint (part 7).
  4. **The H:** the four-switch bridge (part 3), driven by two register bits (part 4).
  5. **The Servo Box:** opened in part 3 (motor + pot + driver), recognized in part 7 as a PID loop in a box.
- **Product and people rules:**
  - Machines are flat generic icons, never logos or product photos.
  - Product names (KUKA, da Vinci, Roomba, Arduino) are spoken, not drawn.
  - No real person is drawn; Sophia, Brooks and the student teams are spoken of only.

---

## 11. Source quality summary

The source is a broad, practical introduction, but uneven: its definitions and lists are sound, while several worked examples and some facts need repair. The video corrects rather than copies. The details are under each part's **Check**. The main points:
- **Kinematics examples (part 6):** examples 6.1, 6.2 and 6.3 each contain errors (wrong forward position, a wrong DH matrix, an inconsistent Jacobian). The video uses its own numerically checked two-link example.
- **Missing core content:** PID is never written as a formula (part 7), and the rotation matrices are never derived (part 5). The video supplies both.
- **Physics slips (part 3):** PIR described as a photodiode, the motor effect called induction, servos "storing" their position, IC thermometers called resistive.
- **Dates and history (parts 1, 2, 4):** Unimate, Robonaut 2, the 8051, PIC, Shakey's home institution.
- **Example choices (part 7):** a refrigerator as a linear system, a speedometer as a control system.
- **Off-by-one (part 4):** 2⁸ = 256, not 255.

A few garbled passages (the LQR paragraph above all) read like machine-paraphrased text. Nothing from them is used as written.
