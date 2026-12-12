# Built for the Unknown
### Why autonomous systems are so hard to verify, who needs them verified, and what verification buys
*An explainer for Chapter 1, "Introduction", of S. Redfield et al. (eds.), Verification of Autonomous Systems (Springer, 2026): chapter by M. Seto, J. Sustersic, S. Redfield and D. Sofge, book pp. 3–23 (PDF pp. 26–46). Facts, numbers and incidents are the old outline's, as checked against the source (Appendix A).*

A rendered video (Remotion, 1920×1080) of 36 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 36 files `F01.mp3` … `F36.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the authors", "the editors", "this section", a figure number or a section number; tags like *[§1.3.2, PDF p. 34]* are production notes only. The source's reader guide (which question leads to which chapter) is not shown; only its stakeholders and questions, which stand on their own. The recorded voice refers only to "this story" (F03), meaning this video, never outside it (Appendix D).
- **No people beyond what the recorded voice names.** The voice names one person, the writer Brian Christian (F01); he appears as a caption only, never drawn. Everyone else is a role the voice mentions (a user, an operator, the operators in a convoy, a seven-year-old opponent, strangers, crew, cast, audience, drunk patrons, a pilot, researchers), drawn as a faceless slate outline or, for the child, only a hand. No company or product names are drawn: the vacuum brand (F10) is not named, and the toy brick the voice calls a Lego brick (F17) is drawn plain. Missions and bodies the voice names (DART, NIST) appear as plain text labels, never as logos.
- **Forward references are dropped** on screen. The voice makes none outside the video.
- **Facts exactly as the old outline has them,** with its check notes applied: twenty-seven open research challenges in four categories; 3.9 million robot vacuums from one brand in the first nine months of 2021; the chess robot in 2022 and its seven-year-old opponent; the four domains' off-switch outcomes with the underwater ✓ qualified (*help may be weeks away*). Anything drawn that is not a real record is labelled: the tank (*illustration*), the vehicles, sonar displays, depth dial, seabed and lamp pool (*illustration*), the circumstances in the grids and the kit contents (*for example*), the frequency curve of emergencies (*sketch*, no data), the readout values (*for example*).
- **The voiceover is fixed.** Same 36 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (5.92 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "precisely" (13.52 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S2.2, F06; S6.1, F16; S8.1, F24), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S6-4 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: the line the instructions left out, where the system's boundary falls, which assumption cracks, how far verification lets a system go, what each domain does when the power is cut, what a sonar can and can't tell apart, how trust comes into view by watching, how one set of evidence reaches every user. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S5-2 recalls S2-2's hull line; S8-2 recalls S8-1's tag; S12-1 recalls S3-2, S6-1, S9-3 and S0-2; S12-2 recalls S3-2).
  - The metaphor world of this video is **a deep-sea submersible dive**: the system is a vehicle in dark water; what has been specified and tested is the pool its lamps reach, and the situations it was built for lie in the dark beyond; a sounding line looks for a bottom that isn't there; the operator is at the top of a tether, and handing over control travels along it; investment is a float held down by the ballast of risk; how far a system may be deployed is a depth rating; sonar pings test whether a result repeats; evidence goes into a dive log; a survey sweep paints where the system can be trusted; how much trust a job needs is the depth its hull must take. Plain diagram motion (the V&V line, the OODA wheel, the stakeholder grid, question trees) needs no metaphor. Nothing is borrowed from the other worlds of these four videos (a fire station and drill yard, a wind tunnel, a cartographer's map room; so no map legends, contour lines or scale bars) or of earlier videos (control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border or notary, kitchen, carpenter, shipping port, print shop, translation bureau, dry cleaner, mountain trail, camp, market stall, piano tuner, classroom, canal locks, moving house, bike-share, film cutting room, architect's office, driving school, lost-property office, coin sorting, restaurant, greenhouse, ship at sea, building site, tailoring, orrery, watchmaker's cutaway). The stage in S7-3 is the voice's own example, not a theatre metaphor.
  - Nothing repeats the signature devices of earlier videos: no conveyor (S10-2's process chain comes apart instead), staircase, lidded boxes, claim tickets, plate dispenser, *VERIFIED* stamp or rows of status chips; and none of the devices of the Remotion video on the same book's Chapter 5 (no capability cards, interval bars, cloud of candidate systems, sealed box or capability graph). There is no stamp of any kind; pass and fail marks are the main idea of one slide only (S6-1).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `vignette` (S3-2): the dark closing in round the lamp pool until the seabed beyond has no edge: the situations to test lie in a space nobody can even bound;
    - `lightTrail` (S6-3): pieces of a failed satellite streaking down through the atmosphere: far from everyone, a failure can still come crashing back to Earth;
    - `thermalVision` (S6-4): a low signal-to-noise sonar display in false colour, where the noise blooms as warm as the contact: the decision rests on a signal that can't be told apart;
    - `fisheye` (S7-2): the scout's camera feed swimming through a wide lens on the convoy's monitor: a bouncing feed, seen from a bouncing vehicle, that makes the operators sick;
    - `exposure` (S9-1): a dark long-exposure frame of the seabed brightening as the user keeps watching, strengths and limits coming into view together;
    - `starburst` (S9-2): rays from the one dive log out to every user: one sufficient set of observations, gathered once, reaching all of them.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 17:57.6 of recorded speech (1,077.6 s over 36 frames, including the three 4 s pauses), about **18:21** with ~0.65 s per scene for tails and gaps. 13 sections, 36 slides. |
| **Assumed audience** | A technically literate viewer: an engineer or a CS student who knows roughly what testing and formal verification are. No robotics background is needed. |
| **Thesis** | Verification means gaining confidence that a design meets its requirements. It rests on three assumptions: an adequate specification exists, results generalize from the evaluation to the field, and the work fits in a budget. Autonomous systems break all three, because they exist to act in situations their designers could not list in advance. Everyone needs them verified anyway: industry to sell them, science to reproduce them, governments to buy, regulate and certify them. Every domain fails differently: a stopped car is usually safe, a stopped drone falls. What verification really buys is justified trust: a map of where the system can be trusted, where it can't, and where that depends on something else. There is no single recipe, only a toolbox. |
| **One-line answer** | Verification is the shortcut to trust: evidence gathered once, so every user knows when to rely on the system and when not to. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Verification**: gaining confidence that a design is correct, or that it has certain properties (safety, security, ethics). **Validation**: checking that the right thing is being built, at both ends of the process. **Assurance case**: the argument the evidence builds.
- **Specification** / **requirements**; **underspecified**.
- **Autonomous system**: makes decisions based on local information about its environment, *and* has an intractably complex interaction with that environment.
- **Robot**: moves through its world. **Immobot**: stays put but changes its surroundings.
- **System**: hardware, software, perception, actuation, communications and decision-making, treated as one unit that acts in the world.
- **User**: controls the system without understanding the technology inside. **Operator**: understands that complexity and uses it.
- **Behavior it exhibits**: the actions it chooses. **Designed behavior**: the algorithm that says which action to take in which situation.
- **OODA loop**: observe, orient, decide, act.
- **Rules of engagement**, **doctrine**, **COLREGs** (the collision rules at sea).
- **Signal-to-noise ratio** (written out, never *SNR*); the underwater vehicle is never abbreviated *AUV* on screen, because the voice never says it.
- **Fault management**: here, keeping contact during every window and behaving predictably out of contact.
- **Trust**, **justified trust**, **justified distrust**, **trustworthiness**.
- **Digital twin**; **formal analysis**; **testbed**.

### Visual language
- **The series palette** of the Remotion video on the same book's Chapter 5 (`products/no-better-than-its-parts/video/src/kit.tsx`, `C`), each colour with one role in this video, fixed throughout:
  - **ground** #0a0f1f, the deep water; **panels** #151c36 and #1b2444, cards and the shallower water bands; **rules** #33406b; **text** #f1f4ff; **dim** #9eabd0;
  - **blue** #5b9dff: the autonomous system: vehicles, robots, the dashed hull line round a system;
  - **slate** #b3bdd8: people, always as roles: users, operators, bystanders, the tether's console;
  - **teal** #3fd6c6: verification evidence: tests, pings and echoes, lamp light, dive-log entries;
  - **gold** #ffcf5c: specifications and requirements: the instruction card, the spec card, the requirement cards, assumptions;
  - **amber** #ff9d4d: the environment and its uncertainty: the situations in the dark, currents, hazards that aren't failures; also the countdown ring;
  - **violet** #b08cff: rules from outside: governments, regulators, rules of engagement, doctrine, COLREGs, standards, policy, liability;
  - **red** #ff6b7a: failures and harm, always with a word or ✗, never colour alone;
  - **green** #5fe08a: justified trust, checked answers, the takeaway.
- **Type:** Figtree for words; JetBrains Mono only for numbers and dates in tags.
- **Drawing:** flat, thin-outlined icons (car, drone, underwater vehicle, satellite, arm, vacuum, walking robot, factory cell); no textures, no logos. The water is the ground colour with at most two faint panel bands; particles never drift on their own.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so. Never more than ~4 lines of text at once; lists build one item at a time.

### Recurring elements
1. **The V&V line.** A thin line across the lower half with three stations: *validate* (requirements against purpose), *verify* (design against requirements), *validate again* (finished system against users' needs); the middle station lit teal. Built in S1-1; returns in S3-1, where its middle station stands on three pillars that crack.
2. **The lamp pool.** A blue submersible's lamp lighting a small oval of seabed: what has been specified and tested; amber situations in the dark beyond. First in S3-2 (with `vignette`); called back in S12-1 and S12-2.
3. **The tether.** A slate line from a surface console down to a blue vehicle: the link between operator and system, along which control is handed. First in S2-3; then S5-2 (control handed up to the operator), S6-4 (under ice, no tether), S7-2 (DART: control handed down for good, the tether cut).
4. **The dive log.** A teal-ruled log page where evidence is written as entries. First in S1-2 (bound into an assurance case); then S9-2 (gathered once, for every user) and S9-3 (every flaw and incident folded back), and small in S12-1.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples (all from the source, as the old outline has them)
- **The 2014 working group**: roboticists, computer scientists, engineers, verification specialists and at least one translator, hoping the mathematicians would find a mathematical space to tame the complexity, or prove none could exist; instead, **27 open research challenges in four categories**: models, abstraction, testing, tools.
- **System boundary:** a robot picks up a cup (environment); its tool changer's spare gripper on a rack (system, attached or not).
- **Industry:** robot vacuums (3.9 million from one brand in the first nine months of 2021), milking robots, industrial arms; venture capital wants a return, which needs reduced risk.
- **Governments:** the OODA loop; rules of engagement, doctrine, COLREGs; an adversary whose intent must be guessed; robots inspecting dams, power plants and nuclear reactors; regulated cars, transit, cargo ships, truck convoys, factory arms; NIST.
- **The four domains:** ground (car at the roadside, vacuum mid-floor, security robot face down in a mall fountain; but a car dead in the fast lane, a walking robot mid-stride); space (no retrieval or repair, navigation and phone service, debris, small satellites and astronomers); sea (communication under ice, poor signal-to-noise, months or years on the seabed); air (safe means landing; a crop sprayer versus a jet full of passengers; rare emergencies left to a pilot's judgment).
- **People:** factory separation; the vacuum built harmless; the convoy scout's bouncing feed; interfaces that show the wrong information, the right information the wrong way or at the wrong time; DART's final approach; the hitchhiking robot; the robot actor; the delivery robot among drunk patrons.
- **The chess robot (2022):** it grabbed and broke its seven-year-old opponent's finger; designed and tested with factory assumptions when its task needed home-care ones; a precise robot would have used only the force needed to lift a piece.
- **Trust:** airlines and space agencies folding every flaw and incident back into design; a wrench, a word processor, and a robot delivering a pizza in thirty minutes or less.

### Pause beats (4 s countdown ring each)
1. **S2.2, where does the system end?** *A robot picks up a cup. Is the cup part of the system? Its tool changer keeps a spare gripper on a rack. Is that?* *(The cup is environment. The spare gripper is part of the system, whether or not it's attached.)*
2. **S6.1, the off switch.** *Cut the power to a ground robot, a drone, an underwater vehicle and a satellite. Which ones end up safe?* *(The ground robot stops, and that's usually safe. The drone falls out of the sky. The underwater vehicle can float to the surface, which is safe enough, though help may be weeks away. The satellite keeps going, on a path nobody can predict.)*
3. **S8.1, the chess robot.** *The robot did what it was built to do. So which assumption behind it was wrong?* *(It was designed and tested with factory assumptions: people get out of the way, and separation keeps them safe. Its task needed a child to keep reaching into its workspace, turn after turn. S8.2 works it through.)*

---

## S0. Cold open (~1.0 min) *[PDF pp. 26–27]*

**S0.1: The apprentice**
- Give a machine instructions and let it loose: it does exactly what you asked.
- Then the instructions turn out incomplete, and you scramble to stop it before it gets precisely what you asked for.
- The writer Brian Christian calls this the sorcerer's apprentice problem.

*Voiceover (recorded, F01, 20.48 s; cues s1 3.52 · s2 5.92 · s3 16.08):*
> Give a machine a set of instructions, and let it loose. {s1} It does exactly what you asked. {s2} Then you realize the instructions were incomplete, and you scramble to stop it before it gets, in some clever and horrible way, precisely what you asked for. {s3} The writer Brian Christian calls this the sorcerer's apprentice problem.

*Animation, slide S0-1 · The apprentice*
- On "machine" (0.32 s) a small blue robot sets at lower left beside an empty glass tank (*illustration*); on "instructions," (1.20 s) a gold card clips to its side, *Fill the tank.*, with room left for a second line. On "loose." (2.72 s) the robot's arm swings onto the tank's inlet.
- s1 (3.52 s): on "exactly" (3.92 s) teal water rises in the tank toward a thin gold *full* mark and meets it on "asked." (4.96 s).
- **The device: the line nobody wrote.** s2 (5.92 s): on "incomplete," (7.76 s) the card's empty second line outlines itself as a dashed gap where *…then stop* should be. On "scramble" (9.04 s) a slate *stop* button lights on the far wall, out of the robot's reach, while the water climbs past the mark. On "precisely" (13.52 s) it brims and spills over the rim, turning red as it spreads across the floor, *precisely what you asked for*.
- s3 (16.08 s): on "Brian" (16.56 s) a caption sets across the lower third, *the sorcerer's apprentice problem*, with *Brian Christian, writer* small beneath it; on "problem." (19.76 s) a thin underline draws under the caption. Nothing moves after.

**S0.2: Twenty-seven open problems**
- In 2014 a working group (roboticists, computer scientists, engineers, verification specialists, at least one translator) hoped the mathematicians would find a mathematical space to tame the complexity, or prove none could exist.
- That didn't happen: out came twenty-seven open research challenges, in four categories: models, abstraction, testing, tools.
- The road map: what verification is, why autonomy breaks it, why we need it anyway.

*Voiceover (recorded, F02, 38.72 s; cues s1 11.44 · s2 20.76 · s3 26.68 · s4 32.32):*
> In 2014, a working group met with a simple hope: roboticists, computer scientists, engineers, verification specialists, and at least one translator. {s1} They would explain their problem to the mathematicians, who would find a mathematical space to tame its complexity, or prove that none could exist. {s2} That's not what happened. What came out was a list of twenty-seven open research challenges, {s3} in four categories: models, abstraction, testing, and tools. {s4} So today: what verification is, why autonomy breaks it, and why we need it anyway.

*Animation, slide S0-2 · Twenty-seven open problems*
- On "2014," (0.24 s) a slate year tag *2014* sets top-left. From "roboticists," (4.40 s) role tags pop in a row along the top, one as each is said, the last on "translator." (10.16 s): *at least one translator*.
- **The device: a sounding line that finds no bottom.** s1 (11.44 s): on "mathematicians," (13.12 s) a *mathematicians* tag sets centre-top and a weighted sounding line drops from it into the dark water below (*illustration*). On "tame" (16.36 s) a dashed gold floor waits a little way down, *a space that tames the complexity*; on "none" (19.12 s) a second dashed floor beneath it, *or a proof that none exists*.
- s2 (20.76 s): on "happened." (21.60 s) the line's weight passes through both dashed floors, which fade, and runs on into the dark without touching bottom. On "twenty-seven" (24.08 s) teal tags start rising up the line while a counter beside it counts to *27 open research challenges*, done by "challenges," (25.76 s).
- s3 (26.68 s): four open bins set across the bottom of the frame, and the tags drop into them as each bin is named: on "models," (28.24 s), "abstraction," (29.08 s), "testing," (30.32 s) and "tools." (31.12 s).
- s4 (32.32 s): the line and bins slide down and out; three lines write at the top, one per phrase: on "verification" (33.60 s) *what verification is*, on "autonomy" (35.48 s) *why autonomy breaks it*, on "need" (37.60 s) *why we need it anyway*.

---

## S1. What verification is (~0.9 min) *[§1.1, PDF p. 27]*

**S1.1: Three checks**
- Three checks, in order: validate the requirements against what the system is for; verify the design, or a model of it, against the requirements; validate the finished system against its users' real needs.
- Verification is the middle step, and the subject of this video.

*Voiceover (recorded, F03, 27.68 s; cues s1 3.84 · s2 9.52 · s3 16.96 · s4 23.36):*
> Building anything that matters involves three checks. {s1} First, validate: does the list of requirements match what the system is for? {s2} Second, verify: once it's designed, does the design, or a model of it, meet those requirements? {s3} Third, validate again: does the finished system meet its users' real needs? {s4} Verification is the middle step, and it's the one this story is about.

*Animation, slide S1-1 · Three checks*
- **The device: the V&V line (recurring 1), each station a pair brought together.** On "three" (2.48 s) a thin line draws across the lower half with three empty station markers.
- s1 (3.84 s): on "validate:" (4.72 s) station 1, *validate*: a gold *requirements* card and a slate *what it's for* tag slide toward each other and, on "match" (7.28 s), meet edge to edge under a thin bracket.
- s2 (9.52 s): on "verify:" (10.40 s) station 2, *verify*: a blue *design* block sets, with a fainter *model of it* behind it on "model" (14.24 s); on "requirements?" (15.96 s) the gold card slides along the line from station 1 and lays over the design.
- s3 (16.96 s): on "validate" (17.84 s) station 3, *validate again*: a finished blue system and a slate *users' real needs* tag, meeting on "needs?" (21.92 s).
- s4 (23.36 s): on "middle" (24.56 s) stations 1 and 3 dim and station 2 lights teal and lifts a little, *verification*; on "story" (26.68 s) a small teal tag under it, *our subject*.

**S1.2: What comes out**
- Verification: gaining confidence that a design is correct, or that it has certain properties, usually about safety, security or ethics.
- The evidence piles up into an assurance case: the argument that the system really has those properties.
- Validation asks whether we're building the right thing; verification, whether we're building the thing right.

*Voiceover (recorded, F04, 27.60 s; cues s1 7.20 · s2 11.52 · s3 18.40):*
> Verification is the process of gaining confidence that a design is correct, or that it has certain properties. {s1} Usually properties about safety, security, or ethics. {s2} The evidence piles up into an assurance case: the argument that the system really has those properties. {s3} A handy way to keep the two apart: validation asks whether we're building the right thing. Verification asks whether we're building the thing right.

*Animation, slide S1-2 · What comes out*
- On "confidence" (2.32 s) a definition card writes at left: *Verification: gaining confidence that a design is correct, or that it has certain properties*; *correct* lights on "correct," (4.08 s) and *properties* on "properties." (5.92 s).
- s1 (7.2 s): three gold property chips drop under the card: on "safety," (8.56 s) *safety*, on "security," (9.52 s) *security*, on "ethics." (10.24 s) *ethics*.
- s2 (11.52 s): **the dive log (recurring 4)**: on "evidence" (11.68 s) a teal-ruled log page opens at right and four entries write in one by one (*test*, *proof*, *simulation*, *field trial*; *for example*); on "assurance" (13.12 s) the pages bind into a folder, *assurance case*; on "argument" (14.72 s) a gold claim line sets on top of it, *the system has these properties*, with thin teal threads down to each entry.
- **The device: two words that trade places.** s3 (18.4 s): the card and folder slide up and shrink; on "validation" (20.72 s) a large line writes, *validation: building the right thing*; on "Verification" (24.24 s) a copy drops beneath it reading *verification: building the right thing*, and on "thing" (26.64 s) its words *right* and *thing* swap places in two small arcs, *the thing right*. Nothing moves after.

---

## S2. What counts as autonomous (~1.7 min) *[§1.1, PDF pp. 27–28]*

**S2.1: Two conditions**
- An autonomous system makes decisions from local information about its environment, *and* its interaction with that environment is intractably complex.
- The second clause is the point: it picks out exactly the systems where verification gets hard.
- Robots move through their world; immobots stay put and change their surroundings (a factory cell); they come in teams, sometimes with humans, with the decisions made in one place or spread across them all.

*Voiceover (recorded, F05, 35.52 s; cues s1 4.00 · s2 8.00 · s3 19.52 · s4 22.56 · s5 28.72):*
> What counts as an autonomous system? Two conditions. {s1} It makes decisions based on local information about its environment, {s2} and its interaction with that environment is intractably complex. That second clause is the point: it picks out exactly the systems where verification gets hard. {s3} Some move through their world: robots. {s4} Some stay put, but change their surroundings, like a factory cell. Those are called immobots. {s5} And they come in teams, sometimes with humans in them, with the decisions made in one place, or spread across them all.

*Animation, slide S2-1 · Two conditions*
- On "autonomous" (1.08 s) a row of machine icons drifts in along the top (a calculator, a thermostat, a car, a drone, a factory cell, an underwater vehicle; *for example*); on "Two" (2.64 s) two empty sieve slats set below them, one above the other.
- **The device: a two-clause sieve.** s1 (4 s): on "local" (5.52 s) the upper slat writes *decides from local information about its environment*; the icons settle through it, and the calculator, which senses nothing, stays on top. s2 (8 s): on "intractably" (10.76 s) the lower slat writes *interaction with it: intractably complex*; on "second" (13.04 s) it lights gold and the thermostat stays on it, its world too simple; on "hard." (18.24 s) the car, the drone, the factory cell and the underwater vehicle drop through, tinted blue, *where verification gets hard*.
- s3 (19.52 s): on "robots." (21.52 s) the car, drone and underwater vehicle each glide a short way along a path of their own, *robots: they move*.
- s4 (22.56 s): on "surroundings," (24.32 s) the factory cell stays put while the parts on the benches around it change shape, and on "immobots." (27.52 s) its tag sets, *immobots: stay put, change their surroundings*.
- s5 (28.72 s): on "teams," (29.52 s) four machines group, and a slate figure joins them on "humans" (30.84 s); on "one" (33.12 s) a single hub lights in their middle with lines to each; on "spread" (34.24 s) the hub fades and links run between every pair of them.

**S2.2: Where does the system end?**
- The system is its hardware, software, perception, actuation, communications and decision-making, treated as one unit that acts in the world.
- Pause beat: a robot picks up a cup; is the cup part of the system? Its tool changer keeps a spare gripper on a rack; is that?
- The cup is environment; the spare gripper is part of the system, whether or not it's attached.

*Voiceover (recorded, F06, 31.08 s; cues s1 11.52 · s2 20.00 · s3 24.76; gap 20.77–24.76 s):*
> So where does the system end? It's the hardware, software, perception, actuation, communications and decision-making, treated as one unit that acts in the world. {s1} A robot picks up a cup. Is the cup part of the system? And its tool changer keeps a spare gripper on a rack. Is that? {s2} Your turn. `<gap 4>` {s3} The cup is environment. The spare gripper is part of the system, whether or not it's attached.

*Animation, slide S2-2 · Where does the system end?*
- On "hardware," (3.00 s) a blue robot arm sets centre-left and its parts light in turn as they are named, the last on "decision-making," (7.28 s). **The device: the hull line.** On "unit" (9.12 s) a dashed blue outline closes round all six, like a pressure hull round what belongs inside, *the system*.
- s1 (11.52 s): on "cup." (12.64 s) the arm lifts a plain cup; on "system?" (14.48 s) a small *?* sets over it. On "rack." (18.00 s) a tool rack sets at the right with a spare gripper on it; on "that?" (19.04 s) a *?* over the gripper.
- s2 (20 s): on "turn." (20.24 s) everything holds; the countdown ring (recurring 5) runs from 20.77 s to 24.76 s in the top-right corner, and nothing else moves.
- s3 (24.764 s): on "environment." (25.88 s) the cup tints amber and the dashed hull line draws back clear of it, *environment*; on "gripper" (27.32 s) the line pushes out a dashed lobe across to the rack and closes round the spare gripper, *system*; on "attached." (30.63 s) a small tag under the lobe, *attached or not*.

**S2.3: Users, operators, behavior**
- A user controls the system without understanding the technology inside; an operator understands that complexity and uses it. A user who gives it a task its designers never imagined becomes an operator, for that task.
- The behavior a system exhibits is the actions it chooses; the designed behavior is the algorithm that says which action to take in which situation.
- For autonomy, those situations are unstructured, and the right action is genuinely uncertain.

*Voiceover (recorded, F07, 35.20 s; cues s1 1.92 · s2 11.20 · s3 18.40 · s4 23.04 · s5 28.96):*
> Two more distinctions. {s1} A user controls the system without understanding the technology inside it. An operator understands that complexity, and uses it. {s2} And a user who gives the system a task its designers never imagined becomes an operator, for that task. {s3} The behavior a system exhibits is the actions it chooses in the world. {s4} The designed behavior is the algorithm that says which action to take in which situation. {s5} For autonomy, those situations are unstructured, and the right action is genuinely uncertain.

*Animation, slide S2-3 · Users, operators, behavior*
- On "distinctions." (0.56 s) **the tether (recurring 3)** draws: a slate console at the top of the frame, a blue underwater vehicle below, the line between them.
- s1 (1.92 s): on "user" (2.24 s) the console shows one large button, *user*, and the vehicle's inside is a closed dark box; on "operator" (7.12 s) the console turns into a panel of dials, *operator*, and on "complexity," (8.88 s) the vehicle's box opens to show its parts.
- **The device: a badge that changes with the task.** s2 (11.2 s): the console is back to its button; on "task" (12.88 s) a new task card slides onto it, *a task nobody designed for* (*for example: survey a wreck*); on "operator," (15.84 s) the console's badge flips from *user* to *operator*, and on "that" (16.96 s) a suffix writes on, *for that task*.
- s3 (18.4 s): the console slides up out of frame; on "exhibits" (19.52 s) the vehicle draws its track through the water behind it, a teal line with a few turns, *the behavior it exhibits: the actions it chooses*. s4 (23.04 s): on "algorithm" (24.80 s) a gold card sets beside the track, rows of *situation → action* (*sketch*); on "situation." (27.60 s) each turn of the track links back to one row with a thin line.
- s5 (28.96 s): on "unstructured," (31.20 s) irregular amber shapes fill the water ahead that match no row; on "uncertain." (34.24 s) the track's next segment draws as three faint dashed options, none chosen.

---

## S3. Why the usual recipe breaks (~1.0 min) *[§1.1, PDF pp. 27–28]*

**S3.1: Three assumptions**
- Verification rests on three assumptions: an adequate specification to check against; what you learn in evaluation carries over to real operation; the evaluation fits a limited budget of time and cost while still cutting the risk enough.
- Autonomous systems are usually poorly specified, or underspecified.
- We lack the theory to say which part of their behavior must be evaluated, so results don't obviously generalize, and there's no way to bound how much evaluation is enough.

*Voiceover (recorded, F08, 33.20 s; cues s1 16.96 · s2 22.00 · s3 29.20):*
> Verification rests on three assumptions. There's an adequate specification to check against. What you learn in evaluation carries over to real operation. And the evaluation fits a limited budget of time and cost, while still cutting the risk enough. {s1} Autonomous systems are usually poorly specified, or underspecified. {s2} And we lack the theory to say which part of their behavior must be evaluated, so results don't obviously generalize. {s3} Which means there's no way to bound how much evaluation is enough.

*Animation, slide S3-1 · Three assumptions*
- On "rests" (0.80 s) the V&V line returns (recurring 1) with only its teal middle station, now raised on three empty plinths.
- **The device: three pillars under the station.** On "specification" (3.96 s) pillar 1 rises, gold, *an adequate specification*; on "carries" (7.84 s) pillar 2, *results carry over to operation*; on "budget" (12.64 s) pillar 3, *fits the time and cost*, with a small *still cuts the risk* tag on "risk" (15.44 s).
- s1 (16.96 s): on "underspecified." (20.48 s) pillar 1 cracks red from top to bottom, *underspecified*.
- s2 (22 s): on "theory" (22.84 s) pillar 2 cracks, *no theory of what to evaluate*; on "generalize." (27.92 s) a red tag under it, *results don't generalize*.
- s3 (29.2 s): on "bound" (30.76 s) pillar 3 cracks, *no bound on "enough"*; the station settles a few degrees askew on its three cracked supports by "enough." (32.60 s), and stays.

**S3.2: Underspecified by design**
- An autonomous system exists to choose a sensible action in circumstances nobody could list in advance; its designers, by definition, don't know the details of what it will face.
- So a complete specification can't exist: if we could write one, we wouldn't need autonomy.
- The situations we do test are a scatter of points, in a space we can't even bound; the challenge lies beyond the reach of today's tools.

*Voiceover (recorded, F09, 29.20 s; cues s1 2.00 · s2 14.16 · s3 26.00):*
> Here's the deeper reason. {s1} An autonomous system exists to choose a sensible action in circumstances nobody could list in advance. Its designers, by definition, don't know the details of what it will face. {s2} So a complete specification can't exist; if we could write one, we wouldn't need autonomy. And the situations we do test are a scatter of points, in a space we can't even bound. {s3} The challenge lies beyond the reach of today's tools.

*Animation, slide S3-2 · Underspecified by design*
- On "deeper" (0.56 s) the frame becomes dark water over a seabed, a blue submersible hanging at upper left with its lamp off (*illustration*).
- s1 (2 s): on "circumstances" (5.60 s) faint amber shapes show for a moment all across the seabed and fade, *circumstances nobody could list*. **The device: the lamp pool (recurring 2).** On "designers," (9.32 s) the lamp switches on, a cone of light reaching a small oval of seabed; on "know" (11.52 s) everything outside the oval is dark again.
- s2 (14.16 s): on "specification" (14.92 s) a gold spec card sets beside the submersible, its few lines describing only what lies in the pool; on "exist;" (16.36 s) a red stroke through the word *complete* on its header; on "autonomy." (19.04 s) a line under it, *if we could write it, we wouldn't need autonomy*.
- On "scatter" (22.52 s) a handful of teal test points land inside the pool. **`vignette`** from "space" (23.84 s): the dark at the frame's edges grows inward, softening every edge of the seabed beyond the lamp, until on "bound." (24.88 s) the space has no visible boundary at all, only the pool and its points; the effect eases off by 26.0 s, leaving the plain dark.
- s3 (26 s): on "reach" (27.52 s) a thin teal ring marks where the lamp's beam gives out, *today's tools*; on "tools." (28.48 s) a small amber arrow points past it into the dark. Nothing moves after.

---

## S4. Who needs it (~1.3 min) *[§1.2.1–1.2.3, PDF pp. 29–30]*

**S4.1: Industry**
- Verification is how a company knows its product meets customers' expectations and won't trigger lawsuits.
- Autonomy already pays: one brand of robot vacuum shipped 3.9 million units in the first nine months of 2021, alongside milking robots and industrial arms.
- Venture capital wants a return, and the return only comes when the risk of using the system is reduced, through verification and validation.

*Voiceover (recorded, F10, 34.00 s; cues s1 5.04 · s2 11.52 · s3 23.52):*
> So who needs autonomous systems verified? Start with industry. {s1} Verification is how a company knows its product meets customers' expectations, and won't trigger lawsuits. {s2} And autonomy already pays. One brand of robot vacuum shipped three point nine million units in the first nine months of 2021, alongside milking robots and industrial arms. {s3} Venture capital keeps pouring in, and it wants a return. That return only comes when the risk of using the system is reduced, through verification and validation.

*Animation, slide S4-1 · Industry*
- On "verified?" (2.00 s) a heading sets, *who needs it?*; on "industry." (3.84 s) a blue factory outline at left.
- s1 (5.04 s): on "product" (7.28 s) a blue product box slides from the factory toward a slate customer tag; on "expectations," (8.56 s) a gold *meets expectations* tag clips to it, and on "lawsuits." (10.48 s) a red *lawsuit* tag hovering over the box drops away.
- s2 (11.52 s): on "pays." (12.88 s) the scene slides up; on "three" (15.84 s) a teal bar counts up to *3.9 million robot vacuums*, with *one brand · first nine months of 2021* under it, done by "2021," (19.08 s); a milking robot sets beside it on "milking" (20.88 s) and an industrial arm on "industrial" (22.00 s), neither with a brand.
- **The device: the ballast of risk.** s3 (23.52 s): on "capital" (23.92 s) a gold float, *investment*, sets in dark water; on "return." (26.60 s) a dashed line at the surface above it, *return*. On "risk" (29.28 s) a red ballast weight, *risk*, shows on a line under the float, holding it down; on "verification" (31.92 s) a teal *V&V* release opens, the ballast drops away into the dark, and the float rises to the surface line by "validation." (33.04 s).

**S4.2: Science**
- A single impressive demo is an anecdote.
- To show a system meets its requirements, its performance must be reproducible and must generalize to a broad range of contexts: what any science demands.
- So verification forces researchers to look at their own work with a critical eye.

*Voiceover (recorded, F11, 20.96 s; cues s1 1.92 · s2 5.20 · s3 15.88):*
> Science needs it too. {s1} A single impressive demo is an anecdote. {s2} To show a system meets its requirements, its performance must be reproducible, and it must generalize to a broad range of contexts. That's what any science demands. {s3} So verification forces researchers to look at their own work with a critical eye.

*Animation, slide S4-2 · Science*
- On "Science" (0.00 s) a heading, *science*.
- **The device: the same echo, in many waters.** s1 (1.92 s): on "demo" (3.12 s) a small blue emitter sends one sonar ping and a single teal echo comes back from a target, bright; on "anecdote." (4.08 s) the label *one demo: an anecdote*.
- s2 (5.2 s): on "reproducible," (8.96 s) the ping repeats three times in the same water, each echo landing on the same mark; on "generalize" (10.72 s) the scene splits into five panels of different water (*shallow, deep, murky, cold, strong current*; *for example*), each pinged once, every echo landing on its mark by "contexts." (12.48 s); on "science" (14.32 s) a teal tag, *reproducible · general*.
- s3 (15.88 s): on "researchers" (17.76 s) the five panels fold back onto the first one; on "critical" (20.00 s) its single bright echo is ringed in teal, *checked again*. Nothing moves after.

**S4.3: The public interest**
- Governments and other public bodies design autonomous systems where industry doesn't, and test, verify and certify them; they deploy them and regulate them across every use; they make the policy that says which uses are acceptable at all.
- How far these systems can be verified sets how far they can be deployed and regulated.

*Voiceover (recorded, F12, 25.52 s; cues s1 4.56 · s2 10.80 · s3 14.24 · s4 18.64):*
> And then there's the public interest. Governments and other public bodies {s1} design autonomous systems where industry doesn't, and test, verify and certify them. {s2} They deploy them, and regulate them across every use. {s3} And they make the policy that says which uses are acceptable at all. {s4} So the degree to which these systems can be verified effectively sets the degree to which they can be deployed and regulated.

*Animation, slide S4-3 · The public interest*
- On "public" (1.12 s) a violet block sets at left, *governments and public bodies*.
- s1 (4.56 s): violet verb tags leave the block one by one as they are said: on "design" (4.56 s) *design*, on "test," (7.92 s) *test*, on "verify" (8.76 s) *verify*, on "certify" (9.44 s) *certify*. s2 (10.8 s): on "deploy" (11.08 s) *deploy*, on "regulate" (11.96 s) *regulate*.
- s3 (14.24 s): on "policy" (15.36 s) *set policy*, and on "acceptable" (17.24 s) a small subline under it, *which uses are acceptable*.
- **The device: a depth rating.** s4 (18.64 s): the tags gather to the left; a large dial sets at right, its face a depth scale (*illustration*), with two needles: teal *verified to* and violet *deployed and regulated to*. On "verified" (20.64 s) the teal needle swings deeper; on "sets" (22.28 s) the violet needle follows it down and stops exactly at it, never past; on "deployed" (23.76 s) the teal needle eases back a little, and the violet one comes back with it.

---

## S5. Governments as users (~1.8 min) *[§1.2.3.1–1.2.3.2, PDF pp. 30–33]*

**S5.1: The OODA loop**
- Military users think in terms of the OODA loop: observe, orient, decide, act. Close your loop faster than an adversary, and you have the advantage.
- Autonomy helps most with observing and orienting, and sometimes with the decision too.
- On top of the technical loop sit rules of engagement (varying by nation), doctrine (by alliance) and regulations like the COLREGs, the collision rules at sea: each another layer of requirements, each making verification more complex.

*Voiceover (recorded, F13, 35.84 s; cues s1 13.04 · s2 19.20 · s3 30.48):*
> Military users have a pressing need. They often think in terms of the OODA loop: observe, orient, decide, act. Close your loop faster than an adversary, and you have the advantage. {s1} Autonomy helps most with observing and orienting, and sometimes it can make the decision too. {s2} But on top of the technical loop sit rules of engagement, which vary by nation; doctrine, which varies by alliance; and regulations like the COLREGs, the collision rules at sea. {s3} Each one is another layer of requirements, and each makes verification more complex.

*Animation, slide S5-1 · The OODA loop*
- On "OODA" (4.16 s) a four-arc wheel draws, its arcs labelled as they are said: *observe* on "observe," (5.20 s), *orient* on "orient," (6.32 s), *decide* on "decide," (6.88 s), *act* on "act." (7.96 s).
- **The device: two loops racing.** On "Close" (8.80 s) a second, red wheel sets beside it, *adversary*, and a marker runs round each; on "faster" (9.52 s) the blue wheel's marker speeds up and gains a lap; on "advantage." (11.88 s) a small lap count under each, *3* against *2*, and both wheels stop.
- s1 (13.04 s): the red wheel slides away; on "observing" (14.60 s) the *observe* and *orient* arcs fill blue, *autonomy helps most*; on "decision" (17.76 s) the *decide* arc fills dashed, *sometimes*.
- s2 (19.2 s): violet translucent sheets lay over the wheel one by one: on "rules" (21.20 s) *rules of engagement: vary by nation*; on "doctrine," (24.24 s) *doctrine: varies by alliance*; on "COLREGs," (27.68 s) *regulations: the COLREGs, collision rules at sea*.
- s3 (30.48 s): on "layer" (31.68 s) a gold counter beside the stack reads *requirements* and steps up once per sheet; on "complex." (34.96 s) the wheel under three sheets dims, *harder to verify*.

**S5.2: A thinking adversary**
- Military systems face an adversary whose intent has to be guessed.
- When uncertainty climbs past a threshold, the autonomy may be taken offline, deferring to the operator's broader experience and judgment; then the operator is part of the autonomy, and the thing to verify is a hybrid of robot and human, where mistakes are very costly.
- Other agencies send robots to inspect dams, power plants and nuclear reactors: hostile environments, but not deliberately trying to win.

*Voiceover (recorded, F14, 35.36 s; cues s1 5.20 · s2 14.00 · s3 24.16):*
> Military systems also face an adversary, whose intent has to be guessed. {s1} When uncertainty climbs past a threshold, the autonomy may be taken offline, deferring to the operator's broader experience and judgment. {s2} At that point the operator is part of the autonomy, and the thing to verify is a hybrid of robot and human, where mistakes are very costly. {s3} Other agencies send robots to inspect dams, power plants and nuclear reactors. Those environments are hostile and hard to work around, but they aren't deliberately trying to win.

*Animation, slide S5-2 · A thinking adversary*
- On "adversary," (1.92 s) a red faceless shape sets beyond the blue vehicle at right; on "intent" (3.20 s) a red *?* over it, *intent: guessed*.
- **The device: an uncertainty gauge that hands control up the tether.** s1 (5.2 s): an amber uncertainty gauge stands beside the vehicle with a threshold line; on "climbs" (6.08 s) its level rises and crosses the line on "threshold," (6.96 s). On "offline," (9.36 s) the vehicle's decision light dims and a gold *decision* token travels up the tether (recurring 3) to the operator's console at the top, arriving by "judgment." (12.88 s).
- s2 (14 s): on "operator" (15.12 s) the vehicle's dashed hull line (callback S2-2) stretches up the tether and closes round the console as well; on "hybrid" (19.04 s) its label, *what to verify: robot + human*; on "costly." (22.72 s) a red tag, *costly mistakes*.
- s3 (24.16 s): the scene slides off; small inspection robots set at three slate structures as they are named: on "dams," (26.40 s), "power" (27.24 s), "nuclear" (28.08 s); on "hostile" (30.88 s) amber hazard marks round each; on "deliberately" (33.60 s) the red *?* from the start returns small and is struck through, *no adversary*.

**S5.3: Consumers, the public good, standards**
- Governments also regulate what consumers and companies use: self-driving cars and transit, cargo ships and truck convoys, robot arms on factory floors. Standards bodies such as NIST in the US are working out how to verify autonomy.
- When a system serves the public good, its ethical and moral implications have to be verified too.
- Public safety raises subtler questions: each robot avoids people, but is a crowd of them still safe? Is it safe in low-power mode? Could its interaction with the world set off a cascade that ends somewhere unsafe?

*Voiceover (recorded, F15, 38.96 s; cues s1 17.12 · s2 23.44 · s3 31.20 · s4 33.60):*
> Governments also regulate what consumers and companies use: self-driving cars and transit, cargo ships and truck convoys, robot arms on factory floors. Standards bodies, like NIST in the US, are working out how to verify autonomy. {s1} When a system serves the public good, its ethical and moral implications have to be verified too. {s2} And public safety raises subtler questions. Each robot avoids people; is a crowd of them still safe? {s3} Is it safe in low-power mode? {s4} Could its interaction with the world set off a cascade of events that ends somewhere unsafe?

*Animation, slide S5-3 · Consumers, the public good, standards*
- On "regulate" (1.04 s) a violet band sets across the top, *regulated*; icons file in under it as they are named, from "cars" (4.64 s) to "arms" (8.96 s). On "Standards" (11.20 s) a violet chip, *standards bodies: NIST (US)*, and on "verify" (15.04 s) a line from it to a card, *how to verify autonomy?*
- s1 (17.12 s): on "public" (18.40 s) the band's label turns to *public good*; on "ethical" (19.76 s) two violet items join the card, *ethical*, *moral*, settling on "verified" (22.12 s).
- **The device: polite robots that close a corridor.** s2 (23.44 s): on "questions." (25.44 s) the top slides away and a corridor opens across the lower half with a slate figure walking along it; on "avoids" (27.44 s) one blue robot steps neatly aside; on "crowd" (29.28 s) six more arrive, each stepping aside in turn, until on "safe?" (30.32 s) their sidesteps line up into a wall across the corridor, outlined amber.
- s3 (31.2 s): on "low-power" (32.08 s) one robot's battery bar drains to a sliver and its outline fades to half, *safe in low-power mode?*
- s4 (33.6 s): on "cascade" (35.84 s) a small amber event at one end tips the next and the next, each a little larger; on "unsafe?" (38.08 s) the last one lights red.

---

## S6. Every domain fails differently (~2.8 min) *[§1.3–1.3.4, PDF pp. 33–38]*

**S6.1: The Off Switch**
- Each domain brings its own risks. Cut the power to a ground robot, a drone, an underwater vehicle and a satellite: which ones end up safe? (Pause beat.)
- The ground robot stops: usually safe. The drone falls. The underwater vehicle can float to the surface, safe enough, though help may be weeks away. The satellite keeps going, on a path nobody can predict.

*Voiceover (recorded, F16, 30.84 s; cues s1 4.16 · s2 8.48 · s3 13.24; gap 9.25–13.24 s):*
> Each domain brings its own risks. Here's a quick test. {s1} Cut the power to each of these. Which ones end up safe? {s2} Your turn. `<gap 4>` {s3} The ground robot stops, and that's usually safe. The drone falls out of the sky. The underwater vehicle can float to the surface, which is safe enough, though help may be weeks away. And the satellite just keeps going, on a path nobody can predict.

*Animation, slide S6-1 · The Off Switch*
- On "domain" (0.32 s) four panels set across the frame, each with a blue machine running: a ground robot, a drone, an underwater vehicle, a satellite; on "test." (3.20 s) a power switch sets under each, *on*.
- **The device: four switches, four fates.** s1 (4.16 s): on "power" (4.56 s) all four switches flip to *off* together and the machines freeze mid-motion; on "safe?" (7.36 s) the question writes across the top, *Which ones end up safe?*
- s2 (8.48 s): on "turn." (8.80 s) everything holds; the countdown ring runs from 9.25 s to 13.24 s in the top-right corner, and nothing else moves.
- s3 (13.244 s): the fates play one at a time: on "stops," (14.28 s) the ground robot stays where it is, green *✓ stops*; on "falls" (17.96 s) the drone drops out of the bottom of its panel, red *✗ falls*; on "float" (21.28 s) the underwater vehicle sheds a drop weight and rises to the surface line, green *✓ surfaces*, with an amber subline on "weeks" (25.00 s), *help may be weeks away*; on "satellite" (26.52 s) the satellite drifts on, and on "nobody" (29.24 s) its dashed path forks into several, red *✗ path unpredictable*.

**S6.2: Ground**
- On the ground, removing power usually leaves a safe, stopped robot: a self-driving car parked at the roadside; a robot vacuum stalled mid-floor, far easier to spot than a stray toy brick; a security robot face down in a mall fountain, more tourist attraction than danger.
- But a car that shuts down in the fast lane isn't safe, and a walking robot can't just stop mid-stride.
- Ground robots share our space (nursing, delivery, surgical robots, vacuums): stopping is less often the wrong answer, but hurting a person is more likely.

*Voiceover (recorded, F17, 39.52 s; cues s1 5.04 · s2 19.36 · s3 26.32 · s4 33.92):*
> On the ground, removing power usually leaves a safe, stopped robot. {s1} A self-driving car parked at the roadside. A robot vacuum stalled mid-floor, far easier to spot than a stray Lego brick. A security robot face down in a mall fountain: more tourist attraction than danger. {s2} But a car that shuts down in the fast lane isn't safe, and a walking robot can't just stop mid-stride. {s3} Ground robots also share our space: nursing robots, delivery robots, surgical robots, vacuums. {s4} Stopping is less often the wrong answer here. But hurting a person is more likely.

*Animation, slide S6-2 · Ground*
- On "removing" (1.20 s) a blue power-off pin hangs top-centre, *stop here*; on "stopped" (3.80 s) a label under it, *usually safe*.
- **The device: one stop pin dropped into five places.** s1 (5.04 s): the pin drops into three small scenes in turn, each lighting green: on "roadside." (6.88 s) a car at the kerb; on "mid-floor," (9.52 s) a robot vacuum in a room, a small toy brick beside it on "brick." (12.80 s), the vacuum far easier to see; on "fountain:" (15.92 s) a security robot face down in a fountain, with a slate caption on "tourist" (17.24 s), *more tourist attraction than danger*.
- s2 (19.36 s): two more scenes, the pin lighting red: on "fast" (20.96 s) a car stopped in the fast lane, traffic closing behind it; on "mid-stride." (24.96 s) a walking robot frozen on one leg, tipping.
- s3 (26.32 s): the five scenes shrink to a strip along the top; robots set round a slate figure, close to it, one per name: on "nursing" (29.12 s), "delivery" (30.36 s), "surgical" (31.44 s), "vacuums." (32.72 s).
- s4 (33.92 s): two bars set under them; on "less" (34.80 s) *stopping is the wrong answer* shrinks; on "hurting" (37.12 s) *hurting a person* grows red, settling on "likely." (38.80 s).

**S6.3: Space**
- Once deployed, a spacecraft can't be retrieved or repaired, and even a dead one can do damage just by drifting.
- It may be far from everyone, yet a failure can knock out navigation or phone service, or come crashing back to Earth.
- So fault management matters: stay in contact during every available window, and behave predictably while out of contact. Small satellites are cheaper and riskier, but still bother astronomers and threaten bigger missions with debris.

*Voiceover (recorded, F18, 33.44 s; cues s1 9.92 · s2 17.76 · s3 26.56):*
> Space is the opposite. Once deployed, a spacecraft can't be retrieved or repaired, and even a dead one can do damage just by drifting. {s1} It may be far from everyone, yet a failure can knock out navigation or phone service, or come crashing back to Earth. {s2} So fault management matters: stay in contact during every available window, and behave predictably while out of contact. {s3} Small satellites are cheaper and riskier, but even they bother astronomers, and threaten bigger missions with debris.

*Animation, slide S6-3 · Space*
- On "Space" (0.00 s) a blue satellite sets high in a dark sky over the curve of the Earth; on "retrieved" (4.56 s) and "repaired," (5.36 s) two slate tags under it, each struck through. On "drifting." (8.76 s) a second, dead satellite drifts slowly across the sky, *still dangerous*.
- s1 (9.92 s): on "everyone," (11.16 s) thin lines run from the satellite down to many points on the Earth; on "navigation" (13.28 s) a navigation icon at one line's end goes dark as its line turns red and breaks, and on "phone" (14.24 s) a phone icon does the same.
- **The device: debris streaking down.** **`lightTrail`** from "crashing" (16.00 s): broken pieces fall from the satellite into the atmosphere, each drawing a bright streak behind it, through "Earth." (16.80 s) and a short hold to about 17.6 s; then the streaks thin to plain lines and fade.
- s2 (17.76 s): on "fault" (18.00 s) a ground station sets on the Earth's edge with three teal contact windows arcing over it; on "contact" (20.48 s) the satellite passes through each window and its link lights teal; on "predictably" (23.72 s) between windows it follows a dashed predicted track exactly, *out of contact: predictable*.
- s3 (26.56 s): on "Small" (26.56 s) a cluster of small satellites, *cheaper · riskier*; on "astronomers," (30.48 s) a telescope's round field of view with a row of their dots crossing it; on "debris." (32.72 s) a red debris fleck drifts toward a large satellite.

**S6.4: Sea**
- Three things make underwater autonomy special. Communication: under ice the operator can barely reach the vehicle, so when something goes wrong it has to figure it out itself.
- Sensing: the signal-to-noise ratio is poor, yet a high-stakes decision, like whether a contact is friendly, may rest on it.
- Persistence: some vehicles sit on the seabed for months or years, crusted with growth, shoved around by storms, their landmarks gone. It isn't enough to verify it on day one; it has to work after the storm.

*Voiceover (recorded, F19, 36.24 s; cues s1 4.32 · s2 12.88 · s3 21.60 · s4 31.36):*
> At sea, three things make underwater autonomy special. {s1} Communication: under ice, the operator can barely reach the vehicle, so when something goes wrong, it has to figure it out itself. {s2} Sensing: the signal-to-noise ratio is poor, yet a high-stakes decision, like whether a contact is friendly, may rest on it. {s3} And persistence: some vehicles sit on the seabed for months or years, crusted with growth, shoved around by storms, their landmarks gone. {s4} So it isn't enough to verify it on day one. It has to work after the storm.

*Animation, slide S6-4 · Sea*
- On "underwater" (2.00 s) a blue underwater vehicle sets mid-frame in the water; on "special." (3.20 s) three slots fade in along the bottom, *communication · sensing · persistence*.
- s1 (4.32 s): on "ice," (6.00 s) an ice sheet slides across the top of the water, and the tether (recurring 3) is gone; on "barely" (7.36 s) a ping from a console on the ice fades out in the water before it reaches the vehicle. On "wrong," (9.84 s) a red fault light shows on the vehicle; on "itself." (11.52 s) its own decision light answers it, teal.
- **The device: a sonar display that can't tell the contact from the noise.** s2 (12.88 s): a sonar display opens beside the vehicle, a grey field of speckle with one faint return in it (*illustration*). **`thermalVision`** from "signal-to-noise" (14.32 s): the display turns false colour for about three seconds, and the noise blooms as warm as the contact, which is only one warm patch among many. On "friendly," (19.52 s) a *friendly?* label hangs over the contact, unanswered; the display has eased back to grey by "rest" (20.40 s).
- s3 (21.6 s): the vehicle settles on the seabed between two rock landmarks; a counter beside it steps on "months" (25.36 s) and "years," (26.16 s); on "growth," (27.52 s) its outline crusts over, uneven; on "storms," (29.28 s) it is shoved a body-length sideways; on "landmarks" (30.00 s) the two rocks are gone.
- s4 (31.36 s): two tags set side by side: on "day" (33.20 s) *verified: day one*; on "storm." (35.92 s) *has to work: after the storm*, amber.

**S6.5: Air**
- In the air, the safe state isn't off; it's down.
- A safe landing needs decisions about when, where and how, even with no air traffic control and a major failure on board.
- A crop sprayer over empty fields faces very different rules from a jet full of passengers. The hardest cases are the rare emergencies always left to a pilot's judgment; deciding whether a machine will make the right call there is extraordinarily difficult.

*Voiceover (recorded, F20, 28.80 s; cues s1 4.16 · s2 12.88 · s3 18.72):*
> In the air, the safe state isn't off. It's down. {s1} And a safe landing needs decisions about when, where, and how, even with no air traffic control, and a major failure on board. {s2} A crop sprayer over empty fields faces very different rules from a jet full of passengers. {s3} The hardest cases are the rare emergencies we've always left to a pilot's judgment. Deciding whether a machine will make the right call there is extraordinarily difficult.

*Animation, slide S6-5 · Air*
- On "safe" (1.12 s) a state line writes, *safe state:*; on "off." (2.16 s) *off* writes after it and is struck through; on "down." (3.36 s) *down* writes, and a blue drone at the top of the frame starts gliding toward a pad.
- s1 (4.16 s): three questions set along its descent: on "when," (6.32 s) *when?*, on "where," (7.12 s) *where?*, on "how," (7.68 s) *how?*; on "traffic" (9.36 s) a slate tag, *no air traffic control*, and on "failure" (11.28 s) a red one, *major failure on board*.
- s2 (12.88 s): the frame splits: on "crop" (13.04 s) a small sprayer over an empty amber field; on "jet" (16.80 s) a jet with rows of passenger windows; on "passengers." (17.36 s) a violet *rules* bar under each, the jet's far thicker.
- **The device: the long tail.** s3 (18.72 s): a frequency curve draws across the lower half, emergencies from common to rare (*sketch*, no data); on "rare" (20.00 s) its thin far tail lights amber; on "pilot's" (22.28 s) a slate tag sits on the tail, *left to a pilot's judgment*; on "machine" (24.64 s) a blue drone icon moves onto the tail in the tag's place, and on "extraordinarily" (27.12 s) a *?* sets over it.

---

## S7. People in the loop (~1.4 min) *[§1.3.5, PDF pp. 38–39]*

**S7.1: Keep them apart**
- Factories solve the problem by separation: robots work in areas people may not enter while they're running.
- Where separation isn't possible, robots are built to be harmless: a robot vacuum is too slow to injure anyone, and it's all rounded edges.

*Voiceover (recorded, F21, 18.24 s; cues s1 1.52 · s2 8.96):*
> Then there are people. {s1} Factories solve the problem by separation: robots work in areas humans may not enter while they're running. {s2} Where separation isn't possible, robots are built to be harmless. A robot vacuum is too slow to injure anyone, and it's all rounded edges.

*Animation, slide S7-1 · Keep them apart*
- On "people." (0.88 s) a heading, *people*.
- s1 (1.52 s): on "Factories" (1.52 s) a blue robot arm in a fenced cell; on "separation:" (3.76 s) a gate in the fence lights; on "enter" (7.20 s) the gate swings open and the arm halts at once, *no entry while it runs*.
- **The device: corners that round off.** s2 (8.96 s): on "possible," (10.40 s) the fence lifts away; on "harmless." (12.08 s) a square blue robot body sits among slate figures; on "slow" (14.64 s) a small speed gauge beside it drops to a crawl; on "rounded" (17.04 s) its four corners round off until it is a disc, a robot vacuum.

**S7.2: Harm isn't only injury**
- Safety isn't only about not getting hurt: a robot scouting ahead of a convoy on rough roads sent video to an operator in the convoy, and the bouncing feed, seen from a bouncing vehicle, left the operators extremely nauseous.
- Interfaces can undermine trust by showing the wrong information, the right information the wrong way, or the right information at the wrong time.
- Sometimes control is handed over for good: on the DART mission's final approach, the spacecraft took control, and the only way it ended was impact.

*Voiceover (recorded, F22, 36.00 s; cues s1 3.36 · s2 16.00 · s3 26.16):*
> But safety isn't only about not getting hurt. {s1} One robot scouted ahead of a convoy on rough roads, while an operator in the convoy watched its video. The bouncing feed, seen from a bouncing vehicle, left the operators extremely nauseous. {s2} Interfaces matter: they can undermine trust by showing the wrong information, the right information the wrong way, or the right information at the wrong time. {s3} And sometimes control is handed over for good. On the DART mission's final approach, the spacecraft took control, and the only way it ended was impact.

*Animation, slide S7-2 · Harm isn't only injury*
- On "hurt." (2.32 s) a heading, *harm isn't only injury*.
- **The device: a feed that swims.** s1 (3.36 s): on "convoy" (4.96 s) a line of blue trucks on a rough road, a small scout robot ahead of them; on "video." (9.00 s) a monitor opens in the frame's lower half, showing the scout's camera view of the road. **`fisheye`** from "bouncing" (9.96 s): the monitor image swims through a wide lens, its centre drifting slowly and the horizon bowing, for about three seconds; it settles by "operators" (13.72 s), and on "nauseous." (14.88 s) a red tag under the monitor, *sick operators*.
- s2 (16 s): a readout card, *depth 120 m* (*for example*), shown three ways, each getting a red mark: on "wrong" (19.68 s) it reads *depth 210 m*; on "way," (22.40 s) the right number in tiny grey type lost on a crowded panel; on "time." (25.12 s) the right number arriving with a clock already past its moment.
- s3 (26.16 s): the tether (recurring 3) runs from a ground console to a spacecraft; on "handed" (27.84 s) a gold control token slides down it to the spacecraft, and on "good." (28.72 s) the tether is cut at the console end; on "DART" (29.84 s) a label, *DART: final approach*; on "impact." (35.28 s) the spacecraft's track meets an asteroid.

**S7.3: Bystanders and stages**
- A robot hitchhiking around the world was carried along by kind strangers, then destroyed by malicious ones.
- On stage: how do you specify projecting the right emotion, and who keeps the crew, the cast and the audience safe if the robot misjudges the edge of the stage?
- A delivery robot has to obey traffic laws, steer around drunk patrons, act predictably, protect itself from theft, and harm no one.

*Voiceover (recorded, F23, 30.08 s; cues s1 2.88 · s2 10.56 · s3 21.04):*
> Bystanders interact with robots too. {s1} A robot hitchhiking around the world was carried along by kind strangers, then destroyed by malicious ones. {s2} On stage, how do you specify projecting the right emotion? And who keeps the crew, the cast and the audience safe if the robot misjudges the edge of the stage? {s3} A delivery robot has to obey traffic laws, steer around drunk patrons, act predictably, protect itself from theft, and harm no one.

*Animation, slide S7-3 · Bystanders and stages*
- On "Bystanders" (0.00 s) a heading, *bystanders*.
- s1 (2.88 s): on "hitchhiking" (3.44 s) a small blue robot sets at the start of a long route across the frame; on "carried" (5.20 s) the route advances in green, leg by leg, the robot handed from one slate figure to the next; on "destroyed" (7.92 s) it ends in a red break, the robot in pieces.
- s2 (10.56 s): a stage with its edge drawn as a line, a blue robot actor on it; on "specify" (12.16 s) a gold spec card, *emotion = ?*, its value left empty; on "crew," (15.60 s) "cast" (16.24 s) and "audience" (16.96 s) three slate groups set round the stage; on "edge" (19.52 s) the robot steps toward the edge, which lights red.
- **The device: a route that writes the rules as it passes them.** s3 (21.04 s): a delivery robot sets on a street; its obligations appear along its path as it reaches them: on "traffic" (23.20 s) a crossing signal; on "drunk" (24.72 s) two weaving figures it curves around; on "predictably," (26.48 s) a straight dotted intent line ahead of it; on "theft," (28.24 s) a lock on its lid; on "harm" (29.12 s) a green line at the end, *harm no one*.

---

## S8. The chess robot (~1.3 min) *[§1.3.5, PDF pp. 39–40]*

**S8.1: The chess robot**
- In 2022 a chess-playing robot arm grabbed its seven-year-old opponent's finger and broke it.
- The robot did what it was built to do. So which assumption behind it was wrong? (Pause beat.)
- It was designed and tested with factory assumptions.

*Voiceover (recorded, F24, 21.39 s; cues s1 7.20 · s2 12.96 · s3 17.71; gap 13.71–17.71 s):*
> In 2022, a chess-playing robot arm grabbed its seven-year-old opponent's finger, and broke it. {s1} The robot did what it was built to do. So which assumption behind it was wrong? {s2} Your turn. `<gap 4>` {s3} It was designed and tested with factory assumptions.

*Animation, slide S8-1 · The chess robot*
- On "chess-playing" (1.84 s) a chessboard seen from above, a blue arm at its far side; on "seven-year-old" (3.92 s) a small slate hand reaches across to a piece; on "finger," (5.24 s) the gripper closes on that square; on "broke" (6.00 s) a red tag, *finger broken · 2022*.
- **The device: a plan that matches what happened.** s1 (7.2 s): on "built" (8.48 s) a thin blue outline traces the gripper's planned move, and it lies exactly over what it did, *it did what it was built to do*; on "assumption" (10.52 s) the question writes, *Which assumption behind it was wrong?*
- s2 (12.96 s): on "turn." (13.20 s) everything holds; the countdown ring runs from 13.71 s to 17.71 s in the top-right corner, and nothing else moves.
- s3 (17.711 s): on "factory" (19.71 s) a gold tag pins to the arm's base, *factory assumptions*.

**S8.2: Factory assumptions, living-room task**
- In a factory, people get out of the way while the robot works, and the robot must be precise. In the home, people keep interacting with it, and few assumptions hold.
- The chess robot was designed and tested like a factory machine, relying on separation; but its task required a child to keep reaching into its workspace, turn after turn.
- It was also imprecise: a precise robot would use only the force needed to lift a chess piece, too little to break a finger even if it grabbed one by mistake.

*Voiceover (recorded, F25, 33.44 s; cues s1 11.68 · s2 17.36 · s3 23.12):*
> In a factory, people get out of the way while the robot works, and the robot must be precise. In the home, people keep interacting with it, and few assumptions hold. {s1} The chess robot was designed and tested like a factory machine, relying on separation. {s2} But its task required a child to keep reaching into its workspace, turn after turn. {s3} It was also imprecise. A precise robot would use only the force needed to lift a chess piece: too little to break a finger, even if it grabbed one by mistake.

*Animation, slide S8-2 · Factory assumptions, living-room task*
- On "factory," (0.32 s) a left column, *factory*: on "way" (2.08 s) a slate figure steps back from a fenced robot, and on "precise." (5.36 s) *must be precise*. On "home," (6.88 s) a right column, *home*: on "interacting" (8.24 s) a slate figure stays beside the robot, and on "few" (9.52 s) the column's list of assumptions empties to a single line.
- s1 (11.68 s): the chess arm sets between the columns; on "factory" (14.36 s) the gold *factory assumptions* tag from S8-1 (callback) carries it into the left column, and on "separation." (16.00 s) a fence draws round it there.
- s2 (17.36 s): on "task" (17.88 s) a task card, *chess with a child*, drifts to the right column; on "reaching" (19.52 s) a small slate hand reaches through the fence line, and on "turn" (21.40 s) a counter by the fence starts ticking, *turn 1, 2, 3*: the fence never holds.
- **The device: a force gauge with two marks.** s3 (23.12 s): on "imprecise." (23.92 s) a horizontal force gauge sets across the bottom, a red needle swinging wide; on "force" (27.52 s) a teal mark near zero, *lift a chess piece*; on "break" (30.48 s) a red mark far up the scale, *break a finger*; on "mistake." (32.64 s) a precise robot's needle comes to rest on the teal mark, far below the red.

**S8.3: What each domain prizes**
- Each domain weighs functionality and safety differently.
- Entertainment: safety is paramount. Delivery, especially by air: both are essential.
- Military: function is critical, and how much safety matters depends on the situation. Farms and factories: precision is essential, and safety is managed mostly by controlling the environment.

*Voiceover (recorded, F26, 24.48 s; cues s1 2.96 · s2 6.00 · s3 11.44 · s4 17.44):*
> So each domain weighs things differently. {s1} In entertainment, safety is paramount. {s2} In delivery, especially by air, function and safety are both essential. {s3} In the military, function is critical, and how much safety matters depends on the situation. {s4} On farms and in factories, precision is essential, and safety is managed mostly by controlling the environment.

*Animation, slide S8-3 · What each domain prizes*
- **The device: four balance beams.** On "differently." (1.84 s) four beams set one under another, each with a blue *function* pan on the left and a teal *safety* pan on the right, labelled at their posts.
- s1 (2.96 s): on "safety" (4.08 s) the *entertainment* beam tips hard toward safety.
- s2 (6 s): on "delivery," (6.36 s) the *delivery* beam lights, and on "both" (10.12 s) it settles level with both pans full, *both essential*.
- s3 (11.44 s): on "function" (12.48 s) the *military* beam tips toward function; on "depends" (15.52 s) a weight slides on and off its safety pan, *depends on the situation*.
- s4 (17.44 s): on "precision" (19.28 s) the *farms and factories* beam's function pan reads *precision*; on "controlling" (23.00 s) the weight on its safety pan lifts off and becomes a fence round a field beside it, *managed by the environment*.

---

## S9. What verification buys: trust (~1.7 min) *[§1.3.6, PDF pp. 40–42]*

**S9.1: Trust grows from watching**
- Underneath all of this is trust, and trust grows naturally: as users watch a system work under different circumstances, they learn its strengths and its limits.
- They come to trust it for the jobs it has shown it can do, and to distrust it for the jobs it can't.
- The system doesn't need to be perfect; the user needs to understand its imperfections. That's justified trust, and justified distrust.

*Voiceover (recorded, F27, 29.60 s; cues s1 4.16 · s2 12.88 · s3 19.12):*
> Underneath all of this is one thing: trust. {s1} Trust grows naturally. As users watch a system work, under different circumstances, they learn its strengths and its limits. {s2} They come to trust it for the jobs it has shown it can do, and to distrust it for the jobs it can't. {s3} The system doesn't need to be perfect. What matters is that the user understands its imperfections. That's justified trust, and justified distrust.

*Animation, slide S9-1 · Trust grows from watching*
- On "trust." (2.96 s) the word *trust* sets large, then shrinks to a heading.
- **The device: a long exposure.** s1 (4.16 s): a photo frame of the seabed opens, almost black, divided into a 4 × 3 grid of circumstances where a blue vehicle works (*calm, current, murk, night, cold, …*; *for example*). **`exposure`** from "watch" (6.92 s): as a teal watching dot lands in each tile in turn, the frame's exposure climbs from about −4 stops to normal, until on "limits." (11.92 s) the whole grid is visible: most tiles show the vehicle working, three show it failing.
- s2 (12.88 s): on "trust" (13.44 s) a green bracket gathers the working tiles, *trust*; on "distrust" (16.67 s) a red bracket gathers the three failing ones, *distrust*.
- s3 (19.12 s): on "perfect." (20.84 s) a slate line sets, *it doesn't need to be perfect*, and the red tiles stay red; on "imperfections." (24.32 s) each red tile takes a small tag, *known*.
- On "justified" (26.24 s) the green bracket's label becomes *justified trust*; on "distrust." (28.68 s) the red one's, *justified distrust*.

**S9.2: The shortcut**
- Learning by watching takes time, and every user would have to do it: slow, and repeated for every single user.
- Verification is the shortcut: it gathers one sufficient set of observations, once.
- The system inherits its trustworthiness from that evidence, so every user knows how, when, and when not to rely on it.

*Voiceover (recorded, F28, 21.28 s; cues s1 3.92 · s2 7.76 · s3 13.68):*
> But that takes time, and every user would have to do it. {s1} It's slow, and it's repeated for every single user. {s2} Verification is the shortcut. It gathers one sufficient set of observations, once. {s3} The system inherits its trustworthiness from that evidence, so every user knows how, when, and when not to rely on it.

*Animation, slide S9-2 · The shortcut*
- On "every" (1.84 s) eight slate user tags set in a ring round an empty centre, each with a small blank log page; on "do" (3.12 s) every page starts filling, slowly, by hand.
- s1 (3.92 s): on "slow," (4.32 s) a small clock by each page creeps round; on "repeated" (5.15 s) all eight pages show the same first entries, written eight times over.
- s2 (7.76 s): the eight pages fade; on "shortcut." (8.96 s) the dive log (recurring 4) sets in the centre; on "sufficient" (10.80 s) its entries write in once, quickly, and on "once." (12.80 s) it closes.
- **The device: one log, lighting every user.** s3 (13.68 s): on "inherits" (14.32 s) the blue system icon beside the log takes a teal badge, *trustworthy*. **`starburst`** from "every" (17.20 s): rays fan out from the log to all eight users for about two seconds, a soft teal burst behind them, and each user's blank page fills with the log's contents; on "when" (18.96 s) each copy shows *when to rely* in green and, on "not" (19.84 s), *when not to* in red.

**S9.3: The Trust Map**
- Good verification does more than say yes or no: it maps out the space the system works in.
- Here it can and should be trusted; here it's fundamentally untrustworthy; and here it depends on something outside the system, like how willing the user is to trust it.
- Airlines and space agencies earned their trust exactly this way: every design flaw, every incident, every lesson learned, folded back into the next design.

*Voiceover (recorded, F29, 29.68 s; cues s1 6.64 · s2 9.68 · s3 12.80 · s4 19.12):*
> Good verification does more than say yes or no. It maps out the space the system works in. {s1} Here, it can and should be trusted. {s2} Here, it's fundamentally untrustworthy. {s3} And here, it depends on something outside the system, like how willing the user is to trust it. {s4} Airlines and space agencies earned their trust exactly this way: every design flaw, every incident, every lesson learned, folded back into the next design.

*Animation, slide S9-3 · The Trust Map*
- On "yes" (2.32 s) a small two-light box sets, *yes / no*; on "maps" (3.92 s) it slides aside and a dark rectangle opens, *the space it works in*, with axes *conditions* and *task*.
- **The device: a survey sweep that paints the space.** A survey vehicle runs along the rectangle's top edge, sweeping a sonar fan across it swath by swath (*illustration*). s1 (6.64 s): on "trusted." (8.72 s) the first swaths paint a region green, *trust it*.
- s2 (9.68 s): on "untrustworthy." (11.44 s) the next swaths paint a region red, *don't*.
- s3 (12.8 s): on "depends" (13.96 s) a swath paints a region amber; on "user" (17.36 s) a slate user tag clips to its edge with a small dial, *how willing to trust it?*
- s4 (19.12 s): the painted space shrinks to the upper left; on "flaw," (24.24 s) and "incident," (25.12 s) red marks drop into the dive log (recurring 4); on "lesson" (26.32 s) each becomes a teal entry; on "folded" (27.52 s) a loop arrow carries the log into a fresh design outline, *the next design*.

**S9.4: How much trust?**
- The level of trust needed varies enormously: a wrench; a word processor; a robot let loose in the world to deliver a pizza in thirty minutes or less.
- Verification is about proof, not trust itself; but what counts as enough proof is set by how much trust is needed, or allowed.

*Voiceover (recorded, F30, 20.24 s; cues s1 3.68 · s2 4.72 · s3 6.24 · s4 11.04):*
> And the level of trust needed varies enormously. {s1} A wrench. {s2} A word processor. {s3} A robot let loose in the world to deliver a pizza in thirty minutes or less. {s4} Verification is about proof, not trust itself. But what counts as enough proof is set by how much trust is needed, or allowed.

*Animation, slide S9-4 · How much trust?*
- **The device: hulls built for their depth.** On "varies" (1.60 s) a depth scale drops down the left edge, shallow at the top, deep at the bottom (*illustration*).
- s1 (3.68 s): on "wrench." (3.76 s) a wrench sets near the surface, inside a thin hull ring.
- s2 (4.72 s): on "processor." (5.20 s) a word-processor window sets lower, inside a thicker ring.
- s3 (6.24 s): on "loose" (7.12 s) a delivery robot with a pizza box sets deep down the scale, and on "thirty" (9.28 s) a tag, *30 minutes or less*, while its ring thickens most of all.
- s4 (11.04 s): on "proof," (12.48 s) the rings take the label *proof*; on "trust" (13.52 s) the depth scale takes the label *trust needed*; on "enough" (15.92 s) a thin line joins each ring's wall to its depth; on "allowed." (19.72 s) a violet mark sets on the scale, *trust allowed*.

---

## S10. The goal, and no single recipe (~1.1 min) *[§1.4, PDF pp. 42–43]*

**S10.1: Three ways to state the goal**
- One: express the boundaries on how predictable the system's behavior is, even when the environment decides its exact actions.
- Two: verify that it has implicit understanding: that it can work out the unstated sub-goals a bigger task requires.
- Three: verify at run time that it won't take an action outside the bounds of safe operation.

*Voiceover (recorded, F31, 27.44 s; cues s1 3.92 · s2 12.48 · s3 21.44):*
> So what's the goal? There are three ways to put it. {s1} One: express the boundaries on how predictable the system's behavior is, even when the environment decides its exact actions. {s2} Two: verify that the system has implicit understanding, that it can work out the unstated sub-goals a bigger task requires. {s3} Three: verify at run time that it won't take an action outside the bounds of safe operation.

*Animation, slide S10-1 · Three ways to state the goal*
- On "three" (2.28 s) three numbered slots open across the frame.
- **The device: a corridor the track never leaves.** s1 (3.92 s): on "boundaries" (5.36 s) slot 1: two teal boundary lines draw, with a blue vehicle between them; on "environment" (9.36 s) amber currents push its track this way and that, and by "actions." (11.20 s) it has wandered widely without crossing either line.
- s2 (12.48 s): slot 2: on "implicit" (15.16 s) a gold task card, *inspect the pipeline* (*for example*); on "unstated" (17.84 s) dashed sub-goal cards appear under it that nobody wrote (*keep enough charge to return*, *don't snag the line*; *for example*); on "requires." (20.32 s) the vehicle fills each one in, solid.
- s3 (21.44 s): slot 3: on "run" (23.12 s) a teal monitor gate stands at a gold line, *safe operation*; on "outside" (25.04 s) the vehicle's next move points past the line, and the gate drops, holding it at the line by "operation." (26.80 s).

**S10.2: A toolbox, not a pipeline**
- There's no single process: verification can't take years; developers won't adopt design rules that exist only to make verification easier; they'll verify as much as necessary, and no further.
- Teams have different tools: one a digital twin and little hardware time, another racks of hardware testbeds and little simulation. Some use formal analysis to bound which scenarios must be tested; others to show that specific failures can't happen.
- So there's no one recipe, only a toolbox, put together as each job needs.

*Voiceover (recorded, F32, 37.04 s; cues s1 2.96 · s2 14.16 · s3 23.80 · s4 31.68):*
> And there's no single process for reaching it. {s1} Verification can't take years. Developers won't adopt design rules that exist only to make verification easier. They'll verify as much as necessary, and no further. {s2} And teams have different tools. One has a digital twin and little hardware time; another has racks of hardware testbeds, and little simulation. {s3} Some use formal analysis to bound which scenarios must be tested; others use it to show that specific failures can't happen. {s4} So there's no one recipe, only a toolbox, put together as each job needs.

*Animation, slide S10-2 · A toolbox, not a pipeline*
- On "single" (0.72 s) a single chain of process boxes sets across the top; on "reaching" (1.92 s) its links unclip and the boxes drift apart.
- s1 (2.96 s): three constraint tags set as each is said: on "years." (4.40 s) *not years*; on "rules" (6.96 s) a gold rule card, *a design rule just for verification*, slides in and is pushed back out; on "necessary," (11.76 s) a line runs out to a mark, *as much as necessary*, and stops there on "further." (13.12 s), *no further*.
- **The device: two dive kits, packed differently.** s2 (14.16 s): two open kit cases, *team A* and *team B*; on "twin" (17.36 s) team A's case takes a large *digital twin*, and on "little" (18.00 s) a small *hardware time*; on "racks" (20.32 s) team B's takes many *hardware testbed* blocks, and on "simulation." (22.48 s) a small *simulation*.
- s3 (23.8 s): a *formal analysis* tool appears in both cases: on "bound" (25.52 s), in A, it narrows a fan of scenarios to the few that *must be tested*; on "failures" (29.92 s), in B, it strikes through one failure mode, *can't happen*.
- s4 (31.68 s): on "recipe," (32.84 s) the cases close; on "toolbox," (34.24 s) their tools gather into one open toolbox between them, and on "needs." (36.40 s) a third, empty case packs itself from it.

---

## S11. Who asks what (~1.3 min) *[§1.5, PDF pp. 43–46; chapter mappings left out]*

**S11.1: Who asks what**
- Different people come to verification with different goals.
- Consumers and end users: does it do the job safely and securely; industrial buyers, commercial reliability; public bodies, the public interest. Regulators and certifiers need to understand the technology well enough to regulate it, serving commercial and public customers.
- Developers need to understand it, how it will be used, and what it takes to produce and certify it. Researchers want to understand it, its use, and its impact on the public.

*Voiceover (recorded, F33, 35.44 s; cues s1 3.84 · s2 15.68 · s3 24.32 · s4 30.48):*
> Different people come to verification with different goals. {s1} Consumers and end users care whether it does the job, safely and securely; industrial buyers care about commercial reliability, and public bodies about the public interest. {s2} Regulators and certifiers need to understand the technology well enough to regulate it, while serving both commercial and public customers. {s3} Developers need to understand it, how it will be used, and what it takes to produce and certify it. {s4} And researchers want to understand it, its use, and its impact on the public.

*Animation, slide S11-1 · Who asks what*
- **The device: a grid that fills column by column.** On "people" (0.48 s) four slate column heads set: *consumers and end users*, *regulators and certifiers*, *developers*, *researchers*; on "goals." (2.72 s) four row heads: *understanding*, *use*, *commercialization*, *public interest*.
- s1 (3.84 s): the consumers' column fills: on "job," (6.64 s) *use*; on "commercial" (10.80 s) *commercialization*; on "interest." (14.68 s) *public interest*.
- s2 (15.68 s): the regulators' column: on "understand" (17.68 s) *understanding*; on "commercial" (21.88 s) *commercialization*; on "public" (22.72 s) *public interest*.
- s3 (24.32 s): the developers' column: on "understand" (25.28 s) *understanding*; on "used," (26.96 s) *use*; on "produce" (28.72 s) *commercialization*.
- s4 (30.48 s): the researchers' column: on "understand" (31.84 s) *understanding*; on "use," (33.04 s) *use*; on "public." (34.80 s) *public interest*.

**S11.2: The questions**
- Every goal comes back to two questions: why do people verify, and what needs to be verified?
- A company asks: certifiable, reliable, the right price, known capabilities and limitations? A user asks: useful, safe, secure, effective, trusted? The public asks: legally, ethically and morally acceptable?
- For autonomous systems, security often matters, but safety and functionality are critical: capabilities must be known for the system to be useful, and limitations known so that liability is understood.

*Voiceover (recorded, F34, 40.56 s; cues s1 7.92 · s2 15.60 · s3 22.08 · s4 27.44):*
> Every one of those goals comes back to two questions: why do people verify, and what needs to be verified? {s1} A company asks: is it certifiable, reliable, at the right price, with known capabilities and limitations? {s2} A user asks: is it useful, safe, secure, effective? Can it be trusted? {s3} The public asks: is it legally, ethically, and morally acceptable? {s4} For autonomous systems, security often matters, but safety and functionality are critical. Their capabilities must be known for them to be useful, and their limitations known, so that liability is understood.

*Animation, slide S11-2 · The questions*
- On "why" (3.76 s) a root card sets left of centre, *why verify?*; on "what" (5.68 s) a second beside it, *what to verify?*
- **The device: a question tree that re-weights itself.** s1 (7.92 s): on "company" (8.08 s) a branch grows to a *company* tag, and its questions leaf out as they are said, from "certifiable," (9.60 s) to "limitations?" (14.52 s).
- s2 (15.6 s): on "user" (15.76 s) a *user* branch, its leaves from "useful," (17.36 s) to "trusted?" (20.96 s). s3 (22.08 s): on "public" (22.40 s) a violet *public* branch, its leaves from "legally," (23.84 s) to "acceptable?" (26.08 s).
- s4 (27.44 s): the leaves re-size: on "security" (29.44 s) *secure* stays medium; on "safety" (31.04 s) *safe* grows large, and on "functionality" (32.00 s) *useful* too, both tagged *critical*.
- On "capabilities" (34.64 s) a line joins *capabilities* to *useful*; on "liability" (38.96 s) a line joins *limitations* to a violet tag, *liability understood*.

---

## S12. Outro (~0.6 min)

**S12.1: Recap**
- Autonomous systems are underspecified by design: they exist for the cases nobody wrote down.
- Every domain fails in its own way, and people change everything.
- Verification is the shortcut to trust: a map of where to rely on the system, and where not to. Twenty-seven open challenges remain, in models, abstraction, testing and tools: that's where the work is.

*Voiceover (recorded, F35, 27.68 s; cues s1 1.76 · s2 8.56 · s3 13.52 · s4 20.08):*
> So, in short. {s1} Autonomous systems are underspecified by design: they exist for the cases nobody wrote down. {s2} Every domain fails in its own way, and people change everything. {s3} Verification is the shortcut to trust: a map of where to rely on the system, and where not to. {s4} And there are twenty-seven open challenges, in models, abstraction, testing and tools. That's where the work is.

*Animation, slide S12-1 · Recap*
- On "short." (0.88 s) three empty card frames set across the upper half.
- s1 (1.76 s): on "underspecified" (3.24 s) card 1 fills with the lamp pool (callback S3-2, recurring 2), small; on "nobody" (6.88 s) amber shapes show briefly in the dark around it.
- s2 (8.56 s): on "domain" (9.04 s) card 2 fills with the four switched-off machines and their marks (callback S6-1); on "people" (11.28 s) a slate figure joins them.
- s3 (13.52 s): on "shortcut" (14.80 s) card 3 fills with the swept space (callback S9-3) and the dive log beside it; on "rely" (17.44 s) its green region lights, and on "not" (19.04 s) its red.
- s4 (20.08 s): **callback S0-2**: on "twenty-seven" (20.64 s) the sounding line drops through the lower half with its 27 tags; they fall into the four bins as named, from "models," (22.80 s) to "tools." (25.28 s); on "work" (26.88 s) the bins light teal.

**S12.2: Title card**
- Autonomous systems are built for the unknown; verifying them means learning exactly when to trust them.
- The title, *Built for the Unknown*.

*Voiceover (recorded, F36, 6.80 s; cues s1 3.20):*
> Autonomous systems are built for the unknown. {s1} Verifying them means learning exactly when to trust them.

*Animation, slide S12-2 · Title card*
- On "built" (1.36 s) the submersible (callback S3-2) descends through the frame, its lamp pool sliding down the dark below it.
- On "unknown." (1.92 s) the title sets in the upper third, *Built for the Unknown*.
- s1 (3.2 s): on "exactly" (4.88 s) a thin green line traces the edge of the lamp pool, *trust: inside*; nothing moves after "them." (6.36 s).

---

## Appendix A: Facts and corrections

From the old outline's running examples and accuracy notes (checked against the source, PDF pp. 26–46). Those that bear on what is shown:
1. **The 2014 working group** (PDF p. 26): its members as the voice lists them, the hope that mathematicians would find a mathematical space to tame the complexity or prove none could exist, and the outcome: twenty-seven open research challenges. **The four categories** (models, abstraction, testing, tools) are named in the source's challenges taxonomy, not in its introduction; they are correct, shown on one row of bins (S0-2, S12-1), and no per-bin counts are drawn because the old outline gives none.
2. **Brian Christian** (PDF p. 26): his description is paraphrased by the voice, not quoted in full. The screen gives the phrase *the sorcerer's apprentice problem* and his name as *writer*, as the voice does; his book is not named.
3. **The three assumptions** (PDF p. 27) and the reasons they fail, as the voice states them (S3-1).
4. **Autonomous system, robot, immobot, system, user, operator, behavior** (PDF pp. 27–28): definitions as in the terminology list; "immobot" is the source's term, said once with its meaning.
5. **The cup and the tool changer** (PDF p. 28): the cup is environment; the compatible tool is part of the system whether or not it is attached.
6. **Industry** (PDF p. 29): 3.9 million robot vacuums shipped in the first nine months of 2021 (the source names the brand, Roomba; it is not named or drawn); milking robots (the source names DeLaval) and industrial arms (KUKA) are drawn without brands.
7. **The off-switch answers (S6-1)** are the old outline's framing of the source's domain comparisons: terrestrial robots default to a safe stopped state; aerial systems must execute landing maneuvers; underwater systems need only rise to the surface to provide a safe environment; a malfunctioning space system can follow an unpredictable trajectory. The underwater ✓ is qualified on screen, *help may be weeks away*, as the voice says.
8. **Space** (PDF pp. 34–35): navigation and phone service, re-entry, fault management in communication windows, small satellites and astronomers (the source names Starlink and the "Humanity Star"; neither is named or drawn).
9. **Sea** (PDF pp. 35–37): communication under ice, low signal-to-noise sensing for whether a contact is friendly, months or years on the seabed (the old outline has "days to weeks, up to years"; the voice's "months or years" lies within that, and the screen follows the voice); biofouling, storms, landmarks changed.
10. **The convoy scout, the interface triplet, DART, the hitchhiking robot, the robot actor, the delivery robot** (PDF pp. 32, 38): as the source describes them. No people's names, no logos.
11. **The chess robot** (PDF pp. 39–40): 2022, a seven-year-old's finger broken; factory assumptions (people get out of the way) where the task needed home-care ones; a precise robot would have used the minimum force needed to lift a piece. The force gauge in S8-2 has no numbers.
12. **The domain priorities** (PDF p. 40): entertainment, delivery (especially by air), military, farms and factories, as the voice gives them.
13. **Trust** (PDF pp. 40–42): justified trust and distrust; verification as the shortcut; the three kinds of region; airlines and space agencies; the wrench, the word processor and the pizza robot; "verification is about proof, not trust itself".
14. **Stakeholders × goals (S11-1)** follow the source's prose, which matches its stakeholder diagram: consumers (use, commercialization, public interest), regulators (understanding, commercialization, public interest), developers (understanding, use, commercialization), researchers (understanding, use, public interest).
15. **The questions (S11-2)** are a subset of the source's interest-area questions, grouped by asker as the voice groups them; each appears once.
16. **Illustrations, not from the source,** each labelled where it could be mistaken for data: the tank (S0-1); the sounding line and dashed floors (S0-2); the icons passing the sieve (S2-1); the wreck-survey task (S2-3); the seabed, lamp pool and test points (S3-2); the ballast float (S4-1); the five waters (S4-2); the depth dial (S4-3); the lap counts (S5-1); the hazard marks (S5-2); the corridor and cascade (S5-3); the sonar display (S6-4); the frequency curve (S6-5, *sketch*, no data); the readout values (S7-2); the grid of circumstances (S9-1); the swept space (S9-3); the hull rings (S9-4); the pipeline task and its sub-goals (S10-1); the kit contents (S10-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records how the script wrote the terms that were spoken. Nothing here is to be re-recorded.

| Written on screen | Written in the script (as spoken) | Where |
|---|---|---|
| 2014, 2021, 2022 | "2014", "2021", "2022" (digits; read as years) | F02, F10, F24 |
| 27 | "twenty-seven" | F02, F35 |
| 3.9 million | "three point nine million" | F10 |
| 30 minutes or less | "thirty minutes or less" | F30 |
| OODA | "OODA" | F13 |
| COLREGs | "COLREGs" | F13 |
| NIST | "NIST" | F15 |
| DART | "DART" | F22 |
| signal-to-noise ratio | "signal-to-noise ratio" (never the letters) | F19 |
| immobots | "immobots" | F05 |
| Brian Christian | "Brian Christian" | F01 |
| seven-year-old | "seven-year-old" | F24 |
| (a toy brick) | "Lego brick" | F17 |

The voice never says *AUV*, *ASV* or *SNR*, and never names Roomba, DeLaval or KUKA, so the old outline's lexicon rows for them were not needed. The script has no audio tags.

## Appendix C: Build plan

A Remotion project in `products/built-for-the-unknown/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/who-owns-this/part1/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/palette.ts`, `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out the Rust-only `src/rustkit.tsx`, that project's `motifs.tsx`, `scenes/` and `script.mjs`. **Swap `C` to the series palette**: bg #0a0f1f, panel #151c36, panel2 #1b2444, line #33406b, text #f1f4ff, dim #9eabd0, blue #5b9dff, slate #b3bdd8, teal #3fd6c6, gold #ffcf5c, amber #ff9d4d, violet #b08cff, red #ff6b7a, green #5fe08a; the ring is amber.
2. **Write `src/motifs.tsx`** for this video: the V&V line (three stations, a `lit` station, optional pillars with a `cracked` state), the lamp pool (submersible, cone, oval, an edge-ring prop), the tether (console, vehicle, line, a token that travels along it, a `cut` state), the dive log (ruled page, entries, a `closed` state), and the machine icons (car, drone, underwater vehicle, satellite, arm, vacuum, walking robot, factory cell, chess arm), all flat outlines in the palette.
3. **Audio.** Copy `deck/audio/F01.mp3 … F36.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 36 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F36`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'13.52s'`, the word's start as written in this outline); a helper `at('precisely', 13.52)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F06 has one 4.0 s gap, 20.767–24.764 s; F16 one, 9.247–13.244 s; F24 one, 13.714–17.711 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, and each layer kept fully inside the viewport (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8; fade with an overlay, never with wrapper opacity):
   - `vignette` (S3-2, F09): on the seabed layer (not the spec card), colour mode with colour #0a0f1f; `amount` 0 → ~0.9 and `radius` ~0.65 → ~0.3 with a wide `feather`, centred on the lamp pool, 23.84–26.0 s; then plain dark;
   - `lightTrail` (S6-3, F18): on the falling-debris layer only, `direction` along the fall, a low `threshold` so the bright pieces trail and the dark sky doesn't, `decay` high, 16.00–17.6 s; then plain SVG lines that fade;
   - `thermalVision` (S6-4, F19): on the sonar display only, `amount` 0 → 1 → 0 over 14.32–~17.4 s, back to grey by 20.40 s; try a `palette` from the ground navy through blue, teal, gold and amber to near-white rather than the default rainbow;
   - `fisheye` (S7-2, F22): on the monitor image only, the lens `center` drifting slowly and `fieldOfView` easing up and down, 9.96 s to about 13.0 s; no shake;
   - `exposure` (S9-1, F27): on the photo frame only, `stops` from about −4 to 0, 6.92–11.92 s, stepped with each watching dot and eased between;
   - `starburst` (S9-2, F28): it replaces its whole rectangle with opaque rays, so render it on its own layer, behind the log and the users, at low opacity (~0.25) under a soft radial mask, `origin` at the log, two or three colours (teal and the ground), ~16 `rays`, a slow `rotation`, 17.20 s to about 19.2 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, no person drawn beyond the roles listed, no brand drawn, every illustration labelled); then render to `out/built-for-the-unknown.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 18:21.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Built for the Unknown*, the old deck's title, kept: the recorded voice says "built for the unknown" in F36. The old outline's alternatives (*Nobody Wrote It Down*, *The Shortcut to Trust*, *Twenty-Seven Open Problems*) are dropped.
- **Recorded lines that break a rule:** none. F03's "the one this story is about" refers to this video. F01 names one person, Brian Christian, which the old outline allowed; he is shown as a caption only. F17 says "Lego brick", a product name; it is said, not drawn (the screen shows a plain toy brick). F10 says "one brand of robot vacuum" without naming it. The voice names no source, chapter, figure or other video, and makes no forward reference outside the video.
- **The old outline's open decisions, settled:**
  - The title is *Built for the Unknown* (above).
  - **Government material (S5)** stays at three slides (F13–F15, ~1.8 min): it is recorded, and the voice is fixed.
  - **Stakeholder section (S11)** stays (F33–F34, ~1.3 min): it is recorded. Its source is the reader guide, but the slides show only stakeholders, goals and questions, never a chapter mapping.
- **On screen versus the old reveal.js deck:**
  - The old palette (`#16181d` ground, pastel lilac for specifications) is replaced by the series palette; specifications move from lilac to gold, and rules from outside get violet of their own.
  - **The Apprentice** no longer returns at the end: the recorded recap (F35) doesn't mention it, so S12-1 recalls the lamp pool, the off switch, the swept space and the sounding line instead.
  - **The Spec and the World** (a small card beside a huge amber cloud) becomes the lamp pool and the dark water, to stay clear of the cloud of candidate systems in the Chapter 5 video and to belong to this video's world.
  - **The Trust Map** is painted by a survey sweep instead of being drawn as a map with regions and a key, so nothing borrows from the map-room world of a sibling video; it keeps its three colours and its slate user factor.
  - **The System Boundary** becomes the hull line, used in S2-2 and called back once in S5-2.
  - **The Off Switch** keeps its four machines and four outcomes; it is the one slide where ✓/✗ marks are the main idea.
  - **The Stakeholder Grid** keeps its 4 × 4 layout and fills column by column, one column per cue.
  - The old deck's 2014 table with a "?" handed to the mathematicians becomes a sounding line that finds no bottom (S0-2); its "one demo vs many dots" becomes repeated pings in different waters (S4-2); its government building with five arrows becomes violet verb tags and a depth rating (S4-3); its icons on a scale (S9-4) become hull rings at their depths.
  - People are faceless slate role figures; the child in S8-1/S8-2 is only a hand.
