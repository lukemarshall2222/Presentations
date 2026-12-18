# Asleep Until the Bell *(working title)*
### What power is, how to measure a current that changes a thousandfold, how to budget a battery, and how to switch off, slow down and sleep so that a small device lasts the winter

*An outline for one video on Chapter 13, "Reducing Power Consumption", of Elecia White,* Making Embedded Systems, *2nd ed. (O'Reilly, 2024): `material/Making-Embedded-Systems-2e.pdf`, PDF pp. 383–398. The printed page number is one less. Figures 13-1 and 13-2 and Table 13-1 were read from the rendered pages. Bracketed page tags are for the builder only. `check/check.py` recomputes every number on screen and models the main loop (67 checks pass).*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

**Video (2026-12-18).** Rendered: 36 scenes, 19:07, voiced by Clyde on eleven_v4. The MP4 is `out/asleep-until-the-bell.mp4`, with `chapters.txt` and captions (`asleep-until-the-bell.srt`) beside it. The player page is `deck/index.html` and the storyboard is `storyboard/index.html` (its stills were deleted after the render).

- **It is standalone.** It assumes no other video and never mentions one. Interrupts and the watchdog get one line each where they first appear (S6.2, S8.2).
- **It never points at its source.** Not "the book", "chapter", "section", "page", "figure", "the author" or "interview question". No forward references.
- **No people**, no named products, chips, development kits, vendors or websites. The measured board in S6.3 is "one test board".
- **Nothing is compiled or run.** The C main loop is the source's own, read and modelled in Python; its sleep race is corrected (Appendix A). Numbers are recomputed in `check/check.py`.
- **Invented numbers are labelled.** The 1.8 V example, the stove sums, the sprint-or-stroll costs, the wake-up cost and the watchdog times are tagged *for example* on screen.
- **Short gaps between scenes,** about 0.6 s. **Four pause beats** (S2.3, S3.3, S5.2, S7.2), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below.
- **The world is a polar research station through the long winter,** living on one delivery of fuel. Huts are the parts of a system; the fuel store is the battery; rooms are closed off and heaters turned down; instruments wake only for their reading; a night alarm bell wakes the command hut; a small sentry post wakes the big generator. The station is drawn as **huts, lamps, stoves and instruments, never people**, and no animals. No lanterns. Circuits, code and sums stay plain. Everything from the station is tagged *illustration*.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **The fuel gauge** | The battery: a tall amber gauge at the right edge, from S0.1 on. It only moves when a sum says it should |
| R2 | **The command hut** | The processor. Window lit and stove burning when awake; window dark and stove banked to embers when asleep |
| R3 | **The countdown ring** | Pause beats only |

**Heavy effects, each used once for one meaning**

| Effect | Slide | Meaning |
|---|---|---|
| `exposure` | S2-2 | The meter's range against the current: too dark reads zero, too bright blows the fuse |
| `dropShadow` | S2-5 | The measuring resistor shades the thing it measures (burden voltage) |
| `grayscale` | S4-1 | A part with its power cut: colour is power |
| `lensBlur` | S5-4 | The cheap slow clock is imprecise; checking it against the crystal brings it into focus |
| `duotone` | S6-2 | Asleep: the command hut in only two colours, ember and night |
| `speckle` | S6-3 | A sleep current below the meter's floor: only the meter's own noise is left |

None is used by the outlines of the same book's chapters 6, 7 and 8.

**Libraries from `JS_ANIMATION_CAPABILITIES.md`:** three.js for the station in S0.1 and S9.1 and a T10-style bloom grid in S6.1; a D3 log scale in S2.4; Rough.js for the hand-drawn logbook (S3.2); Rapier "two futures" with falling snow in S7.3; Matter.js for the hourglass (S8.2) and an M05-style gate (S8.3). Everything else is the plain kit.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 20½ min: 10 parts, 36 beats, four 4 s pauses (narration ≈ 16,300 characters at 13.5 a second ≈ 20.2 min, plus pauses and gaps ≈ 20.8 min; see Appendix C) |
| **Audience** | Someone who has made a small device work and now has to make it run for months on a battery |
| **Thesis** | Energy is power multiplied by time, so there are two levers: draw less, and be on for less. You can't improve what you can't measure, and a sleeping board is very hard to measure. Do the budget before you build. Then switch off what isn't needed, slow what must run, and above all sleep, waking only when an interrupt rings the bell, and as rarely as you can |
| **One-line answer** | Measure honestly, budget every state, and spend nearly all the time asleep |

**Terms, each explained once where it first appears**
- **Power**, **watt**, **energy**, **Ohm's law**.
- **Multimeter**, **in series**, **range**, **burden voltage**, **power profiler**.
- **Capacity** (milliamp hours), **average current**, **device state**.
- **Reset**, **pull-up**, **pull-down**, **floating**, **protection diode**, **back-powering**.
- **Clock frequency**, **real-time clock**, **compensation**, **parts per million**.
- **Sleep mode** (idle, deep sleep, hibernation), **interrupt**, **interrupt handler**, **wake-up**, **race**, **watchdog**, **power manager**, **chained processors**.

**Palette.** Snow `#e8eef4` and hut timber `#8a5a3b` on polar night `#0f1a2b`; fuel amber `#d9a441`; ember `#e07a32`; ice blue `#7fb3d5`; switched-off grey `#6b7280`; alarm red `#d9485f`.

**On screen.** One sum at a time, always with units. Small units are written in full the first time (*microamps, µA*). Currents in mA or µA, never mixed in one sum without a conversion shown.

---

## S0. Cold open (~1.1 min) *[p. 382]*

**S0.1: One delivery of fuel**
- *On screen:* title, *Asleep Until the Bell*; *a fixed store · everything spends it*.

> Before the polar winter, a research station gets its last delivery of fuel. Then the sun goes down for months, and that tank is all there is. Every hut, every heater, every instrument draws from it. A battery-powered device lives the same way: one fixed store, and everything you switch on spends it. Making that store last is often harder than building the features. And because the processor is one of the biggest users, the software has a lot to say about it.

*Animation, slide S0-1 · The last light of the season*
- three.js: a low-poly station on a snow plane at dusk: five huts with lit windows, a fuel store on stilts, an instrument mast. The camera drifts slowly once across the front.
- The sun's rim slides under the horizon and the sky goes to polar night. The fuel gauge (R1) rises in at the right edge, full, and its needle begins to fall as every chimney smokes. The title fades up over the snow.

**S0.2: A number, not "as low as possible"**
- *On screen:* *"as low as possible" → never done* · *a goal: e.g. one year on two batteries* · *hardware first, then software*.

> So where do you stop? As low as possible takes forever. Start with a goal you can measure: this must run for a year on two batteries, say. The hardware team does the first part, by choosing parts that sip rather than gulp. Then the software squeezes out the rest. And count the cost of your own time. Hours spent saving a few cents on a processor only pay off if you're building a great many of them.

*Animation, slide S0-2 · Chasing zero*
- A consumption needle creeps toward zero in halving steps: each step half as big and twice as long, while a small counter of *days spent tuning* climbs. It never arrives.
- A red chalk line is drawn across the dial at a target (*for example: 1 year on 2 batteries*). The needle reaches it, a tick appears, and the counter stops.

---

## S1. Power, and time (~1.5 min) *[pp. 382–383]*

**S1.1: Volts times amps**
- *On screen:* P = V × I *(watts = volts × amps)*; *for example:* 10 mA at 3.3 V = **33 mW** · 10 mA at 1.8 V = **18 mW** *(45% less)*.

> First, some words. Power, in watts, is voltage multiplied by current: volts times amps. That's why a processor's core often runs at one point eight volts while the rest of the board runs at three or five. The core draws a lot of current, so a lower voltage means less power. Ten milliamps at three point three volts is thirty-three milliwatts. At one point eight, it's eighteen. Nearly half gone.

*Animation, slide S1-1 · A pane of clear glass*
- A frosted hut window. A rectangle of clear glass is melted in it: its width is the current, its height the voltage, and its area is labelled in milliwatts.
- The voltage drops from 3.3 to 1.8. The top edge of the clear patch comes down, and frost grows back over 45% of it. The width never changes.

**S1.2: Power times time**
- *On screen:* W = P × T *(joules = watts × seconds)*; *for example:* 40 mW for 1 h = 10 mW for 4 h = **144 J**.

> Power is a rate. What empties the battery is energy: power multiplied by time. Forty milliwatts for one hour uses exactly as much as ten milliwatts for four. So there are two ways to make a battery last. Draw less while you're on. Or be on for less time. Keep that pair in mind. Nearly everything that follows is one or the other.

*Animation, slide S1-2 · Two stoves, one measure*
- Two stoves side by side: one with a tall flame, one with a low flame a quarter of the size. Under each, spent fuel drips into a glass measuring jar.
- The tall flame goes out after one hour's sweep of a bar; the low one burns on for four. The two jars finish level, at the same line: *144 J*.

**S1.3: Four knobs, and a trap**
- *On screen:* V = I × R; *voltage · resistance · current · time*; *at 3 V:* 1 kΩ → 3 mA, 9 mW · 500 Ω → 6 mA, **18 mW**.

> Put those together with Ohm's law, voltage equals current times resistance, and you can list four things to reduce: voltage, resistance, current and time. Careful with resistance. With the voltage fixed, a lower resistance lets more current through. Halve it, and the power doubles. What you really want is parts that draw less current. Voltage and resistance are mostly settled when the parts are chosen. Current and time are where the software comes in.

*Animation, slide S1-3 · The hotter coil*
- A control board with four dials: *voltage, resistance, current, time*. Below it, a heater coil on a fixed 3 V supply glows dull red.
- The *resistance* dial is turned down from 1 kΩ to 500 Ω. The coil brightens to orange, its current reads 6 mA and its power 18 mW, and a red tag, *trap*, swings from that dial. Then *current* and *time* get a small tag, *software*, and the other two a tag, *chosen with the parts*.

---

## S2. Measuring it (~3.4 min) *[pp. 383–387, Figure 13-1, Table 13-1]*

**S2.1: Unplug everything**
- *On screen:* *one power wire, one ground* · ✗ *debugger* · ✗ *serial cable*.

> You can't improve what you can't measure, and small currents are hard to measure. Start by unplugging everything. The debugger may be feeding the processor power from your computer, and your reading will look better than it is. Even a serial cable joins two grounds that aren't quite the same, and that can shift the number. One power wire and one ground. Nothing else.

*Animation, slide S2-1 · The borrowed cable*
- An instrument hut on a sled, with three cables trailing off-screen: *power*, *debugger*, *serial*. The debugger cable runs to a box with its own small fuel can. A reading on the hut's wall shows a flattering low number.
- The debugger cable is unplugged and the reading jumps up to its honest value. The serial cable goes next: its far end sits on a slightly higher drift of snow (a different ground), and as it's unplugged the reading stops wavering. Two cables are left.

**S2.2: The meter in the line**
- *On screen:* *meter in series, set to current* · *ranges: µA · mA · 10 A* · *too high: reads 0* · *too low: blown fuse*.

> A good multimeter can measure current directly. Put it in the line, in series, so that everything the board draws goes through it. Most meters need the probe moved to a different socket for this, which is easy to forget. Then choose a range. Too high, and a small current reads zero. Too low, and a large current blows the meter's fuse. A cheap meter handles milliamps. A good one reaches hundreds of microamps. Sleep currents can be smaller still.

*Animation, slide S2-2 · Over and under*
- The circuit as drawn plainly: supply, meter, board, ground. The red probe is lifted from the volts socket to the amps socket.
- The range dial clicks to *10 A*: the display reads *0.00*, and `exposure` pulls the whole frame down until there's nothing to see. It clicks to *µA*: `exposure` blows out to white, and a fuse cartridge on the meter pops. It settles on *mA*, the exposure returns to normal, and the display reads *12.0 mA* (*for example*).

**S2.3: Pause: what's the current?**
- *On screen:* *board in series with 100 Ω* · *meter on volts: 4.5 mV* · I = ?; the ring.

> There's a gentler way. Put a small resistor in the line, and set the meter to measure the voltage across it. Meters are better at voltage, and Ohm's law turns it back into current. Here the resistor is a hundred ohms, and the meter reads four point five millivolts. How much current is the board drawing? <gap 4>

*Animation, slide S2-3 · The resistor in the line*
- The circuit with a 100 Ω resistor between supply and board, the meter's two leads across the resistor, reading *4.5 mV*. An empty box beside it: *I = ?*. Then it's still.

**S2.4: Answer: forty-five microamps**
- *On screen:* 4.5 mV ÷ 100 Ω = **45 µA**; *12 mA × 1 Ω = 12 mV* · *23 µA × 1 Ω = 23 µV* · *34 µA × 10 Ω = 340 µV* · *45 µA × 100 Ω = 4.5 mV*.

> Forty-five microamps: the voltage divided by the resistance. The same current flows through the resistor and the board, so measuring one measures the other. The trick is choosing the resistor. Twelve milliamps through one ohm gives twelve millivolts: easy. Twenty-three microamps through one ohm gives twenty-three microvolts, and most meters can't see that. Thirty-four microamps through ten ohms needs a very good meter. Forty-five through a hundred is easy again.

*Animation, slide S2-4 · The readable band*
- D3 log scale, standing vertically, from 1 µV to 1 V, one decade per notch. A broad band is shaded *most meters* (1 mV and up), and a thin one below it *a very good meter* (0.1 mV to 1 mV).
- The four rows drop onto the scale one at a time, each a marker with its current and resistor: 12 mV lands in the broad band, 23 µV falls through into the dark below, 340 µV catches in the thin band, 4.5 mV lands back in the broad one.

**S2.5: The resistor takes its share**
- *On screen:* *10 Ω: 3 mA × 10 Ω = 30 mV (1%)* · *100 Ω: 3 mA × 100 Ω = 300 mV (10%): the board gets 2.7 V* · *burden voltage* · *production: 0 Ω*.

> But the resistor isn't just watching. It's in the circuit, and it takes its own share. Run the board at three milliamps through that hundred-ohm resistor, and three hundred millivolts are lost across it. That's a tenth of a three-volt supply. The board now gets two point seven, and may behave differently. That's called burden voltage. So keep the resistor on development boards, and fit a zero-ohm one, which is just a wire, on production boards. And measure the resistor's real value afterwards. They're only accurate to a few percent.

*Animation, slide S2-5 · The gatehouse's shadow*
- The supply line runs from the fuel store to the board's hut, through a small gatehouse labelled with the resistor's value. A bar beside it splits the 3 V between gatehouse and hut.
- The gatehouse grows from 10 Ω to 100 Ω. Its `dropShadow` lengthens across the hut, and the hut's share of the bar shrinks from 2.97 V to 2.7 V. Then the gatehouse is lifted away and a plain plank, *0 Ω*, is laid in its place. The shadow is gone.

**S2.6: Too wide for one range**
- *On screen:* *asleep 0.9 µA · awake 3 mA: 3,333 times* · *100 kΩ: asleep 90 mV ✓ · awake would need 300 V ✗* · *a meter shows now; a profiler shows over time*.

> Now the hard part. A board that sleeps might draw under a microamp, and three milliamps when it's awake. That's over three thousand times more. A resistor big enough to see the sleep, say a hundred thousand ohms, gives a healthy ninety millivolts. But when the board wakes, it would need three hundred volts across that resistor. The board browns out instead. And a meter shows only this instant. It can't show the short blips of waking. Power profilers exist for exactly this. They switch ranges for you, and draw the current over time.

*Animation, slide S2-6 · The brownout*
- The board's hut asleep behind a 100 kΩ gatehouse; the meter reads a steady *90 mV*.
- The hut tries to wake. Its window flickers up, sags, and dies twice, while a small label beside the gatehouse reads *needs 300 V · has 3 V*.
- On "over time", a strip opens under the meter and draws the true current as a flat line with sharp blips, the shape the single number could never show.

---

## S3. The budget (~2.8 min) *[p. 388]*

**S3.1: What's in the tank**
- *On screen:* *AA: 1.5 V, about 3,000 mAh* · *30 mA → 100 h (about 4 days)* · *300 mA → 10 h* · *3,000 mA → not even 1 h*.

> Next, the budget. A battery is rated by its voltage and its capacity. An alkaline double-A is about one and a half volts and three thousand milliamp hours. Capacity is current multiplied by time. At thirty milliamps, it lasts about a hundred hours, four days. At three hundred, ten hours. At three thousand, the sum says one hour, but you won't get it. A battery can't deliver everything at any speed. Its datasheet says how hard it can be drawn.

*Animation, slide S3-1 · The narrow spout*
- The fuel gauge (R1) becomes a full tank marked *3,000 mAh*, feeding one burner. A wall calendar beside it flips as the tank empties.
- At 30 mA, the calendar turns four days. Refilled, at 300 mA it turns ten hours. At 3,000 mA, the tank's spout can't pour that fast: the burner sputters and the calendar stops short. A tag on the spout: *datasheet: peak current*.

**S3.2: A logbook with columns**
- *On screen:* rows *screen · processor · radio*, columns *on · asleep · sending*: screen 12 / 0 mA; processor 0.6 mA / 80 µA; radio *from its datasheet*; totals **12.6 mA** · **0.08 mA**.

> To fill in that sum, list the parts that use power, and find their currents. Currents add, as long as the parts run at the same voltage. A screen at twelve milliamps and a processor at point six make twelve point six. But each part changes with what it's doing. A screen that's off draws nothing; a sleeping processor, about eighty microamps. So give your spreadsheet a column for each state of the device: on, asleep, and perhaps sending, if there's a radio. These aren't the states in your code. They're the few modes a user would notice.

*Animation, slide S3-2 · The station logbook*
- Rough.js: a logbook page is ruled by hand, lines drawing themselves on: one row per part, one column per state.
- The entries are written in as they're said. Each column's total is underlined twice and written at its foot. A small station map beside the page ticks each hut as its row is filled.

**S3.3: Pause: the average**
- *On screen:* *on: 12.6 mA for 1% of the time* · *asleep: 0.08 mA for 99%* · *average = ?* · *a 3,000 mAh AA lasts = ?*; the ring.

> Then decide how long the device spends in each state, and work out the average. Say it's on one percent of the time and asleep for the rest. On is twelve point six milliamps, and asleep is eighty microamps. What's the average current, and roughly how long would one double-A last? <gap 4>

*Animation, slide S3-3 · One day on a dial*
- A 24-hour dial with a thin ember wedge for *on* (1%) and the rest in ice blue for *asleep*. The two column totals from the logbook sit beside it, and two empty boxes. Then it's still.

**S3.4: Answer: about a fifth of a milliamp**
- *On screen:* 0.01 × 12.6 + 0.99 × 0.08 = 0.126 + 0.079 = **0.205 mA**; 3,000 mAh ÷ 0.205 mA ≈ 14,620 h ≈ **609 days**; *always on: about 10 days*; *sleep is 39% of the average*.

> About point two milliamps. One percent of twelve point six is point one two six. Ninety-nine percent of point oh eight is a little under point oh eight. Together, point two oh five. Three thousand milliamp hours divided by that is about six hundred days. Left on all the time, the same battery lasts ten. And look at the sleep. It's almost forty percent of the total, so the sleep current matters nearly as much as the time spent awake.

*Animation, slide S3-4 · Levelling the snow*
- The day as a chart of current against time: a tall, thin ember block (on) at the left, and a long, low ice-blue slab (asleep).
- A plank sweeps across from left to right and levels both into one flat layer of snow at 0.205 mA, with the area kept. The layer stays two-coloured, ember and ice in the ratio 61 to 39.
- The fuel gauge (R1) counts down *609 days*; a ghost gauge beside it, *always on*, empties in *10*.

**S3.5: Run it backwards**
- *On screen:* *1 year = 8,760 h* · 3,000 ÷ 8,760 = **0.342 mA** *allowed* · *8.22 mAh a day: sleep 1.92, left 6.30* → **about 30 min a day awake**; the five questions.

> You can run the sum backwards too. Say the battery must last a year. Three thousand milliamp hours over eight thousand, seven hundred and sixty hours allows an average of point three four milliamps. Sleep takes its share first. What's left buys about half an hour awake a day. If that isn't enough, go back to the questions. How big and how costly can the battery be? How long between changes? What draws the most? What are the device's states, and how long can it spend in each?

*Animation, slide S3-5 · The daily ration*
- The tank divides into 365 small ration cups in rows. One cup comes forward: *8.22 mAh*.
- A scoop for a whole day asleep is taken out first, *1.92 mAh*. What's left is poured into a bar marked in minutes of being awake, and it fills to *30 min*.
- The five questions are written down the margin of the logbook page, one at a time.

---

## S4. Switch it off (~2.3 min) *[pp. 388–390]*

**S4.1: Shut the rooms you're not using**
- *On screen:* *no power: no current* · *held in reset: nearly none (check the datasheet)* · *coming back costs time and energy*.

> Now to save it. The easiest saving is to switch off what isn't needed. A chip with no power draws no current. If you can't cut its power, holding it in reset nearly does the job, but check its datasheet. If there's external memory, copy what you need into the processor, and power the memory down. The catch is the way back. Most chips need time to wake from reset, and waking costs energy. Analog to digital converters are slow to restart, but they're often heavy users, so it's usually worth it. Weigh it in that spreadsheet.

*Animation, slide S4-1 · A closed hut*
- The memory hut: the station's small crane swings its three crates across to the command hut (R2). Then its supply line is unclipped, and the hut drains of colour with `grayscale`, window to roof.
- Next door, the converter hut has its door barred, *reset*: a tiny pilot flame stays lit. When it's unbarred, a long *restarting* bar fills before its window lights.

**S4.2: The spare pins**
- *On screen:* *best:* input with pull-down → output low → input with pull-up · ✗ *fighting a resistor on the board* · ✗ *a floating input*.

> Unused pins leak a little too. The best setting is usually an input with its internal pull-down resistor. Next best, an output driven low. Next, an input with a pull-up, which still leaks only slightly. One pin saves almost nothing, but forty of them add up. If a pin already has a resistor on the board, set the internal one to match. A pull-up inside fighting a pull-down outside wastes current all day. And don't leave an input floating. It can drift halfway and draw more, not less.

*Animation, slide S4-2 · Dampers on the stovepipes*
- A long hut with eight stovepipes on its roof, one for each spare pin, each trailing a thin plume of heat.
- One by one the dampers are set: closed (*pull-down*), capped (*output low*), nearly closed with a faint wisp (*pull-up*). One pipe's damper has two springs pulling opposite ways and a steady plume: one spring is unhooked and it shuts. The last pipe has no damper at all and puffs unevenly, until one is fitted.

**S4.3: Don't feed a sleeping chip**
- *On screen:* *chip switched off* · *its input held high → protection diode → powered from the side, may be damaged* · *drive those lines low*.

> One warning. When a chip is switched off, look at the pins that connect to it. If the processor holds one of those lines high, current can find its way into the unpowered chip through its protection diodes. It powers the chip from the side, badly, and can damage it. So lines to a switched-off chip go low: an input with a pull-down, or an output driven low. Never high, and not pulled up.

*Animation, slide S4-3 · A light in an empty hut*
- A dark hut, switched off, joined to the command hut by one signal line. The line turns ember: *high*.
- Current creeps along it and through a one-way flap in the dark hut's wall, drawn as a diode. The hut's lamp glows faintly where no lamp should, and a hairline crack runs up its wall.
- The line is set low. The glow dies; the crack stays.

**S4.4: Inside the processor**
- *On screen:* *using that second SPI port?* · *block powered off: best* · *block's clock stopped: still good*.

> The same goes for the processor's own parts. Are you using that second S P I port? Many processors let you switch off blocks inside the chip. Sometimes you can turn a block off completely, which is best. Sometimes you can only stop its clock, which is still pretty good: a block whose clock isn't ticking does almost nothing, and draws very little. The processor's manual says which you get.

*Animation, slide S4-4 · Stop the clock in one room*
- The processor as a floor plan of small rooms: *core, timer, UART, SPI 1, SPI 2, converter*. Each room has a small wall clock ticking and a warm glow.
- In *SPI 2*, the clock's hands freeze and the glow drops to a faint pilot: *clock stopped*. Then its supply is cut and the room goes dark: *off*.

---

## S5. Slow down (~2.7 min) *[pp. 390–391]*

**S5.1: Turn the speed down**
- *On screen:* *switching power rises with the clock* · *10% slower: up to about 10% less* · *slow · medium · fast*.

> Slowing down saves power too. Every clock you control counts, but the processor clock most of all. The power a chip spends switching rises with its clock, so ten percent slower saves up to about ten percent. Of course, a slower clock gives you fewer cycles to get the work done. If the processor must always be on, watching something, slowing it may be the biggest saving you have. And you don't need a smooth range. Three speeds, slow, medium and fast, chosen by what's happening, often do.

*Animation, slide S5-1 · The governor*
- The generator's flyball governor spins on top of its shed, with a fuel-rate dial beside it and a lever with three notches: *slow, medium, fast*.
- The lever drops a notch: the balls fall inward, the spin slows, the dial falls with it. A gust tagged *event* knocks the lever up to *fast*; the balls fly out. When the gust has passed, it drops back to *slow*.

**S5.2: Pause: stroll or sprint?**
- *On screen:* *one job: 1,000,000 cycles, every second* · *awake: 0.5 mA + 0.2 mA per MHz* · *asleep: 1 µA* · *8 MHz, then sleep? or 1 MHz all the time?* (*for example*); the ring.

> But slow isn't always better. Here's a job of a million cycles, once a second. Awake, the processor draws half a milliamp just for being on, plus point two milliamps for every megahertz. Asleep, one microamp. Option one: run at eight megahertz, finish quickly, and sleep. Option two: run at one megahertz, and take the whole second. Which uses less? <gap 4>

*Animation, slide S5-2 · Two tickets*
- Two identical instrument huts, each with a job ticket pinned to the door: *1,000,000 cycles*. One hut's speed plate reads *8 MHz*, the other *1 MHz*. The cost card hangs between them. Then it's still.

**S5.3: Answer: sprint, then sleep**
- *On screen:* *8 MHz:* 0.125 s × 2.1 mA + 0.875 s × 0.001 mA ≈ **0.263 mA** · *1 MHz:* 1 s × 0.7 mA = **0.7 mA** · *the work: 0.2 mA·s in both* · *10% slower here: 2.1 → 1.94 mA, 7.6% less*.

> Sprint, then sleep. At eight megahertz, the job takes an eighth of a second at two point one milliamps, and then the processor sleeps. That averages about a quarter of a milliamp. At one megahertz, it's point seven for the whole second, nearly three times as much. The work itself costs the same either way. What differs is the half milliamp the processor spends just being awake, and the slow one pays it all second long. That's also why the ten percent rule is "up to". Here, ten percent slower saves under eight.

*Animation, slide S5-3 · Same work, different idling*
- Two charts of current over one second: the sprint is a tall, narrow block, then almost nothing; the stroll is a low block the whole way.
- Each block splits horizontally into an ember layer, *the work*, and a grey layer, *being awake*. The two ember layers are lifted out and set side by side: they're the same size, *0.2 mA·s*. The grey layers are left: a sliver against a slab.

**S5.4: Two clocks**
- *On screen:* *slow: 32,768 Hz = 2¹⁵* · *fast crystal: 50 MHz* · *counted in one second: 32,760* → *244 ppm, about 21 s a day* · *half a tick unseen: about 1.3 s a day* · *a pulse per second from a satellite receiver*.

> Many low-power systems have two clocks. A slow one, thirty-two thousand, seven hundred and sixty-eight ticks a second, keeps a real-time clock going while everything else sleeps. That's two to the fifteen, so a fifteen-bit counter rolls over once a second. It's frugal, but it drifts with temperature. A fast crystal is more accurate. So use the fast clock to check the slow one: count slow ticks during one accurate second. Say you get thirty-two thousand, seven hundred and sixty. Left alone, that's twenty-one seconds a day off. Now you know to expect that many. It's never better than your best clock, and you'll redo it as the temperature changes. A satellite receiver's pulse, once a second, can do the same job.

*Animation, slide S5-4 · Into focus*
- Two tick rulers, one above the other: the fast crystal's ticks fine and sharp; the slow clock's wide ticks under heavy `lensBlur`.
- A one-second gate from the fast ruler opens over the slow one, and a counter runs to *32,760* against an expected *32,768*. The correction is applied, and the slow ruler's blur eases, but only as far as the fast one's sharpness. A thermometer beside it rises, and a little blur creeps back.
- A single blink from high above, once a second: *pulse per second*.

---

## S6. Sleep (~2.0 min) *[pp. 391–394, Figure 13-2]*

**S6.1: How deep to sleep**
- *On screen:* *slow down → idle → deep sleep → deep hibernation → off* · *less power ↓ · longer to wake ↓*.

> Even slowed down, a running processor burns power. If it spends most of its time waiting, let it sleep, and let an interrupt wake it. Processors offer a ladder. Slow the clock right down, to hundreds of hertz. Idle: the core stops, but timers, peripherals and memory stay on, and any interrupt wakes it. Deep sleep: some peripherals go too, so don't switch off the one that's meant to wake you. Deep hibernation: almost everything off, memory not to be trusted, and only a wake pin or a few interrupts can start it. And off. Each step down saves more, and takes longer to wake.

*Animation, slide S6-1 · Lights across the dark*
- three.js, T10-style bloom: the processor as a dark grid of blocks seen from above, like the station's huts on a winter night: *core*, *peripherals*, *timers*, *memory*, *registers* and one small *wake pin* block. Every powered block glows (emissive above 1, bloom threshold 1).
- At each rung, one group's glow fades to nothing, in the source's order, and a *time to wake* bar beside the grid lengthens. At *deep hibernation* only the registers and the wake pin still glow; at *off*, the last light goes out.

**S6.2: Sleep until the bell**
- *On screen:* the flow, redrawn: *sleep → interrupt → handler: note the cause, stay awake → cause 1? handle, clear → cause 2? handle, clear → anything left? → sleep*.

> So the program is built around sleeping. The processor sleeps. An interrupt arrives: a timer, a button, a converter with a reading ready. An interrupt is a signal that makes the processor stop and run a short handler. This handler does almost nothing. It notes the cause, keeps the processor awake, and returns. Then the main loop runs. It checks each cause, does the work, and clears it. When nothing is left, it goes back to sleep. The aim is simple: spend as much of the time asleep as you can.

*Animation, slide S6-2 · Two colours for the night*
- The command hut (R2), asleep, with the flowchart drawn plainly beside it. `duotone` renders the hut in only two colours, ember and night blue.
- A bell on a post rings. Colour floods back into the hut, and the flowchart's path lights box by box: a cause is noted, handled and cleared. At *anything left? no*, the duotone settles over the hut again.

**S6.3: From three milliamps to under one microamp**
- *On screen:* *waiting in a loop: 3 mA × 3 V = 9 mW; 100 Ω shows 300 mV* · *asleep between ticks: 0.9 µA × 3 V = 2.7 µW (datasheet); 100 Ω would show 90 µV* · *3,333 times less* · *the light blinks twice a second either way*.

> Try it with a timer that toggles a light twice a second. First, wait for the timer in a loop. One test board drew three milliamps at three volts, nine milliwatts, and the hundred-ohm resistor showed three hundred millivolts. Then let it sleep between ticks. From the outside, nothing changed: the light blinked just the same. But the meter showed nothing at all. The datasheet says about point nine microamps, under three microwatts. That's more than three thousand times less, and each wake-up was too quick to register.

*Animation, slide S6-3 · Below the meter's floor*
- Two meters side by side, each under a small light blinking at the same rate. *Waiting in a loop*: a crisp *300 mV*.
- *Asleep*: the digits dissolve into `speckle`, the meter's own noise; nothing steady is left to read. Above both, the two lights go on blinking in step: from outside, the boards are the same.

---

## S7. The loop that sleeps (~2.1 min) *[pp. 394–395]*

**S7.1: The loop in code**
- *On screen:* the source's code:

```c
volatile uint16_t gInterruptCause = 0; // bitmasked flags: which interrupt has occurred

void main() {
    uint16_t cause;
    Initialize();
    while (1) {
        InterruptsOff();                 // atomic, interrupt-safe read
        cause = gInterruptCause;
        InterruptsOn();
        while (cause) {
            // each handler clears its bit in gInterruptCause
            if (cause & 0x01) { HandleSlowTimer(); }
            if (cause & 0x02) { HandleADCConversion(); }
            FeedWatchdog();              // while awake, keep the watchdog happy
            InterruptsOff();
            cause = gInterruptCause;
            InterruptsOn();
        }
        InterruptsOff();                 // read again, with no new interrupts
        if (gInterruptCause == 0) {
            InterruptsOn();
            GoToSleep();                 // an interrupt wakes it and the loop runs
        }
        InterruptsOn();
    }
}
```

> Here's that main loop in C. Each interrupt sets one bit in a shared variable, the cause. The loop switches interrupts off, copies the cause, and switches them on again, so the copy can't change halfway. While the copy isn't zero, it handles each bit that's set, hex one for the slow timer, hex two for the converter. It feeds the watchdog, and reads the cause again, because new interrupts may have arrived in the meantime. Then it checks once more, with interrupts off, before going to sleep.

*Animation, slide S7-1 · The annunciator board*
- Beside the code, a wooden annunciator board with two drop-flags: *0x01 slow timer* and *0x02 converter*. Below it, the cause as eight bits.
- Two bells ring and both flags drop: `0000 0011`. As each code line lights up with the narration, its handler lifts its flag back into place: `0000 0001`, then `0000 0000`. The last block of lines lights, and the hut's window dims.

**S7.2: Pause: the gap**
- *On screen:* the last block highlighted; an arrow between `InterruptsOn();` and `GoToSleep();`: *the timer fires here?*; the ring.

> Look closely at the end. Interrupts go off, the cause is checked, and it's zero. Then interrupts go back on, and the processor goes to sleep. Suppose the timer fires just then: after the check, but before the sleep. What happens? <gap 4>

*Animation, slide S7-2 · The gap*
- The last six lines enlarged, with a small arrow pointing into the space between `InterruptsOn();` and `GoToSleep();`. The annunciator's flags are all up. Then it's still.

**S7.3: Answer: a missed bell**
- *On screen:* *the handler sets its bit → the processor sleeps anyway → the work waits for the next interrupt* · *fix: enable interrupts and sleep in one step* (*sketch*): `EnableInterruptsAndSleep();`.

> The handler sets its bit and returns. Then the processor goes to sleep anyway, with work waiting. Nothing looks at that bit until some other interrupt comes along, and if that was the only one, it may wait forever. Switching interrupts off first doesn't save it. An interrupt that arrives after the check just waits, and is let in right before the sleep. The fix is to switch interrupts on and go to sleep in a single step. Most low-power processors have a way to do exactly that. Look for it in the manual.

*Animation, slide S7-3 · Two futures from one bell*
- Rapier "two futures" (untried): the world is snapshotted at the instant the timer's bell rings in the gap, with the *0x01* flag just dropped. The frame splits, and both halves are restored from that same snapshot.
- Left, *as written*: the command hut goes dark anyway. Time-lapse: Rapier snow bodies fall and pile up on its roof while the flag hangs there, unanswered.
- Right, *one step*: the two code lines above it slide together into `EnableInterruptsAndSleep();`, labelled *sketch*. The same bell lights the hut's window at once, and the same falling snow slides off its warm roof.

**S7.4: Why the loop does the work**
- *On screen:* *short handlers: a responsive system* · *print the cause each pass: a record of what woke it* · *interrupts during a handler: picked up next look*.

> Why not do the work inside the interrupts? Because short handlers keep the system responsive. A long one holds everything else up. And a loop that turns around sleeping and causes is easy to debug. Print the cause on every pass, and you get a record of what woke the device, and when. Interrupts that arrive while a handler is running aren't lost either. They set their bits, and the loop picks them up on its next look.

*Animation, slide S7-4 · The ticker tape*
- A paper tape feeds out of the command hut, printing the cause on each pass: `01 · 00 · 02 · 00`.
- During one *slow timer* handler, the converter's bell rings. The tape's next line prints `02`, and it's handled before the hut sleeps.

---

## S8. Wake rarely (~2.4 min) *[pp. 395–396]*

**S8.1: Who says how deep?**
- *On screen:* *power manager: a table of callbacks* · *each module can rule out deeper levels* · *sleep as deep as the most cautious allows* · *radio sending → idle only; bus busy → deep sleep at most*.

> With several sleep levels, the loop has to choose one, and the answer may depend on things scattered all over the code. The radio is in the middle of sending. A bus is still busy. One tidy answer is a small power manager with a table of callbacks. Every module that might object registers one. Before sleeping, the manager asks them all, and each can rule out the deeper levels. The device sleeps as deeply as the most cautious one allows.

*Animation, slide S8-1 · Pegs on the depth gauge*
- A vertical gauge of sleep levels, *idle* at the top and *deep hibernation* at the bottom. Three huts send a peg each: the radio hut pegs *idle*, the bus line pegs *deep sleep*, the display leaves its slot empty.
- A marker sinks down the gauge and stops at the highest peg: *idle*. The radio finishes sending and pulls its peg out; the marker sinks to *deep sleep* and stops on the bus's peg.

**S8.2: The watchdog at night**
- *On screen:* *watchdog on while asleep: costs power, and you must wake to feed it* · *off while asleep: no safety net* · *if on: a timer wakes you first* (*for example: wake at 6 s, timeout 8 s*).

> And the watchdog? It's a timer that resets the processor unless the code keeps feeding it: a safety net for code that has gone wrong. Asleep, you have to choose. Let it keep running, which costs a little power and means waking up to feed it. Or let it sleep too, and go without the safety net while you sleep. If it runs, set a timer to wake you before it expires. The timer only wakes the loop, and the loop does the feeding, so the watchdog now checks that waking up still works. Some processors simply stop their internal watchdog in deep sleep.

*Animation, slide S8-2 · The hourglass on the lever*
- Matter.js: an hourglass of sand stands on a trip lever wired to the station's restart switch. If it empties, the lever tips. Feeding the watchdog is turning it over.
- Night, option one: the hourglass is laid on its side. The sand stops, and so does the protection: a tag reads *no safety net*. Option two: it keeps running, and an alarm set at *6 s* of *8 s* wakes the command hut, which turns it over with sand to spare.

**S8.3: Don't get up for every little thing**
- *On screen:* *each wake-up: 2 ms at 3 mA = 6 µA·s* (*for example*) · *once a second: 6 µA, 6.7 times the 0.9 µA sleep* · *two timers: 12.9 µA → one: 6.9 µA (47% less)*.

> Every wake-up has a cost, and the deeper the sleep, the bigger it is. Say waking takes two milliseconds at three milliamps before any useful work. Once a second, that's six microamps on average, nearly seven times the sleep current itself. Two housekeeping jobs on two timers wake you twice. So if a job isn't urgent, let it ride along with another one. When you're awake anyway, check whether enough time has passed, do it, and reset its timer. One wake-up instead of two saves nearly half.

*Animation, slide S8-3 · One opening, two jobs*
- Matter.js, M05-style gate: two balls, *job A* and *job B*, roll down a sloping rail to the command hut's door. The door is a gate, and every opening is a wake-up that costs a puff of warm-up fuel, *2 ms at 3 mA*. Each job has its own timer, so the gate opens twice a second, once for each ball: two puffs.
- Job B's timer is removed. Its ball rolls up behind job A's and waits against it; at the next opening both roll through together: one puff. A small meter drops from *12.9 µA* to *6.9 µA*.

**S8.4: A small sentry**
- *On screen:* *small processor: buttons, battery, alarm clock* · *it decides: handle it, or wake the big one* · *the big one: more power to wake, and slower*.

> Some designs go further, with two processors. A big one does the heavy work, but it costs a lot to wake, especially if it has an operating system to bring up. A small, very frugal one keeps watch. It checks the buttons, watches the battery and shuts things down when it runs low, and keeps the alarm clock. Both sleep as much as they can. Every interrupt goes to the small one first, and it decides: deal with it itself, or wake its big partner.

*Animation, slide S8-4 · The sentry post*
- A tiny sentry post on a ridge, with one small lamp, above a big generator shed that is dark and cold.
- Three signals arrive in turn. A button press: the sentry's lamp blinks once and it's done. Low fuel: the sentry switches off one hut by itself. An alarm: the sentry pulls a cord, and the generator's flywheel starts to turn, slowly at first, while a *start-up* bar fills. Then both go dark again.

---

## S9. Close (~0.5 min) *[pp. 382–396]*

**S9.1: Asleep until the bell**
- *On screen:* *Measure it honestly. · Budget every state. · Switch off what you don't need. · Slow down, or sprint and rest. · Sleep, and wake rarely.*

> So here's the plan for the winter. Energy is power times time, so you work on both. Measure honestly: one power wire, the right range, and mind the burden. Do the budget before you build: states, currents, hours. Switch off what isn't needed, and tie down the spare pins. Slow the clock, or sprint and rest. And above all, sleep. The best device spends almost all its life asleep, and wakes only when the bell rings.

*Animation, slide S9-1 · First light*
- The three.js station of S0.1, at the end of the night. As each line is said, one hut changes to match it: one goes grey (*switched off*), one's governor slows, the command hut's stove banks to embers.
- The sun's rim comes back over the horizon. The fuel gauge (R1) has stopped with a margin left above empty. The bell on its post catches the first light.

---

## Appendix A: Corrections and checks

1. **Lower resistance doesn't mean less power (correction).** P. 383 lists "reducing resistance" as a way to save power, quoting P = I²R. That holds only at a fixed current. At a fixed supply voltage, P = V²/R, and a lower resistance draws *more*: at 3 V, 1 kΩ takes 9 mW and 500 Ω takes 18 mW. S1.3 says what's really wanted is parts that draw less current.
2. **"10% slower, 10% less" (qualified).** P. 390 says power is proportional to clock frequency. That holds for the switching part only; leakage and fixed currents don't scale. In the S5.2 example, a 10% slower clock saves 7.6%. S5.1 says "up to about", and S5.3 shows why.
3. **Floating spare pins (caution).** P. 389 offers tri-stating ("just floating") as a fallback for unused pins. A floating digital input can sit halfway between levels and draw extra current in its input stage, so S4.2 says not to leave an input floating.
4. **Pins into a switched-off chip (contradiction).** P. 389 gives the same order for these lines as for spare pins, ending with "input with pull-ups", and then warns not to leave them "pulled-up or set high", because of back-powering. S4.3 keeps the warning: pull-down or output low only.
5. **The main loop can sleep on a set flag (correction).** In the code on p. 395, interrupts are switched on (`InterruptsOn()`) before `GoToSleep()`. An interrupt that arrives after the zero test is taken just before the sleep (if it came while masked, at that `InterruptsOn()`), sets its bit, and the processor then sleeps with work pending until some other interrupt comes. `check.py` steps the loop with one interrupt fired at each point: it is lost when it fires anywhere from the test up to `GoToSleep()`, and never when enabling and sleeping are one step. S7.3 shows the source's lines, then a labelled sketch, `EnableInterruptsAndSleep();`, standing for the processor's own atomic enable-and-sleep. (Whether the gap bites on a given part depends on how its sleep instruction treats an interrupt taken just before it; the safe pattern doesn't depend on that.)
6. **A stray cause bit (not shown).** The inner `while (cause)` has no default: a bit that no handler clears (say `0x04`) keeps it spinning, feeding the watchdog, for ever. Not in the narration.
7. **Deep hibernation (clarified).** P. 392 says RAM is "left in an unstable state, but the processor registers are retained, so the system doesn't need initialization on boot". Anything the program kept in RAM, its stack and variables included, must still be rebuilt. S6.1 says only "memory not to be trusted".
8. **The measured board (left out).** P. 394 names a development kit and processor and says it has four sleep levels; that processor family documents five low-power modes. The video says "one test board" and doesn't count modes.
9. **Burden in the source's own reading.** P. 394's 300 mV across 100 Ω at 3 mA is itself 10% of the 3 V supply. S2.5 uses it as the burden example.
10. **The bigger resistor (added).** P. 394 suggests about 100 kΩ to see 0.9 µA: that gives 90 mV. The source doesn't say that the same resistor would need 300 V when the board draws 3 mA awake. S2.6 adds it, since it *is* the orders-of-magnitude problem of p. 387.
11. **Table 13-1** checks row by row (12 mV, 23 µV, 340 µV, 4.5 mV). Its notes match a 1 mV and 0.1 mV readable floor, which S2.4 uses as *illustration* bands.
12. **Battery sums.** 3,000 mAh ÷ 30 mA = 100 h (4.17 days); ÷ 300 mA = 10 h; 12 + 0.6 = 12.6 mA. The 1% duty cycle, the year-backwards sum and the daily ration (S3.3–S3.5) are worked examples built on the source's own numbers.
13. **Clock compensation.** 32,768 = 2¹⁵ (the footnote's 15-bit counter). The source gives no drift figure for its 32,760; it is 244 ppm, about 21.1 s a day. Half a tick unseen is about 15 ppm, 1.3 s a day. S5.4 shows them.
14. **Power figures on p. 394.** 3 mA × 3 V = 9 mW and 0.9 µA × 3 V = 2.7 µW both check; the ratio is 3,333.
15. **Invented, and tagged *for example* on screen:** 10 mA at 3.3 V and 1.8 V (S1.1), 40 mW and 10 mW (S1.2), the 12.0 mA meter reading (S2.2), the sprint-or-stroll costs (S5.2), the wake-up cost of 2 ms at 3 mA (S8.3), the watchdog's 6 s and 8 s (S8.2), the one-year goal (S0.2).
16. **Left out:** the salary rule of thumb (it's about people), the closing puzzle (it's an interview question), the reading list, the named measurement kit, and the comparison with a desktop computer's sleep and hibernation.

## Appendix B: Spoken forms (ElevenLabs)

| Written | Narration spelling |
|---|---|
| P = V × I | "voltage multiplied by current", "volts times amps" |
| W = P × T | "power multiplied by time" |
| V = I × R | "voltage equals current times resistance" |
| mA, µA | "milliamps", "microamps" |
| mW, µW | "milliwatts", "microwatts" |
| mV, µV | "millivolts", "microvolts" |
| mAh | "milliamp hours" |
| Ω, kΩ | "ohms", "a hundred thousand ohms" |
| AA | "double-A" |
| 1.8 V, 3.3 V | "one point eight volts", "three point three volts" |
| 0.205 mA | "point two oh five" |
| 0.342 mA | "point three four milliamps" |
| 8,760 h | "eight thousand, seven hundred and sixty hours" |
| 32,768, 2¹⁵ | "thirty-two thousand, seven hundred and sixty-eight", "two to the fifteen" |
| MHz | "megahertz" |
| SPI | "S P I" |
| ADC | "analog to digital converter" (on screen *converter* after the first time) |
| `0x01`, `0x02` | "hex one", "hex two" |
| ppm | not spoken; captions only |
| `EnableInterruptsAndSleep()` | not spoken; "switch interrupts on and go to sleep in a single step" |

## Appendix C: Build plan

- Current Remotion layout, script as data with `{cue}` marks and `<gap 4>` at the four pauses. Narration is about 16,300 characters: at 13.5 a second that's about 20.2 minutes, plus 16 s of pauses and 36 × 0.6 s of gaps, about **20.8 min**. If the voice runs as fast as it did for other recent videos (about 17.8 min for an outline estimated at 19), expect about 19½ minutes.
- Take every number from `check/values.json`, written by the same formulas as `check/check.py`. Scale drawings (S1.1 window, S1.2 jars, S2.4 log scale, S3.4 levelling, S3.5 ration, S5.3 split blocks) are computed, never drawn by eye.
- **three.js** (S0.1, S6.1, S9.1): one station model, built once and reused; S6.1 is a separate grid of blocks with `Bloom` (needs `<Settle />`). `toneMapped={false}` for palette colours; `--gl=angle` on the render.
- **Rapier** (S7.3): bake once from one world, `takeSnapshot` at the bell, `restoreSnapshot` for the second run; only the hut's warmth differs. Share one bake per tab and `free()` each world.
- **D3** (S2.4): `scaleLog` for the axis only, drawn in React. **Rough.js** (S3.2): fixed seeds, drawn once and revealed with `strokeDashoffset`, so the lines don't boil. **Matter.js** (S8.2, S8.3): baked once per tab, read by frame; freeze during any hold.
- **Layout:** nothing under the top-left chapter pill (y < 100) or the progress bar (y ≥ 1030). Body text ≥ 26 px, labels ≥ 20 px, code ≥ 26 px. A backing panel behind any text over snow, sky or the 3D station. The fuel gauge (R1) keeps to the right edge, x ≥ 1780, between y = 140 and y = 980, and hides on code slides (S7.1–S7.3).
- `speckle` (S6.3) applies to the asleep meter's display only, not the frame. `duotone` (S6.2) applies to the hut layer only; the flowchart beside it stays in full colour.
- Look at every `@end` frame with real timing before the full render.

## Appendix D: Decisions

- **Title.** *Asleep Until the Bell* is a working title. Alternatives: *Power Times Time*; *The Long Winter*; *Spend It Asleep*.
- **The salary note and the closing puzzle** are left out: one is about the reader's pay, the other is an interview question. The point of the first survives in S0.2 ("count the cost of your own time").
- **The race in the main loop.** It's the source's own code, so it's shown as written, then corrected (S7.2, S7.3). Alternative: show only a corrected loop and drop one pause; that would hide the most useful lesson in the code.
- **Chained processors** have no numbers on screen: the source gives none, and invented ones would add little.
- **Cuts if time is short,** in order: S7.4 (~30 s); S2.1 (~30 s); S4.4 (~30 s); the second half of S5.4, from "It's never better" (~15 s).

## Appendix E: Coverage of the source

| Source | Beats |
|---|---|
| p. 382 why power is hard; a goal, not "as low as possible"; the cost of your time | S0.1, S0.2 |
| pp. 382–383 P = I²R, P = V × I, Ohm's law, W = P × T, the four things to reduce | S1.1–S1.3 |
| pp. 383–384 measuring: disconnect everything; a meter in series (Fig. 13-1 a, b); ranges and fuses | S2.1, S2.2 |
| pp. 385–387 a resistor in series (Fig. 13-1 c), Table 13-1, burden voltage, the zero-ohm resistor | S2.3–S2.5 |
| p. 387 changing current and orders of magnitude; power profilers | S2.6 |
| p. 388 battery capacity; adding currents; device states; time per state; the five questions | S3.1–S3.5 |
| pp. 388–389 turn off peripherals; reset; external RAM; converters | S4.1 |
| p. 389 unused I/O; matching external resistors; back-powering | S4.2, S4.3 |
| pp. 389–390 processor subsystems; clock gating | S4.4 |
| p. 390 slowing the clock; slow, medium and fast modes; slow and steady or sprint and sleep | S5.1–S5.3 |
| p. 391 two clocks; compensation; the pulse per second | S5.4 |
| pp. 391–392 sleep modes | S6.1 |
| pp. 392–394 the interrupt-based flow (Fig. 13-2); the measured board | S6.2, S6.3 |
| pp. 394–395 the main loop in code | S7.1–S7.4 |
| p. 395 a power manager with veto callbacks | S8.1 |
| pp. 395–396 the watchdog while asleep | S8.2 |
| p. 396 avoid frequent wake-ups | S8.3 |
| p. 396 chained processors | S8.4 |
| p. 396 further reading | left out |
| p. 397 the closing puzzle | left out (Appendix D) |
| all | S9.1 |
