# Sealed and Numbered *(working title)*
### Reaching devices you can't touch: three ways across the water, how to know a message arrived whole and came from you, how to send new code to a fleet without sinking a ship, and how to watch and build a million of them

*An outline for one video on Chapter 10, "Building Connected Devices", of Elecia White,* Making Embedded Systems, *2nd ed. (O'Reilly, 2024): `material/Making-Embedded-Systems-2e.pdf`, PDF pp. 282–305. The printed page number is one less. Figures 10-1 to 10-8 were read from the rendered pages. Bracketed page tags are PDF pages, for the builder only. `check/check.py` checks every number, byte pattern and worked example (147 checks pass, including a check of the narration's length and wording) and writes `check/values.json`.*

A video to be rendered (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

**Video (2026-12-18).** Rendered: 42 scenes, 18:53, voiced by Clyde on eleven_v4. The MP4 is `out/sealed-and-numbered.mp4`, with `chapters.txt` and captions (`sealed-and-numbered.srt`) beside it. The player page is `deck/index.html` and the storyboard is `storyboard/index.html` (its stills were deleted after the render).

**Status (2026-12-17).** Outline only. No storyboard, audio or render yet.

- **It is standalone.** It assumes no other video and never mentions one. I squared C, Bluetooth and flash get a few words each where they appear.
- **It never points at its source.** Not "the book", "chapter", "section", "page", "figure", "the author" or "interview question". No forward references.
- **No people**, no named products, vendors, services, places or websites. Protocols (TCP, UDP, Bluetooth Low Energy, Zigbee, Thread, Matter) and ciphers (AES) are named because they are the subject. The anecdotes are told without owners: "one device", "one production run".
- **Nothing is compiled or run.** The checksums, CRCs, digests, key-search times, bootloader behaviour and the puzzle are recomputed by small Python models, and the source's slips are corrected (Appendix A).
- **Short gaps between scenes,** about 0.6 s. **Four pause beats** (S4.3, S5.3, S7.2, S11.1), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below.
- **The world is a harbour and its fleet at sea.** The harbour is the cloud; ships are the devices; the harbour master's relay station on a rock is a gateway; ships passing signals lamp to lamp are a mesh. Messages are sealed, numbered orders; a checksum is a manifest checked against the cargo; new firmware is a set of new charts; the spare flash is a sealed chest in the hold; the factory images are the ship's lifeboat; manufacturing is a shipyard. Crews are never drawn: only ships, flags, lamps, bells and the things on deck. A raider is a black-sailed ship. Code, bytes and sums stay plain. Everything from the harbour is tagged *illustration*.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **The sealed order** | Any message or update bundle: a folded order with its version number on the corner (from S3.2), and a wax seal (from S5.1) |
| R2 | **The harbour chart** | A small chart, bottom right: harbour, relay rock, fleet. The part being discussed lights up |
| R3 | **The ship's two lockers** | One ship in cutaway: the chart room on the upper deck (program flash) and a sealed chest in the hold (spare, or auxiliary, flash). From S6.1 on |
| R4 | **The countdown ring** | Pause beats only |

**Heavy effects, each used once for one meaning**

| Effect | Slide | Meaning |
|---|---|---|
| `waves` | S4-1 | Open water bends a message in transit |
| `colorKey` | S5-2 | Only the lines marked as critical drop out into cipher |
| `rainFall` | S7-1 | Rare hazards falling steadily on a fleet mid-update |
| `lightning` | S7-3 | The one fault: power lost in the middle of a copy |
| `irisWipe` | S8-1 | The circle of ships that has the new charts widens, stage by stage |
| `halftone` | S9-1 | A million ships become printed dots, and the pattern is what you read |

None is used by the outlines of chapters 6, 7 and 8 (`wave` in chapter 7 is a different effect from `waves`). `lightning` is the guide's allowed single "fault" beat.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 20 min: 12 parts, 42 beats, four 4 s pauses (estimate in Appendix C) |
| **Audience** | Someone who has built a device that works on the bench, and now has to put it somewhere they can't reach |
| **Thesis** | Once a device is connected, everything you do to it crosses open water. So pick a way across, number and check every message, seal what matters, send new code in a way that can't leave the device dead, roll it out a few at a time, and watch the whole fleet by its statistics |
| **One-line answer** | Number it, check it, seal it, stage it, and always keep a lifeboat |

**Terms, each explained once where it first appears**
- **Host**, **interface**, **sensor network**.
- **Ethernet**, **Wi-Fi**, **TCP**, **UDP**, **gateway**, **Bluetooth Low Energy**, **mesh**, **modem**, **AT commands**.
- **Data serialization**, **type-length-value**, **protocol version**.
- **Checksum**, **CRC**, **hash**, **digest**.
- **Encryption**, **authentication**, **digital signature**, **public key**, **private key**, **risk analysis**.
- **Bootloader**, **auxiliary flash**, **firmware bundle**, **code-read protection**, **per-unit keys**, **factory reset**, **staged rollout**.
- **Boot cause**, **heartbeat**, **contract manufacturer**, **provisioning**, **onboarding**.

**Palette.** Night sea `#0e1b2a`; chart paper `#efe6d2`; brass `#c9a13b`; sea teal `#2f8f8a`; starboard green `#3fae6a` for good, checked, verified; port red `#d9485f` for trouble; fog grey `#7d8a96`. The raider's sail is `#141414` with a red edge.

**On screen.** Bytes in hex with a small *hex* tag the first time. Versions always written *v1.7*. Every invented number (fleet sizes, failure rates, timings, the buoy's window, the crash counts) is tagged *for example*.

---

## S0. Cold open (~0.5 min) *[p. 282]*

**S0.1: Out of reach**
- *On screen:* title, *Sealed and Numbered*; *connect · check · seal · update · watch · build*.

> Your device works on the bench. Now it's going somewhere you can't follow: a buoy far out at sea, a sensor in a forest, a million homes. From now on, everything you do to it crosses open water. How does it connect? How does it know a message arrived whole, and came from you? How do you send it new code without sinking it? And how do you watch a million of them?

*Animation, slide S0-1 · Casting off*
- A ship at a quay, its mooring line round a bollard marked *bench*. The line is cast off and the ship sails out; the harbour lights shrink behind it.
- At the horizon it becomes one point of light, and dozens more come on around it, one by one, until the dark sea is dotted with a fleet. The title's six words light along the harbour wall.

---

## S1. Just another thing to talk to (~0.8 min) *[p. 282]*

**S1.1: The server is a peripheral too**
- *On screen:* *your processor → a cloud server* · *your processor → a sensor, with its own processor* · *document the interface, even if you write both sides*.

> To your processor, a server in the cloud is just one more thing to talk to, like any chip on the board. Bytes go out, bytes come back. And the sensor you read over I squared C has its own small processor. To that processor, you are the host. So document your interface, even if you write both sides. Then the device and the server can each change, as long as the interface stays put.

*Animation, slide S1-1 · A harbour inside a harbour*
- A ship at sea flashes its lamp to the harbour. The camera pushes in on the ship: on its deck, a small tender flashes to the ship in exactly the same rhythm. The word *harbour* lifts off the big harbour and settles on the ship.
- A sheet of signal codes, *the interface*, is nailed to both masts. The ship's hull is repainted and the harbour wall rebuilt, and the signals still pass, because the sheet hasn't changed.

**S1.2: Together they know more**
- *On screen:* *many small sensors → one picture* · *enough of them silent: useless*.

> Connect enough small sensors, say through a forest, watching for fire, and they build a picture none of them could alone. But that's also the weakness. If they can't talk, the network knows very little. And if enough of them go quiet, it knows nothing useful at all.

*Animation, slide S1-2 · Charting the squall*
- The fleet is spread over a dark sea, each ship showing a wind reading (*illustration*). D3 `contours` rise from the scattered readings into the shape of a storm front, in bands of sea teal.
- Ships go dark one at a time. After each, the contours are recomputed from what's left, and the storm's outline breaks into blobs, then into nothing at all.

---

## S2. Three ways across the water (~2.6 min) *[pp. 282–286, Figure 10-1]*

**S2.1: Straight to the harbour**
- *On screen:* *directly: Ethernet or Wi-Fi* · *TCP: every byte arrives, in order* · *UDP: simpler, no promises*.

> The simplest picture: each device talks straight to the cloud, over Ethernet or Wi-Fi. Ethernet usually means an operating system, with a whole networking stack underneath. Your code talks through one of two protocols. T C P makes sure every byte gets there, in order, and resends what's lost. U D P is simpler, and makes no promises. For a buoy watching for tsunamis, you'll want the reliable one.

*Animation, slide S2-1 · The receipt and the bottle*
- Straight lines run from the harbour to four ships, as in the top row of the source's topology drawing. One ship sends numbered packets; for each, a small green receipt flag flies back. Packet 3 sinks, no receipt comes, and packet 3 is sent again.
- The same ship then tosses messages in bottles. Two wash up at the harbour; one drifts off the edge of the frame, and nobody ever knows.

**S2.2: Radio is hard**
- *On screen:* *installed in November, failing by spring* · *leaves absorb 2.4 GHz* · *buy a certified radio module*.

> Radio is hard, and it depends on everything around it. One device worked when it was installed in November, and slowly stopped as spring came. The trees had grown their leaves, and leaves soak up two point four gigahertz. And when a good radio looks expensive, someone will say, let's build our own. Take how hard you think that could be, and multiply by ten. Buy a certified radio module, and make it cheaper later.

*Animation, slide S2-2 · The headland in spring*
- A coastal mast signals over a headland of bare trees to a ship behind it, with five signal bars beside the ship. A small tide calendar turns from November to May: buds, then leaves fill the branches, and each new leaf eats a little of the beam. The bars fall to none.
- Beside it, a bar labelled *how hard it looks* stretches to ten times its length, out past the right edge of the frame.

**S2.3: Through a relay**
- *On screen:* *device → gateway → cloud* · *the gateway is often a phone, talking Bluetooth Low Energy* · *the gateway's software holds it together*.

> Often a device goes through a gateway, something in between that collects and filters the data. Very often, a phone. The sensor talks to the phone over Bluetooth Low Energy, and an app on the phone talks to the cloud, making sure data gets through and helping with updates. So don't forget the gateway's software. It's the glue. If it's weak, the whole system comes apart.

*Animation, slide S2-3 · The relay rock*
- A harbour master's relay station on a rock halfway out. Small boats around it flash short-range signals; it gathers them into one bundle and sends it on from a tall mast to the harbour.
- On "it's the glue", a crack runs through the relay's lamp and it gutters out. Every small boat's signal now stops at the rock, though the boats themselves are fine.

**S2.4: Ship to ship**
- *On screen:* *mesh: the devices build the network themselves* · *a good path in? · lost nodes? · sleep, or relay? · no loops*; *farthest ship: 6 hops* · *no memory: 1, 2, 4, 8, … · with memory: 3*.

> Or the devices build the network themselves: a mesh. Each node knows only its neighbours, and messages are handed along until they reach a gateway. Zigbee, Thread and Matter work this way. Every mesh must answer the same questions. What's a good path in? How do you find a lost node? Can a node sleep? And how do you stop a message going round in circles? If every ship passes on everything it hears, three ships pass one message on for ever. If each remembers what it's sent, it takes three flashes.

*Animation, slide S2-4 · Lamp range*
- Ten ships on the sea at the positions in `values.json`, each with a faint circle for its lamp's reach (*illustration*). Wherever two circles reach each other's ship, a thin line is drawn: fourteen links. A gold message leaves the farthest ship and hops along the shortest path to the relay rock, counting 1 to 6.
- In a corner, three ships in a triangle pass a flash with no memory: 1, then 2, then 4, then 8 flashes, a blizzard of light. Each ship is handed a small tally card, the scene restarts, and there are three flashes, then quiet.

**S2.5: Further out: modems**
- *On screen:* *mobile network, satellite, sound* · *AT commands, since 1981* · *the costs: money · power · keeping track*.

> To reach further, there are modems: mobile networks, satellites, even sound, driven by the A T commands, a text language from 1981. To your device, it's just a serial line. But airtime is expensive and the bandwidth small. Modems are power hungry, so they're usually off, apart from a scheduled window to listen. And with thousands of them, knowing which modem is in which device is a job of its own.

*Animation, slide S2-5 · The listening window*
- A weather buoy far out, past the edge of the harbour chart, with a dish on top and its lamp dark. Beside it, a brass clock face with one short lit arc (*listening window, for example 10 minutes*).
- The minute hand enters the arc: the dish tilts up, two orders blink down and one reading blinks up. The hand leaves the arc and the buoy goes dark. Then the buoy multiplies into a grid of a thousand numbered buoys, and a single card, *which modem is which?*, is passed from one to the next.

---

## S3. A shape both sides know (~1.0 min) *[pp. 286–287]*

**S3.1: What goes on the wire**
- *On screen:* `{"temp":23.25}` *14 bytes* · `01 02 09 15` (*hex*) *4 bytes: type, length, value* · *for example*.

> Once you're connected, what do you send? That's data serialization: the shape of your messages. Readable text, like Jason. A packed binary structure. Or type, length, value. Take one water temperature, twenty-three point two five degrees. As Jason, fourteen bytes. As type, length, value: a byte for the type, a byte for the length, and two bytes holding the number in hundredths. Four bytes. You can choose anything. That's the good news, and the bad news.

*Animation, slide S3-1 · Letter or flags*
- The same reading leaves the harbour twice. First as a handwritten letter on chart paper, its characters counted off to 14.
- Then as four signal flags run up a halyard, each with its byte. The flags are read in turn, *type*, *length*, *value*, and the last two join to read 2325, then 23.25 °C.

**S3.2: Number every order**
- *On screen:* *harbour: v1, v2, v3* · *ship: v1, v2* · *both speak: v2*.

> Whatever shape you choose, put a version number on it, as its own command or in every message. One day the server and the devices will run different code, and they'll have to agree on a language both speak. If the harbour knows versions one, two and three, and a ship knows one and two, they settle on two.

*Animation, slide S3-2 · Two codebook shelves*
- The harbour has three codebooks on a shelf, v1 to v3; a ship has two. The matching spines light up in pairs across the water, and the highest pair, v2, is taken down and opened on both sides. The harbour's v3 stays shut.
- The order (R1) that's sent next has *v2* inked on its corner.

---

## S4. Did it arrive whole? (~2.1 min) *[p. 287]*

**S4.1: The water changes things**
- *On screen:* `10 20 40 60 80 90` → `10 20 40 62 80 90`.

> However you send it, you need to know that what arrived is what was sent. Wires pick up noise, radio fades, a bit flips. Here are six bytes setting out. Somewhere on the way, sixty became sixty-two. Nothing about the message looks wrong. You need a way to tell.

*Animation, slide S4-1 · Across the swell*
- The six numbers ride across on the order (R1). `waves` bends the order as it crosses open water, and the digits ripple with the swell.
- On the far side the water flattens, and one number has settled differently: 62, in plain digits, with nothing to mark it. A red ring appears only when the narrator says "sixty-two".

**S4.2: Add it up**
- *On screen:* 10 + 20 + 40 + 60 + 80 + 90 = **300** · *in 8 bits: 300 − 256 =* **44** · *also 44:* {44}, {11, 11, 11, 11, 0, 0} · *with 62: 46, caught* · *random damage passes: 1 in 256*.

> The simplest check is a checksum. Add up the bytes, and ignore any overflow. These six make three hundred. Kept in eight bits, that wraps round to forty-four. Send the forty-four with the data, and the receiver adds up what it got. With sixty-two, it gets forty-six: caught. Other bytes can add up to forty-four too, but random damage only gets lucky one time in two hundred and fifty-six. And a single flipped bit is always caught.

*Animation, slide S4-2 · The manifest*
- A manifest reads *total: 44*. Six crates, their weights painted on, are swung aboard one at a time. A brass tally wheel with 256 notches turns by each weight, passes the top once, and stops at 44. Against the manifest: green.
- The crossing is replayed with the 62 crate. The wheel stops two notches further on, at 46, and the manifest line turns red.

**S4.3: Pause: does the sum see a swap?**
- *On screen:* `10 20 40 60 80 90` → `10 20 40 80 60 90`; *checksum still 44?*; the ring.

> Now say two bytes trade places on the way. Sixty and eighty swap. Nothing else changes. Will the checksum notice? <gap 4>

*Animation, slide S4-3 · Two crates on deck*
- The six crates stand in a row on deck. The 60 and the 80 are lifted and set down in each other's places. The tally wheel waits, unlit. Then it's still.

**S4.4: Answer: no. Use a CRC.**
- *On screen:* *swapped: 44* · *+5 here, −5 there: 44* · *CRC-8 (polynomial* `0x07`*):* `0x48` → `0x7E` *(swap)*, `0xEA` *(±5)* · *all 5,375 bursts of up to 8 bits: caught*.

> No. Adding doesn't care about order, so a swap is invisible. And two errors can cancel: five more in one byte, five less in another. Real errors often come in bursts. A cyclic redundancy check, a C R C, is built for this. It's still a small number sent with the data, but order matters to it. The swap changes it, the cancelling pair changes it, and so does any burst of up to eight bits. It costs more arithmetic, but many processors have a C R C engine built in.

*Animation, slide S4-4 · The capstan*
- The crates go aboard over a capstan, wound on in order. Each turns the drum by an amount that depends on where the drum already stands, so the order is wound into the result. A brass pointer stops at `0x48`.
- The capstan unwinds, and the swapped order goes on. The pointer stops at `0x7E`, while the old tally wheel beside it still shows a calm 44.

**S4.5: A fingerprint**
- *On screen:* *SHA-256("charts v1.7") =* `b793ad62ad47f5d3…` · *SHA-256("charts v1.8") =* `e7d3cd48d58609f6…` · *120 of 256 bits differ*.

> A hash also boils a chunk of data down to something small, called a digest. But its job is to tell chunks apart. It's more like a fingerprint than an alarm. Change one character, and about half the bits of the digest change. If the digest you work out doesn't match the one you were sent, something changed.

*Animation, slide S4-5 · Knots on a cord*
- A digest is tied as a lanyard of knots, one knot shape for each hex digit, sixteen shown and the rest trailing off. *charts v1.7* ties one cord.
- The 7 becomes an 8. The cord untwists and reties itself, and almost every knot comes out different. A strip of 256 bit-cells beneath lights its 120 changed bits in red.

---

## S5. Locked and sealed (~3.2 min) *[pp. 287–290, Figure 10-2]*

**S5.1: A sum is not a seal**
- *On screen:* *checksums catch accidents, not raiders* · *encryption: nobody can read it* · *authentication: you know who sent it* · *signature: a hash, locked with the sender's key* · *clones: one serial number, seen too often*.

> None of this stops someone who means harm. A raider can change the message and simply work out a new checksum. For that, you need two other things. Encryption: nobody can read the data without the key. And authentication: you know who sent it. Often that's a digital signature, a hash locked with a key only the sender has. You want both, because hiding a message doesn't stop someone changing it. And when clones copy the signature, notice when one serial number turns up far too often.

*Animation, slide S5-1 · The black sail*
- A black-sailed raider (*illustration*) comes alongside the order mid-crossing, changes *port 4* to *port 9*, redoes the manifest total, and slips away. The ship checks the total: green.
- The scene rewinds. This time, before the order leaves, the harbour presses a wax seal (R1) over its knot cord. The raider changes it again; the knots no longer match the seal, and the seal cracks red.

**S5.2: Lock what matters**
- *On screen:* *check for crypto hardware first* · *checking a signature: 17 multiplications · making one: about 3,000* (*2048-bit public-key method, square-and-multiply*) · *or encrypt only the critical fields*.

> On a small eight-bit processor, strong encryption can feel impossible. First check whether your chip has hardware for it. Then use the fact that some methods are lopsided. With a common public-key method, checking a signature takes seventeen big multiplications, and making one takes about three thousand. So let the server do the hard part. Or encrypt only the critical data. Good protection for what matters beats weak protection for everything.

*Animation, slide S5-2 · Red ink*
- An order sheet in black ink (*wind, sea state, fuel, speed*) with two lines in red ink: *position* and *course*. `colorKey` keys out the red: those two lines drop out of the sheet and are filled with blocks of cipher, while the black lines stay readable.
- Below, two brass counters run up side by side, *check: 17* and *sign: about 3,000*. The heavy one is rowed off to the harbour.

**S5.3: Pause: how long to try every key?**
- *On screen:* *a 56-bit key* · *a trillion guesses a second* (*for example*); the ring.

> Whatever you pick, use a well-known method, never one of your own. Then you can work out how long a key would take to crack. Try it. An older cipher uses fifty-six-bit keys. An attacker can test a trillion keys a second. How long to try every one? <gap 4>

*Animation, slide S5-3 · The key ring*
- One ring of keys on a hook, with a counter beside it reading *2⁵⁶ keys*. Then it's still.

**S5.4: Answer: about twenty hours**
- *On screen:* 2⁵⁶ ÷ 10¹² a second = 72,058 s ≈ **20 hours** (*10 on average*) · *each extra bit doubles it* · *128 bits: 1.08 × 10¹⁹ years*.

> About twenty hours, half that on average. That's why fifty-six bits isn't enough any more. Each extra bit doubles the work, so a hundred and twenty-eight bits would take ten billion billion years. So a determined attacker doesn't try every key. They go round. It's usually easier to get into the building and steal the key than to break the lock. You can't lock every door. Turn away the casual attacker, and make the rest work hard for it.

*Animation, slide S5-4 · A harbour of keys, an ocean of keys*
- three.js with `InstancedMesh`, a scale jump (untried in the gallery). The key ring becomes one grain in a harbour heaped with key grains, *2⁵⁶*; a pump empties it while a clock runs to 20 hours.
- The camera pulls back and back: the harbour is a grain on a beach, and the beach a grain at the edge of an ocean, *2¹²⁸*, that the pump never dents (*not to scale*).

**S5.5: The weakest link**
- *On screen:* *assume they know the method, not the key* · *read the chip under a microscope? · find the key in an old email? · log in as a guest?* · *the cost to fix it, against the cost of leaving it*.

> So put on your attacker's hat. Assume they know your method, but not your key. Is the easiest way in to read the chip under an electron microscope? Or is the key in an old email, sent in plain text? Or in a code repository with a guest login? You're only as strong as your weakest link. Then weigh what it costs to fix against what it costs to leave, in returns, angry customers, even lawsuits. It's a business decision too, and it never stops.

*Animation, slide S5-5 · The anchor chain*
- An anchor chain holds a ship against a rising wind (Matter.js chain of bodies, the gallery's loaded-bridge idea, M03). The links are labelled: *128-bit key*, *read-protected chip*, *signed updates*, all thick and new, and one thin, rusty link: *key in an email*.
- The wind pulls. The chain straightens, and the rusty link parts. The ship drifts, and the strong links go overboard unbroken.

**S5.6: Better than yesterday**
- *On screen:* five columns, 19 items: *good processes* (risk analysis, continuous integration, effective QA, security audits) · *tools* (all warnings on, linters, static analysis) · *validate inputs* (no buffer or stack overflows, encrypt messages, checksums, CRCs and hashes) · *no debug backdoors* (no debug prints, no default passwords, physical hardening, secure firmware update) · *protect user privacy* (secure network, store only what you need, anonymize user IDs, intrusion detection).

> Use the good checklists for secure design and code, and get other people to look. Here's one. Good processes, like risk analysis and audits. Tools that warn you. Check every input. No debug backdoors, and no default passwords. And protect your users' privacy: store only what you need. Attackers have all the time they want, and you have a deadline. So make today a little better than yesterday.

*Animation, slide S5-6 · The sea wall*
- The harbour's sea wall in five sections, each a column of labelled stones, nineteen in all, lit section by section as they're read.
- The sea keeps working at the wall all along it. A small calendar turns a page; one weak stone is lifted out and a sound one set in. Another page, another stone. The wall is never finished. It's just a little better each day.

---

## S6. New charts for the fleet (~3.4 min) *[pp. 291–298, Figures 10-3 to 10-6]*

**S6.1: You can't replace the deck you're standing on**
- *On screen:* *1 new code → device* · *2 split: bootloader + application* · *3 add spare flash to stage the new code*.

> Updating a remote device sounds like a copy. It isn't. The device is running, because it's the one doing the talking, and you can't overwrite a program while it runs. So split it in two: a bootloader, whose only job is updating, and the application. But then the bootloader has to talk to the network, which is a lot of code. So the old application downloads the new code into spare flash, and the bootloader only copies it across. That keeps the bootloader small.

*Animation, slide S6-1 · The hold*
- One ship in cutaway (R3, introduced). A new deck plank is lowered onto the deck the ship is sailing on; the old plank lifts, and the sea pours in through the gap. Rewind.
- The cutaway gains a small locked room at the bow, *bootloader*, beside the main chart room, *application*. Then a sealed chest is lowered into the hold, *spare flash*, and new charts are packed into it while the ship sails on its old ones.

**S6.2: The bootloader's rounds**
- *On screen:* the flowchart: *code in spare flash? → newer? → copy it in → restart*; *no* at either question: *run*; *v1.5 running, v1.7 waiting: boot 1 copies, boot 2 runs*.

> At every start, the bootloader asks the same questions. Is there code in the spare flash? Is it newer? If not, run what we have. If it is, copy it in and restart. After the restart they match, and it runs. So one point five, with one point seven waiting, takes two boots. And a lost connection can't leave half a program. Start on this early. If updating has a bug, you may never be able to fix it in the field.

*Animation, slide S6-2 · Two bells*
- The flowchart, drawn plain. The ship's bell rings once, *boot 1*: a gold path runs *yes, yes, copy, restart*, and v1.7 rises out of the chest into the chart room.
- The bell rings twice, *boot 2*: the path runs *yes, not newer, run*, and the ship sets sail.

**S6.3: Signed and sealed**
- *On screen:* *image → hash → sign with the private key* → *bundle: header (version, hash, signature) + image, usually encrypted* → *over the air* → *device: hash it again, check the signature with the public key*.

> Now add security, with two goals. Only your code should run on your hardware, and nobody should read your code. The company hashes the new image, and signs the hash with a private key that never leaves the building. The bundle carries a header, with the version, the hash and the signature, then the image, usually encrypted. On the device, the bootloader works out the hash again, and checks the signature with a public key. A public key can check a seal. It can't make one.

*Animation, slide S6-3 · The signet and the impression*
- In the harbour office, a knot cord is tied for the chart roll, and the harbour's red signet (*private key*) presses its seal into wax on the order. The signet goes back into the harbour safe, and the safe door shuts.
- The order crosses. On the ship, a green impression card (*public key*) is laid over the seal, and its ridges fit. A raider holding a copy of the same card tries to press a seal with it, and leaves only a smudge.

**S6.4: Check before you copy**
- *On screen:* *1 code in spare flash? · 2 same version: run · 3 hash and signature good? if not: erase it, restart · 4 newer: decrypt and program, piece by piece · 5 restart*; *code-read protection: the debugger can't read the chip*.

> So the secure bootloader adds a step. Before copying, it checks the hash and signature, with the public key. If they don't match, it erases the spare flash and restarts on the old code. If they're good, it decrypts the new code a piece at a time, and programs each piece. Some also check the code that's running, and repair it from the spare copy. And turn on the chip's code-read protection, so a debugger can't read the program out. It may mean erasing the whole chip to update.

*Animation, slide S6-4 · The forged chart*
- A chest is opened aboard, and its seal doesn't fit the impression card. The chart isn't unrolled. The chest is tipped over the side and left empty, the bell rings, and the ship sails on with v1.5.
- A second chest, with a seal that fits, is unrolled one panel at a time, each panel deciphered as it's laid into the chart room. Then a heavy shutter, *read protection*, comes down over the chart room's window.

**S6.5: One key per ship**
- *On screen:* *one key for all: one leak opens every ship* · *one key each: one leak opens one* · *a serial number and its key, kept for the product's life*.

> For the best security, give each device its own key. Then if one is cracked, the others are safe. But the key goes in when the device is made, and you keep each serial number and its key for the life of the product. Every update bundle is built for one unit, and sent to the right one. And those keys, perhaps millions, all need guarding. It's a lot of work. How much you do depends on how big a target you are.

*Animation, slide S6-5 · The key board*
- On the harbour office wall, one big key hangs for the whole fleet. A raider copies it, and every ship's lamp on the chart outside turns red.
- Reset. The wall becomes a board of small numbered hooks, one per ship, and the camera pulls back until the hooks are a fine texture (*a million, for example*). The raider copies one key; one ship's lamp turns red, and the rest stay green.

**S6.6: Several cargoes**
- *On screen:* *program flash: runtime v1.5 · OS v1.4 · bootloader* | *spare flash: runtime v1.7 · OS v1.4*; *each image with a header: version, hash, signature*.

> Often there's more than one piece of code: your application, an operating system from someone else, perhaps a second core. Each may be updated on its own. Here, the device runs runtime one point five on operating system one point four. Runtime one point seven has arrived in the spare flash, with the same operating system. Each piece has its own header. At the next boot, the bootloader checks the new runtime and loads only that.

*Animation, slide S6-6 · Two stowage plans*
- Two ship's stowage plans side by side, drawn as D3 `partition` icicles (the gallery's untried icicle idea): the top band is the whole store, *program flash* on the left, *spare flash* on the right; the band below splits it into images (*runtime v1.5 · OS v1.4 · bootloader* and *runtime v1.7 · OS v1.4*); the bottom band splits each image into its *header* (version, hash, signature) and its *body*. Widths are equal per image, *not to scale*. The bands grow downward one level at a time as the narrator names them.
- At "the next boot", each pair of header cells is compared across the two plans: the OS pair lights green as equal and stays put; the runtime pair differs, and only the *runtime v1.7* block lifts out of the right-hand plan and drops into the left one, pushing *v1.5* out.

---

## S7. The lifeboat (~1.5 min) *[pp. 298–300, Figure 10-7]*

**S7.1: Things rain down**
- *On screen:* *power lost mid-copy · a damaged download · a stray cosmic ray* · *rare, times a million*.

> Every update carries some risk. The power can fail in the middle of programming. The new code can be damaged on its way into the spare flash. A cosmic ray can flip a bit. On your desk, each of these is rare. But as you grow to a million devices, rare things happen every day.

*Animation, slide S7-1 · Weather over the fleet*
- The fleet from above, every ship mid-update with a small progress bar. `rainFall` comes down over the whole sea, fine and steady. Almost every drop misses.
- Now and then one strikes a ship, and its bar flickers red. As the chart zooms out to more ships, the red flickers grow more frequent.

**S7.2: Pause: how many bricks?**
- *On screen:* *1 update in 10,000 fails* · *1,000,000 devices* (*for example*); the ring.

> Say one update in ten thousand fails, badly enough that the device won't start. You send an update to a million devices. How many dead devices should you expect? <gap 4>

*Animation, slide S7-2 · A million bars*
- A grid of tiny progress bars fills the frame, every one at zero. Then it's still.

**S7.3: Answer: about a hundred**
- *On screen:* 1,000,000 ÷ 10,000 = **100**, *give or take about 10* · *chance of none: effectively nil*.

> About a hundred, give or take ten. And the chance of none at all is effectively zero. A hundred devices that won't start, in a hundred homes, or at the bottom of the sea. One of them was halfway through copying when the power went. The old code is half gone, the new code is half in, and nothing runs.

*Animation, slide S7-3 · Struck mid-copy*
- Close on one ship. Its chart room is half old v1.5 panels and half new v1.7, the copy bar at 52%.
- `lightning` strikes the mast, the one fault beat in the video. Every lamp aboard goes out, and the ship sits dark in the water with half a chart.

**S7.4: Keep a lifeboat**
- *On screen:* *spare flash also holds runtime v1.0 and OS v1.0, from the factory* · *factory reset: settings lost, device saved*.

> So keep a lifeboat. In the spare flash, beside any update, keep the versions the device left the factory with: runtime and operating system one point zero, each with its header. If all else fails, the bootloader falls back to them. That's a factory reset, a last resort. It wipes the settings, and the user will be cross. But they still have a device, not a brick.

*Animation, slide S7-4 · Lowered from the davits*
- In the dark ship's cutaway (R3), one more compartment shows below the chest: a lifeboat, stowed since the shipyard, marked *v1.0*. It's lowered on its davits with its own small lamp lit, and its charts are carried up into the chart room.
- The ship's lamps come back on one by one. On deck, the log of settings is blank: *settings: cleared*.

---

## S8. A few ships at a time (~1.4 min) *[p. 301]*

**S8.1: Widening circles**
- *On screen:* *your desk: 1 · your team: 10 · the company: 200 · 1%: 10,000 · 10%: 100,000 · everyone: 1,000,000* (*for example*).

> Updating the unit on your desk is easy. If it goes wrong, plug in a programmer. Your team's is harder: they'll pick the wrong bundle. Then the whole company, with testers who aren't engineers, so it must be one button, or invisible. If that goes wrong, you can still collect every unit. Then the public. Satellites and deep-sea equipment can't be collected, and there may be millions. A bad update there can't be undone. So send it out in stages, small groups first.

*Animation, slide S8-1 · The iris*
- The fleet seen from above as a disc of ship dots around the harbour. `irisWipe` opens over it in the new charts' colour, ring by ring: one dot, ten, two hundred, then 1%, 10% and everyone, each ring's radius in proportion to the square root of its share (`values.json`).
- At each ring the iris waits for its count to settle, and a small all-clear pennant to rise, before it opens further.

**S8.2: What the desk can't show**
- *On screen:* *ordinary power dips → a flood of alerts · time zones and summer time · GPS readings far from the desk · salt fog in the sensor readings · one production run draining its battery*.

> A staged rollout finds what your desk never will. Ordinary power dips setting off floods of alerts. Time zones, each with its own summer time. Location readings parsed wrong, far from the desk. Sensor readings gone haywire in coastal salt fog. Batteries draining fast, on just one production run.

*Animation, slide S8-2 · Far from the desk*
- The chart widens from the desk, a dot at the harbour, to a whole ocean. Five markers come up, each one far away, with a dotted line back to the desk: lamps flickering along a coast; a date line with two clocks that disagree; a ship whose position marker lands on dry land; a bank of salt fog rolling over a ship whose needle jumps; and five ships from one slipway with their batteries running low.

**S8.3: Who gets what, and what it did**
- *On screen:* *the server: which group gets which version* · *after the update: crashes? battery?* · *a new feature drains it: expected · extra logging drains it: a bug*.

> So the update server has to know which group gets which version. Then watch what happens: crash rates, battery life. But numbers alone don't tell the story. If a new feature drains the battery because people love using it, fine. If extra diagnostics drain it, that's a bug. Read the numbers alongside what was in the update.

*Animation, slide S8-3 · Two tide gauges*
- Two ships from different groups, each with a tide gauge for its battery. After the update, both levels fall faster, by the same amount.
- Then each gauge gets its tag. On one, a small feature lamp blinks busily because it's being used; on the other, a log is scribbled into without stopping. The first gauge is ringed green, the second red. Same curve, different verdict.

---

## S9. Watching the fleet (~1.5 min) *[pp. 301–302]*

**S9.1: One in a million, every day**
- *On screen:* *a one-in-a-million-a-day fault × 1,000,000 devices ≈* **1 a day** *(63% chance on any given day; about 365 a year)*.

> At a million devices, one-in-a-million problems turn up every day. A compass reading that makes no sense, because the device really is at the South Pole. A tiny ball of solder from one day at the factory. They're very hard to reproduce. So knowing how often something happens is often more useful than knowing exactly why.

*Animation, slide S9-1 · A million dots*
- The camera pulls back from one ship until the fleet is a field of dots. `halftone` takes it over, so that each ship is one printed dot and the sea a printed sheet, each dot's size following that ship's fault count.
- Simulated days pass: each day one dot darkens somewhere new. Over a few seconds, a faint band appears along one shipping lane. No single dot tells you anything; the pattern does.

**S9.2: Still afloat**
- *On screen:* *boot cause: crash · user restart · flat battery* · *voltage over time, with time awake and asleep* · *heartbeat every 15 min: 96 a day · every minute: 1,440* (*for example*).

> Track each device's health, apart from your business data. When it restarts, record why. A crash, a user pressing restart, a flat battery: each gets its own code. Lots of user restarts may mean it hangs. More battery restarts after an update may mean the update drains it. Record the voltage, and how long it was awake. And send heartbeats: small packets that say, I'm still here. Every fifteen minutes is ninety-six a day. Every minute is one thousand four hundred and forty, and fifteen times the radio time.

*Animation, slide S9-2 · The watch-glass*
- In the harbour office window, a glass chart with each ship as a small light. Each time a ship blinks out on the sea, its light on the glass brightens and then fades slowly. One ship misses two blinks; its light fades out and its outline turns grey.
- Under the glass, two strips tick through a day: one with 96 blinks, one with 1,440, packed into a dense comb.

**S9.3: Crashes are statistics**
- *On screen:* *288 crashes a day* (*for example*) · *by day: Tuesday, 438* · *by hour: Tuesday 00:00, local time, 162*.

> Crashes turn into statistics. You can't chase hundreds a day, so reproduce the most common, and the worst. Over time, patterns appear: say, devices that crash every Tuesday at midnight, in their own time zone. You'll find them with a database and a short script. It doesn't look like firmware work, but it tells you where your time is best spent.

*Animation, slide S9-3 · Falling reports*
- Crash reports fall as small dots and stack into seven day columns (D3 histogram from falling dots, untried in the gallery). Six columns level off at 288; Tuesday's stands taller, at 438.
- Tuesday's column unfolds sideways into 24 hour columns. Twenty-three sit at 12; the midnight one stands alone at 162.

---

## S10. The shipyard (~1.1 min) *[pp. 302–303]*

**S10.1: Green light or red**
- *On screen:* *contract manufacturer: pass or fail, nothing in between* · *program in multiples: 10,000 boards × 40 s: one at a time, 111.1 h; eight at a time, 13.9 h* (*for example*).

> The first units are built on your own bench. Then production moves to a contract manufacturer, a factory that builds for many companies. It may need your software to test each board, and it wants one answer: a big green light or a big red one. It won't debug for you. And it needs to program boards several at a time. Ten thousand boards at forty seconds each is a hundred and eleven hours. Eight at a time, under fourteen.

*Animation, slide S10-1 · The slipway*
- A shipyard with eight slipways side by side. Eight hulls are fitted out together under one gantry, with a single lamp over each. Seven turn green and slide down into the water; one turns red and is towed to a side berth. No gauges, no numbers.
- A yard clock beside the gantry runs to 13.9 hours, while a lone slipway's clock behind it is still going at 111.1.

**S10.2: Keys at your own dock**
- *On screen:* *provisioning: keys in, cloud connection set up* · *onboarding: the customer links it to their account* · *a whole floor of radios on at once: interference*.

> Each device also needs provisioning: its secure keys put in, and its link to your cloud set up. The factory isn't your company, so you may do that step yourself rather than hand over your secrets. It costs more. Security usually does. Provisioning isn't onboarding, which is the customer linking it to their account. And a factory floor full of radios being tested at once is noisy. Don't plan on loading firmware over Bluetooth there.

*Animation, slide S10-2 · Through the lock gate*
- The new hulls leave the contract yard by a canal and pass through a lock gate into your own basin. There, a locked box fits each one with its own key, and a thread runs back to its hook on the key board of S6-5 (callback).
- Later, at a different quay, an owner's pennant is run up the mast: *onboarding*. Behind, in the yard, forty hulls sound their foghorns at once, and the rings drawn round them overlap into a solid wall.

---

## S11. Close (~1.4 min) *[pp. 304–305, Figure 10-8]*

**S11.1: Pause: three passengers**
- *On screen:* *a tug that carries one passenger at a time* · *a cat, a parrot, a sack of seed* · *cat and parrot alone: trouble · parrot and seed alone: trouble* · *fewest crossings?*; the ring.

> A last puzzle. A small tug has to ferry three passengers across the harbour: a cat, a parrot, and a sack of seed. It can carry only one at a time. Left alone together, the cat will go for the parrot, and the parrot will go for the seed. The cat ignores the seed. What's the fewest crossings that gets all three across safely? <gap 4>

*Animation, slide S11-1 · Two quays*
- A tug at the left quay, with the cat, the parrot and the sack beside it. The right quay is empty. Then it's still.

**S11.2: Answer: seven**
- *On screen:* *parrot → · back · cat → · ← parrot · seed → · back · parrot →* = **7 crossings** *(cat and seed can trade places)*.

> Seven. The parrot is the dangerous one, so keep it apart. Take the parrot over, and come back. Take the cat, and bring the parrot back. Take the seed, and come back. Then take the parrot again. Extra trips are fine, as long as every one is safe. Updating code is just like that: a staging area, a check, a restart, a lifeboat. Extra steps, every one of them safe.

*Animation, slide S11-2 · Sketched, then ruled*
- A Rough.js hand-drawn plan of the harbour, and the seven crossings sketched on it as wobbly numbered arrows, the parrot's three in red.
- On "every one of them is safe", the sketch tightens into a clean ruled chart (the gallery's K03, roughness 4.5 to 0), and the tug runs the route once, quickly.

**S11.3: Sealed and numbered**
- *On screen:* *Pick a way across. · Number every message. · Check it arrived. · Seal what matters. · Stage, check, restart, and keep a lifeboat. · A few ships at a time. · Listen for the heartbeats.*

> So, when your device leaves the bench for open water: pick a way across. Number every message, and check it arrived whole. Seal what matters with a key that never leaves home. Send new code into the hold, check it, restart, and always keep a lifeboat. Roll it out a few ships at a time, and listen for the heartbeats. Then you'll know your fleet is still afloat.

*Animation, slide S11-3 · First light*
- The harbour at dawn. Out to the horizon, the fleet's lamps blink in their heartbeat rhythm, and the watch-glass in the harbour office fills with light (callback to S9-2).
- The ship from S0-1 comes back into view on the horizon, flying a sealed order marked *v1.7*.

---

## Appendix A: Corrections and checks

`check/check.py` runs 147 checks; all pass (138 on the models, 9 on the outline itself). The numbers it produces are in `check/values.json`.

1. **Which key checks the signature (correction).** The secure bootloader's step 3 (PDF p. 297) says to check the hash and signature "using the private key". The device holds only the public key, as the source's own diagram (Figure 10-5) and the text on p. 295 say. S6.3 and S6.4 use the public key, and S6.3 says why: a public key can check a seal but can't make one.
2. **Encryption doesn't stop changes (correction).** P. 287 says encryption ensures nobody can "read (or modify)" the data. Encryption alone hides data; it doesn't stop someone changing the ciphertext. Changes are caught by authentication (a signature or a keyed check). S5.1 says "hiding a message doesn't stop someone changing it".
3. **DES (correction).** P. 288 recommends "RSA, DES, or AES". DES has a 56-bit key, and at a trillion keys a second (*for example*) the whole key space takes 72,058 s, about 20 hours (checked). It was withdrawn as a standard in 2005. The video uses 56 bits as the warning example in S5.3–S5.4 and doesn't name DES. RSA and AES also do different jobs (signatures and key exchange versus bulk encryption); S5.2 speaks of "a common public-key method" for signatures.
4. **Steal the key, not the source (clarification).** P. 288 says it's easier to "get into the manufacturing building and access the source code" than to break a 128-bit key. By the source's own footnote (Kerckhoffs's principle), the source code shouldn't help: only the key should matter. S5.4 says "steal the key".
5. **The secure bundle's drawing (clarification).** Figure 10-5 has one box, "sign and hash", and a device box that "verifies the signature and calculates the hash". The order is: hash first, then sign the hash; on the device, hash again, then check the signature against it. The caption says "signed and encrypted", but the drawing shows no encryption step. S6.3 shows hash → sign and says the image is usually encrypted. The key that decrypts must be a secret held on the device, not the public key; the source doesn't say which key, and neither does the video.
6. **"Same" versus "not newer".** The first bootloader's steps (PDF p. 293) cover "the same" and "newer", but not an older image in spare flash. The flowchart (Figure 10-4) sends anything not newer to "run". S6.2 follows the flowchart. The model also confirms that v1.5 with v1.7 waiting takes two boots, that a bad signature leads to erase and old code (two boots), that two bad images loop for ever, and that a lifeboat ends the loop on v1.0 (three boots). It also checks that versions must be compared as numbers (1.10 is newer than 1.9, though as text it sorts first); not on screen.
7. **Checksum figures (checked).** 10 + 20 + 40 + 60 + 80 + 90 = 300; 300 mod 256 = 44; {44} and {11, 11, 11, 11, 0, 0} also give 44; 62 for 60 gives 46. All 48 single-bit flips of the six bytes are caught; all 15 swaps of two bytes are missed; +5/−5 is missed. Over all two-byte inputs every 8-bit sum occurs equally often (1 in 256).
8. **The CRC (checked).** CRC-8 with polynomial `0x07` (initial value 0; standard check value `0xF4` for "123456789" confirmed): `0x48` for the six bytes, `0x7E` swapped, `0xEA` with ±5. All 5,375 burst patterns of 1 to 8 bits are caught. Not on screen: no CRC is perfect, and 40, 60 → 41, 59 (a 9-bit burst equal to the polynomial) passes; S4.4 says "up to eight bits" for that reason.
9. **The digests (checked).** SHA-256 of "charts v1.7" and "charts v1.8", first 16 hex digits as shown; 120 of 256 bits differ.
10. **Signing versus checking (checked).** A 2048-bit key generated from a fixed seed: checking with exponent 65,537 takes 16 squarings and 1 multiplication (17); signing with its private exponent takes 3,089 by plain square-and-multiply ("about 3,000"). With the usual Chinese-remainder shortcut, signing is about four times cheaper, still far heavier than checking. The screen says *square-and-multiply*.
11. **Key search (checked).** 2⁵⁶ ÷ 10¹² s = 72,058 s = 20.0 h; 10.0 h on average. 2¹²⁸ ÷ 10¹² s = 1.08 × 10¹⁹ years, about 780 million times the age of the universe ("ten billion billion years"). The harbour-beach-ocean picture in S5-4 is tagged *not to scale*.
12. **The mesh (checked, illustration).** Ten ship positions and a 285 px lamp range give 14 links; the farthest ship is 6 hops from the relay (path I–G–F–D–C–A–R). Flooding a triangle with no memory sends 1, 2, 4, 8, 16, 32… lamp flashes, round after round; with memory, 3.
13. **Serialization (checked).** `{"temp":23.25}` is 14 bytes; `01 02 09 15` decodes to type 1, length 2, value 2325, so 23.25 °C. The type code and the hundredths scale are invented, tagged *for example*.
14. **Fleet sums (checked, illustration).** 1,000,000 × 1/10,000 = 100 failures, standard deviation about 10, chance of none below 10⁻⁴⁰. A one-in-a-million-a-day fault over 1,000,000 devices: 1 a day expected, 63.2% chance of at least one on a given day, about 365 a year. Rollout ring radii are the square roots of the shares (1% → 0.1, 10% → 0.316). Heartbeats: 96 or 1,440 a day; 15 times the radio time. Crashes: 12 an hour (288 a day), plus 150 at 00:00 on Tuesdays: Tuesday 438, peak 162, week 2,166. Programming: 10,000 × 40 s = 111.1 h; eight at a time, 13.9 h.
15. **The security list.** Figure 10-2 transcribed: 5 headings, 19 items. "-Wall" becomes *all warnings on*, and "Static code" becomes *static analysis*.
16. **The ferry puzzle (checked).** A breadth-first search over all states: the fewest crossings is 7, and there are exactly 2 shortest plans (the cat and the seed can trade places). The plan on screen is checked safe at every step. The source's puzzle has a person at the oars and a wolf, a goat and a cabbage; the video uses a tug and a cat, a parrot and a seed sack, with the same constraints (the parrot is the middle one, like the goat).
17. **Taken on trust from the source,** not checked: AT commands dating from 1981; leaves absorbing 2.4 GHz (the water in them does); code-read protection forcing a whole-chip erase on some parts.
18. **Left out:** named laws and people, a named city (the salt fog stays, without a place), a phone operating system, named monitoring services, and the reading list. "Fleet management" is described, not named.

## Appendix B: Spoken forms (ElevenLabs)

| Written | Narration spelling |
|---|---|
| I²C | "I squared C" |
| TCP, UDP | "T C P", "U D P" |
| Wi-Fi | "Wi-Fi" |
| 2.4 GHz | "two point four gigahertz" |
| BLE | "Bluetooth Low Energy" |
| AT commands | "the A T commands" |
| JSON | "Jason" (check it isn't read as a name with a pause; else "J-son") |
| `01 02 09 15`, 2325 | not read as bytes; "two thousand three hundred and twenty-five hundredths" |
| CRC | "C R C", first as "a cyclic redundancy check" |
| 2⁵⁶, 10¹² | "fifty-six-bit keys", "a trillion keys a second" |
| 1.08 × 10¹⁹ years | "ten billion billion years" |
| v1.5, v1.7, v1.0, OS v1.4 | "version one point five", "one point seven", "runtime one point zero", "operating system one point four" |
| 1,440 | "one thousand four hundred and forty" |
| 111.1 h, 13.9 h | "a hundred and eleven hours", "under fourteen" |
| GPS (screen only) | "location readings" |
| South Pole | "the South Pole" |

## Appendix C: Build plan

- **Runtime estimate.** 42 beats; 15,847 characters of narration at 13.5 a second is 19:34, plus four 4 s pauses and the 0.6 s gaps: about 20:15. Section times in the headings are narration only; animation holds add a little. `check/check.py` recomputes this from the outline each run (it also checks that the narration never says "the book", "chapter", "section", "figure", "the author", "interview", "tutorial" or "series"). If it runs long, see the cuts in Appendix D.
- Current Remotion layout, script as data with `{cue}` marks and `<gap 4>` at the four pauses.
- Take every number on screen from `check/values.json`. The mesh positions and links (S2-4), the ring radii (S8-1), the crash counts (S9-3), the checksums, CRCs and digests (S4) all come from there.
- **Libraries.** D3 for `contours` (S1-2) and the falling-dots histogram (S9-3); Matter.js for the anchor chain (S5-5); D3 `partition` for the two stowage plans (S6-6); three.js through `@remotion/three` for the key-grain scale jump (S5-4); Rough.js for the ferry plan (S11-2). Install only these, at the versions in JS_ANIMATION_CAPABILITIES §2, and check first whether `node_modules` is the shared link (don't install into the shared folder without asking). Add `--gl=angle` to the render script. Bake the Matter.js chain once per tab and look frames up; put `<Settle />` in any canvas with post-processing; seed everything.
- Build R3, the ship cutaway, once as a component with slots for the chart room, bootloader room, chest and lifeboat; S6-1, S6-2, S6-4, S7-3 and S7-4 all use it.
- **Layout.** Nothing under the top-left chapter pill (y < 100) or on the progress bar (y ≥ 1030). Body text at least 26 px, labels at least 20 px, code and hex at least 26 px. Put a chart-paper backing behind any text that sits over the sea, the rain (S7-1), the halftone (S9-1) or the 3D key grains (S5-4). Keep the harbour chart (R2) inside x 1500–1880, y 780–1010.
- **Effects.** `waves` only on the order layer, not the whole frame. `rainFall` over the fleet layer, under the labels. `lightning` is one strike, about 12 frames, with no flash of the whole screen beyond the ship. `irisWipe` must hold at each ring; drive its radius from `values.json`. `halftone` over the dot field only, with the on-screen sum on a backing above it. `colorKey` keyed to the exact red ink colour of the two critical lines and nothing else on the sheet.
- Nothing moves during a countdown: freeze any baked simulation and the sea's swell.
- Look at every `@end` frame with real timing before the full render.

## Appendix D: Decisions

- **Title.** *Sealed and Numbered* is a working title. Alternatives: *Keep a Lifeboat*; *Across Open Water*.
- **The puzzle.** The source ends with a river-crossing puzzle that has a person in it. The video keeps the puzzle, as a pause, with a tug, a cat, a parrot and a seed sack. If a puzzle feels off-topic, S11.1 and S11.2 can be cut together (about 1 min), and S11.3 still closes.
- **DES.** Not named (Appendix A.3). If naming it is wanted, S5.4 can add: "the old D E S cipher used fifty-six bits".
- **One video or two.** It could split after S5 into *Across Open Water* (connecting, checking, sealing; about 10 min) and *Keep a Lifeboat* (updating, rollout, monitoring, manufacturing; about 10 min). Recommended: one.
- **Cuts if time is short,** in order: S2.5 modems (~40 s); S9.1's examples (~15 s); S10.2's radio-noise lines (~15 s); S5.6 (~35 s).

## Appendix E: Coverage of the source

| Source (PDF pages) | Beats |
|---|---|
| p. 282 connecting; the host as a peripheral | S0.1, S1.1 |
| p. 282 distributed sensor networks | S1.2 |
| pp. 283–284 topologies (Figure 10-1); Ethernet, Wi-Fi, TCP and UDP | S2.1 |
| p. 284 radio is hard; certified modules | S2.2 |
| pp. 284–285 gateways | S2.3 |
| pp. 285–286 meshes | S2.4 |
| p. 286 modems and AT commands | S2.5 |
| pp. 286–287 serialization; versions | S3.1, S3.2 |
| p. 287 checksums, CRCs, hashes | S4.1–S4.5 |
| pp. 287–288 encryption, authentication, clones | S5.1–S5.4 |
| pp. 288–290 risk analysis (Figure 10-2) | S5.5, S5.6 |
| pp. 291–295 updating code (Figures 10-3, 10-4) | S6.1, S6.2 |
| pp. 295–297 firmware update security (Figure 10-5); per-unit keys | S6.3–S6.5 |
| pp. 297–298 multiple pieces of code (Figure 10-6) | S6.6 |
| pp. 298–300 the fallback lifeboat (Figure 10-7) | S7.1–S7.4 |
| p. 301 staged rollout | S8.1–S8.3 |
| pp. 301–302 managing large systems | S9.1–S9.3 |
| pp. 302–303 manufacturing | S10.1, S10.2 |
| p. 303 further reading | left out |
| pp. 304–305 the river-crossing puzzle (Figure 10-8) | S11.1, S11.2 |

**What was compressed and why.** The chapter is short (about 20 pages of text), so little is cut. Left out: the active-objects tip under gateways (it needs another topic to explain), mesh coordinator nodes (one clause too many for S2.4), the reason to sum in 16-bit words rather than keep an 8-bit sum's overflow (S4.2 gives the 1-in-65,536 idea only in Appendix A, to keep one sum on screen), the warning that the gateway's protocol may also need learning in depth, deciding which data goes to users and which to you (device health is covered in S9.2), whether a mesh sets up its paths once or keeps adjusting them, the debug-console comparison for modems, and the closing joke about smartphones becoming passé. Narration was tightened from a first draft of about 23½ minutes. The source's figures are redrawn in the harbour world except Figure 10-4, which stays a plain flowchart.