- **Old outline terms not shown:** *AUV*, *ASV*, *SNR* (the voice never says them); the source's product and mission names beyond DART and NIST.
- **Build deviations (Remotion build, 2026-12-12).** All six heavy effects were built as planned (`vignette` F09, `lightTrail` F18, `thermalVision` F19, `fisheye` F22, `exposure` F27, `starburst` F28); none was swapped. Changes from the slides as written:
  - **Lamp pool:** the cone and pool use solid translucent fills, not SVG gradients: `url(#gradient)` fills vanish inside `HtmlInCanvas`, so the gradient cone disappeared under the vignette.
  - **F02:** a small *today* label sets on "today" (32.48 s) so the frame isn't empty between the bins sliding out and the road map.
  - **F06:** the hull line notches round the cup (and lobes out to the tool rack) instead of redrawing the whole edge.
  - **F09:** has a heading, *Underspecified by design*, drawn outside the vignette layer.
  - **F13:** the two wheels' lap counts are labelled *laps · illustration*.
  - **F14:** a line, *other agencies: robots sent in to inspect*, sets on "agencies" (24.48 s) to fill the two seconds before the dam.
  - **F17:** the five-card strip shrinks to 70 % (not about half) and its labels grow as it shrinks, so they stay readable.
  - **F22:** the scout sets on "robot" (3.76 s), ahead of the convoy; the convoy layer fades from 16.40 s, just before the first readout card.
  - **F23:** the three bystander figures set on "interact" (0.80 s); the route and the robot follow on "hitchhiking".
  - **F27:** the tiles that fail are one column (the fourth), so *justified trust / justified distrust* can bracket them.
  - **F31:** the amber currents are short strokes across the corridor; slot 2 has one *for example* tag for the task and its sub-goals.
  - **F32:** the process chain drifts apart and fades on "years." (4.40 s); the fan in team A narrows to two gold lines; the closed cases fade as the toolbox forms, and the third case holds *simulation* and *formal analysis*, *as this job needs*.
  - **F34:** the public branch has four leaves (*legally*, *ethically*, *morally*, *acceptable?*); *secure* gets a small *often matters*; the other leaves shrink slightly while *safe* and *useful* grow.
  - **F35:** each recap card has a caption (*underspecified by design*, *every domain fails its own way*, *a map of where to rely*), card 2's figure is labelled *people*, and a *27 open challenges* counter sits beside the sounding line.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Source (PDF pages) |
|---|---|---|---|
| F01 | S0.1 | S0.1 | opening, p. 26 |
| F02 | S0.2 | S0.2 | opening, pp. 26–27 |
| F03 | S1.1 | S1.1 | §1.1, p. 27 |
| F04 | S1.2 | S1.2 | §1.1, p. 27 |
| F05 | S2.1 | S2.1 | §1.1, pp. 27–28 |
| F06 | S2.2 | S2.2 | §1.1, p. 28 (pause 1) |
| F07 | S2.3 | S2.3 | §1.1, p. 28 |
| F08 | S3.1 | S3.1 | §1.1, p. 27 |
| F09 | S3.2 | S3.2 | §1.1, pp. 27–28 |
| F10 | S4.1 | S4.1 | §1.2.1, p. 29 |
| F11 | S4.2 | S4.2 | §1.2.2, p. 29 |
| F12 | S4.3 | S4.3 | §1.2.3, pp. 29–30 |
| F13 | S5.1 | S5.1 | §1.2.3.1, pp. 30–31 |
| F14 | S5.2 | S5.2 | §1.2.3.1, p. 31 |
| F15 | S5.3 | S5.3 | §1.2.3.1–1.2.3.2, pp. 32–33 |
| F16 | S6.1 | S6.1 | §1.3–1.3.4, pp. 33–38 (pause 2) |
| F17 | S6.2 | S6.2 | §1.3.1, p. 34 |
| F18 | S6.3 | S6.3 | §1.3.2, pp. 34–35 |
| F19 | S6.4 | S6.4 | §1.3.3, pp. 35–37 |
| F20 | S6.5 | S6.5 | §1.3.4, pp. 37–38 |
| F21 | S7.1 | S7.1 | §1.3.5, p. 38 |
| F22 | S7.2 | S7.2 | §1.3.5, p. 38 (convoy also p. 32) |
| F23 | S7.3 | S7.3 | §1.3.5, p. 38 |
| F24 | S8.1 | S8.1 | §1.3.5, p. 39 (pause 3) |
| F25 | S8.2 | S8.2 | §1.3.5, pp. 39–40 |
| F26 | S8.3 | S8.3 | §1.3.5, p. 40 |
| F27 | S9.1 | S9.1 | §1.3.6, pp. 40–41 |
| F28 | S9.2 | S9.2 | §1.3.6, p. 41 |
| F29 | S9.3 | S9.3 | §1.3.6, p. 41 |
| F30 | S9.4 | S9.4 | §1.3.6, p. 42 |
| F31 | S10.1 | S10.1 | §1.4, p. 42 |
| F32 | S10.2 | S10.2 | §1.4, p. 42 |
| F33 | S11.1 | S11.1 | §1.5, pp. 43–44 |
| F34 | S11.2 | S11.2 | §1.5, pp. 44–46 |
| F35 | S12.1 | S12.1 | — (recap) |
| F36 | S12.2 | S12.2 | — (title) |

Section starts in the PDF (located by heading): §1.1 p. 27, §1.2 p. 28, §1.2.1–1.2.3 p. 29, §1.2.3.1 p. 30, §1.2.3.2 p. 32, §1.3 p. 33, §1.3.1–1.3.2 p. 34, §1.3.3 p. 35, §1.3.4 p. 37, §1.3.5 p. 38, §1.3.6 p. 40, §1.4 p. 42, §1.5 p. 43. Not used, as in the old outline: the chapter mappings of §1.5.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the V&V line, the lamp pool, the tether, the dive log, the countdown ring) are not counted as devices unless a slide is built on them.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a tank overflowing past the instruction card's missing line | — |
| S0-2 | a sounding line that passes both hoped-for floors and finds no bottom; 27 tags into four bins | — |
| S1-1 | the V&V line built station by station, each a pair brought together | — |
| S1-2 | evidence bound into an assurance case (dive log); *right thing* ⇒ *thing right* word swap | — |
| S2-1 | a two-clause sieve that lets through only the hard systems | — |
| S2-2 | the hull line reaching out to a detached gripper and drawing back from the cup (pause ring) | — |
| S2-3 | a console badge flipping user ⇒ operator with a new task; the track linked to a rule card | — |
| S3-1 | three pillars under the V&V line's middle station, cracking one by one | — |
| S3-2 | the lamp pool and a spec card for the lit oval only; the dark closing in | `vignette` |
| S4-1 | a float held down by risk ballast, released by V&V | — |
| S4-2 | the same echo pinged in five different waters | — |
| S4-3 | a depth dial: the deployment needle never passes the verification needle | — |
| S5-1 | two OODA wheels racing; violet rule sheets laid over the loop | — |
| S5-2 | an uncertainty gauge passing its threshold; the decision token travelling up the tether | — |
| S5-3 | individually polite robots that together wall off a corridor | — |
| S6-1 | four switches flipped at once, four fates (pause ring) | — |
| S6-2 | one stop pin dropped into five places, green or red | — |
| S6-3 | lines to everyone cut; debris streaking down; contact windows | `lightTrail` |
| S6-4 | a sonar display where the contact can't be told from the noise | `thermalVision` |
| S6-5 | the long tail of rare emergencies, a pilot's tag replaced by a machine | — |
| S7-1 | a robot's corners rounding off into a vacuum | — |
| S7-2 | a monitor feed swimming through a wide lens; one readout shown three wrong ways; the tether cut | `fisheye` |
| S7-3 | a delivery route that writes its obligations as it reaches them | — |
| S8-1 | a planned path lying exactly over what happened (pause ring) | — |
| S8-2 | a force gauge with a lift mark and a break mark | — |
| S8-3 | four balance beams of function and safety | — |
| S9-1 | a long-exposure frame of circumstances brightening with watching | `exposure` |
| S9-2 | one dive log filling every user's blank page | `starburst` |
| S9-3 | a survey sweep painting the space green, red and amber | — |
| S9-4 | hull rings thickening with the depth of trust needed | — |
| S10-1 | a corridor the track never leaves; unstated sub-goals filled in; a gate at the safe line | — |
| S10-2 | two dive kits packed differently; a toolbox that packs a third | — |
| S11-1 | the stakeholder grid filling column by column | — |
| S11-2 | a question tree whose leaves re-size to *critical* | — |
| S12-1 | three callback cards and the sounding line's bins (callbacks S3-2, S6-1, S9-3, S0-2) | — |
| S12-2 | the submersible descending past its lamp pool; the title (callback S3-2) | — |
