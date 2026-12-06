/* Storyboard data for "Built for Real" (From Chip to Grip, video 6 of 6): one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids (OUTLINE.md part 8)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there)
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone.
   The projects are described as "student teams have built …": no names, no photos, never "our lab"; robots are drawn as flat icons.
   Corrections: the rocker-bogie is "six wheels, all driven, four steerable" (never 6 × 6 × 4 = 144); the muscle is the biceps brachii;
   the 16-grasp and 96 % figures are said as "reported", with the number of testers. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, g, frag, fragOut, stamp, card, check, cross, banner, pl, samp,
    rover, person, R_, C_, PA, chip, motor, arm2, gear, stepper, lamps, trace, code, hand, sonar, tplot, tmap } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'A rover for dangerous air', fam: 'em' },
    { id: 'S2', name: 'Reading a muscle', fam: 'se' },
    { id: 'S3', name: 'Smarter fingers', fam: 'em' },
    { id: 'S4', name: 'Copying the body', fam: 'ac' },
    { id: 'S5', name: 'The workbench', fam: 'em' },
    { id: 'S6', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });

  /* ---- shared pictures ---- */
  // a muscle signal: quiet, then a burst; u 0..1 → -1..1
  const env = u => 0.06 + 0.94 * Math.exp(-Math.pow((u - 0.55) / 0.16, 4));
  const emg = u => env(u) * (Math.sin(u * 317) * 0.5 + Math.sin(u * 523 + 1) * 0.3 + Math.sin(u * 911 + 2) * 0.2);
  // an upper arm, side on, with the biceps bulge; electrodes optional
  const upperArm = (x, y, o = {}) => PA(`M${x} ${y} C${x + 60} ${y - 46} ${x + 170} ${y - 46} ${x + 250} ${y - 8} L${x + 250} ${y + 52} C${x + 170} ${y + 62} ${x + 60} ${y + 62} ${x} ${y + 50} Z`, 'p', { fill: 'p', fo: 0.12, sw: 2.5 }) +
    (o.el ? [x + 100, x + 150].map(ex => C_(ex, y - 30, 9, 'a', 0.8, { sw: 2 })).join('') + C_(x + 220, y + 40, 7, 'a', 0.4, { sw: 2 }) : '');
  // the signal chain, as a strip across the top; lit: indices to light
  const CHAIN = ['electrodes', 'amplifier', 'filter', 'ADC', 'RMS window', 'state machine', 'motors'];
  const chain = lit => CHAIN.map((l, i) => {
    const on = lit.includes(i), x = 40 + i * 133;
    return box(x, 72, 122, 32, on ? 'a' : 'd', { fo: on ? 0.22 : 0.03, rx: 6, sw: on ? 2 : 1.2, l, ls: 13, lc: on ? 'i' : 'd' }) + (i ? arr(x - 11, 88, x - 1, 88, 'd', { sw: 1.5, h: 7 }) : '');
  }).join('');
  // a rocker-bogie, side view: rear wheel, then the bogie's two wheels; lift raises the front wheel
  const rockerBogie = (x, y, o = {}) => {
    const lift = o.lift || 0, c = o.c || 'b', W = [[x - 120, y], [x + 10, y], [x + 110, y - lift]], B = [x + 60, y - 35 - lift / 2], P = [x - 40, y - 72];
    return R_(x - 110, y - 125, 190, 44, c, 0.14, { rx: 8 }) + line(P[0], P[1] - 5, P[0], y - 81, c, { sw: 4 }) +
      pl([W[0], P, B], c, { sw: 6 }) + pl([W[1], B, W[2]], c, { sw: 6 }) + C_(P[0], P[1], 7, c, 0.6) + C_(B[0], B[1], 6, c, 0.6) +
      W.map(([wx, wy]) => C_(wx, wy, 24, c, 0.12, { sw: 3 }) + C_(wx, wy, 6, c, 0.6, { sw: 0 })).join('');
  };
  // a two-segment finger from (x, y): base angle a1 (degrees, up from horizontal), bend a2 (negative curls)
  const finger = (x, y, a1, a2, o = {}) => arm2(x, y, o.L1 || 70, o.L2 || 56, a1, a2, { sw: o.sw || 16, nobase: 1, nogrip: 1, c: o.c || 'v', op: o.op });

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 32, ti: 'A hand you think closed', b: '8.hook',
    tech: 'A grey upper arm, side on, from the left, ending at the elbow. A lilac robotic hand, open, on the right, joined to the arm by a thin wire through a small blue box. Step 1: amber electrodes appear on the biceps and an amber spiky trace runs along the wire: "a muscle fires before it moves". Step 2: the hand swaps to closed around a grey cup. Step 3: caption across the bottom: sensing · a small computer · motors · feedback.',
    mo: ['An arm, and a hand that isn\'t one.', 'The muscle fires; the signal is read through the skin.', 'The hand closes.', 'Everything at once.'],
    vo: "Picture a hand that closes when you think about closing it. {s1} Before a muscle moves, it fires: a tiny electrical signal, strong enough to be read through the skin. {s2} Read that signal, decide what it means, drive a motor, and an artificial hand closes around a cup. {s3} Building something like that takes nearly every idea in robotics at once: sensing, a small computer, motors and feedback. So here are some real robots, taken apart piece by piece.",
    why: 'The most striking build first, before any detail; it returns later as the payoff.',
    svg: () => upperArm(60, 250) + line(310, 280, 460, 280, 'd', { sw: 2 }) + chip(470, 255, 60, 50, { pins: 3 }) + line(540, 280, 650, 280, 'd', { sw: 2 }) +
      fragOut(2, hand(760, 330, { c: 'v', k: 1.4 })) +
      frag(1, [160, 210].map(ex => C_(ex, 220, 9, 'a', 0.8, { sw: 2 })).join('') + trace(310, 240, 150, 30, u => emg(u), 'a', { n: 300 }) + t(185, 370, 'a muscle fires before it moves', { a: 'middle', s: 17, c: 'a', w: 700 })) +
      frag(2, R_(728, 250, 64, 80, 'p', 0.2, { rx: 8 }) + hand(760, 330, { c: 'v', k: 1.4, closed: true })) +
      frag(3, t(500, 480, 'sensing  ·  a small computer  ·  motors  ·  feedback', { a: 'middle', s: 22, w: 700 })) });

  add({ s: 0, d: 24, ti: 'Title and road map', b: '8.hook',
    tech: 'Title "Built for Real", subtitle. Steps 1–5: five numbered rows: 1 a rover for dangerous air (blue), 2 reading a muscle (amber), 3 smarter fingers (blue), 4 copying the body (lilac), 5 the workbench (blue).',
    mo: ['Built for Real.', 'A rover for dangerous air.', 'Reading a muscle.', 'Smarter fingers.', 'Copying the body.', 'The workbench.'],
    vo: "Student teams have built every robot in this video. {s1} First, a rover that goes where the air might be poisonous. {s2} Then, the hand: how a muscle's signal becomes a grip. {s3} Fingers that control their own squeeze. {s4} Hands and fingers that copy the human body. {s5} And finally, the workbench: the tools and machines that robots are built with.",
    why: 'Five stops, all real projects; the hand gets the longest stretch.',
    svg: () => t(500, 130, 'Built for Real', { a: 'middle', s: 60, w: 800 }) + t(500, 172, 'real robots, taken apart piece by piece', { a: 'middle', s: 20, c: 'd' }) +
      [['A rover for dangerous air', 'b'], ['Reading a muscle', 'a'], ['Smarter fingers', 'b'], ['Copying the body', 'v'], ['The workbench', 'b']].map(([l, c], i) =>
        frag(i + 1, box(230, 200 + i * 60, 540, 48, c, { fo: 0.08 }) + t(262, 232 + i * 60, String(i + 1), { s: 22, c, w: 800 }) + t(300, 232 + i * 60, l, { s: 21, w: 600 }))).join('') });

  /* ============ S1 · A rover for dangerous air ============ */
  const cloud = (x, y) => [[0, 0, 40], [40, -14, 34], [76, 4, 38], [30, 24, 34]].map(([dx, dy, r]) => C_(x + dx, y + dy, r, 'a', 0.1, { sw: 1.5, dash: 1 })).join('');
  add({ s: 1, d: 29, ti: 'The job', b: '8.3',
    tech: 'Left: a grey person holding a small handheld unit, outside a building outline. Right: inside the building, a faint amber dashed gas cloud. Step 1: the cloud: "is there gas here? which one?" in red. Step 2: a blue rover drives from the person into the building. Step 3: the handheld shows a small map with a green pin and "CO₂ · here", a dashed radio link from rover to handheld.',
    mo: ['Someone needs to know what is inside.', 'Maybe gas. Maybe not. Which kind?', 'Send the robot instead.', 'It reports what it found, and where.'],
    vo: "The first robot has a job nobody wants. {s1} Someone needs to know whether a building or a tunnel is full of dangerous gas, and which gas it is, without walking in to find out. {s2} So a small rover goes in instead. {s3} It drives around on its own, sniffs the air, and radios back what it found, and exactly where, to a handheld unit carried by the person waiting safely outside.",
    why: 'A clear job first, so every part added next has a reason.',
    svg: () => hd('The job') + person(110, 340, { k: 1.4 }) + R_(150, 310, 30, 44, 'p', 0.3, { rx: 5 }) + PA('M380 450 V170 L640 110 L900 170 V450 Z', 'd', { sw: 2 }) + line(60, 450, 940, 450, 'k') + R_(370, 360, 20, 90, 'k', 0.9, { sw: 0 }) +
      frag(1, cloud(640, 280) + t(660, 210, 'gas here? which one?', { a: 'middle', s: 17, c: 'r', w: 700 })) +
      frag(2, rover(560, 425, { k: 1.1 }) + arr(250, 430, 500, 430, 'b', { sw: 2.5, dash: 1 })) +
      frag(3, PA('M560 370 C470 250 260 250 175 300', 'g', { sw: 2, dash: 1 }) + box(120, 190, 130, 90, 'g', { fo: 0.06 }) + C_(185, 230, 7, 'g', 1, { sw: 0 }) + t(185, 268, 'CO₂ · here', { a: 'middle', s: 14, c: 'g', w: 700 })) });

  add({ s: 1, d: 35, ti: 'A body for rough ground', b: '8.3.rb',
    tech: 'A blue rocker-bogie chassis, side view, on flat ground: rear wheel on a rocker, the front two on a bogie, both pivoting. Step 1: labels: rocker, bogie, pivots. Step 2: the same chassis beside a grey rock: the front wheel climbs 40 px, the bogie tilts, all six wheels stay on the ground. Step 3: green: six wheels, all driven, four of them steerable; it can turn on the spot.',
    mo: ['A six-wheeled body.', 'Two linked frames that pivot.', 'Over a rock, every wheel stays down.', 'Six wheels, all driven; four steer.'],
    vo: "Start with the body. It's a rocker-bogie, the same kind of chassis planetary rovers use. {s1} Each side has two linked frames: a rocker carrying the back wheel, and a bogie carrying the middle and front wheels. Both pivot freely. {s2} When a wheel meets a rock, the frames tilt and that wheel climbs, while the other wheels stay pressed to the ground. No springs needed. {s3} Six wheels, every one driven by its own motor, and four of them steerable, so it can even turn on the spot.",
    why: 'Shows why the odd linkage matters: wheels stay in contact over rubble.',
    svg: () => hd('A body for rough ground') + line(60, 330, 460, 330, 'k', { sw: 2 }) + rockerBogie(250, 306) +
      frag(1, t(170, 362, 'rocker', { a: 'middle', s: 15, c: 'b', w: 700 }) + t(310, 362, 'bogie', { a: 'middle', s: 15, c: 'b', w: 700 }) + t(250, 390, 'both pivot freely', { a: 'middle', s: 14, c: 'd' })) +
      frag(2, line(540, 330, 940, 330, 'k', { sw: 2 }) + PA('M810 330 Q815 290 850 286 Q885 290 892 330 Z', 'p', { fill: 'p', fo: 0.35 }) + rockerBogie(730, 306, { lift: 40 }) +
        t(740, 380, 'the frames tilt; all six wheels stay down', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, t(500, 460, 'six wheels, all driven; four of them steerable', { a: 'middle', s: 22, c: 'g', w: 700 }) + t(500, 492, 'it can turn on the spot', { a: 'middle', s: 16, c: 'd' })) });

  const sens = (x, y, l, sub, c = 'a') => box(x, y, 210, 70, c, { fo: 0.07 }) + t(x + 14, y + 30, l, { s: 17, c, w: 700 }) + t(x + 14, y + 54, sub, { s: 14, c: 'd' });
  add({ s: 1, d: 34, ti: 'Its senses', b: '8.3.sens',
    tech: 'A blue rover in the centre. Four amber sensor cards around it, one per step, each with a dashed line to the rover: (1) ultrasonic (a two-can module): obstacles, by echo; (2) PIR: people, by body heat; (3) gas sensors: CO₂, LPG, alcohol vapour; (4) GPS: where it is, to map the gas.',
    mo: ['The rover needs senses.', 'Echoes, for obstacles.', 'Body heat, for people.', 'Gas sensors.', 'Satellite position, to map it.'],
    vo: "Next, its senses. {s1} An ultrasonic sensor sends out a click and times the echo, so the rover knows how far away the nearest obstacle is. {s2} A passive infrared sensor notices the warmth of a moving body, so it can report if a person is trapped inside. {s3} A set of gas sensors, each sensitive to different gases, like carbon dioxide, cooking gas and alcohol vapour. {s4} And a GPS receiver, so every reading comes with a position, and the gas can be put on a map.",
    why: 'Each sensor arrives with its job on the rover, not as a spec list.',
    svg: () => hd('Its senses') + rover(500, 300, { k: 2 }) +
      [[60, 130, 'ultrasonic', 'obstacles, by echo', 440, 260], [730, 130, 'infrared (PIR)', 'people, by body heat', 560, 260], [60, 380, 'gas sensors', 'CO₂, cooking gas, alcohol', 440, 320], [730, 380, 'GPS', 'where it is, for the map', 560, 320]]
        .map(([x, y, l, sub, tx, ty], i) => frag(i + 1, sens(x, y, l, sub) + line(x < 500 ? x + 210 : x, y + 35, tx, ty, 'a', { dash: 1 }))).join('') +
      frag(1, sonar(165, 240, {})) });

  add({ s: 1, d: 41, ti: 'Brain, muscles and a voice', b: '8.3.blk',
    tech: 'A block diagram builds left to right: amber "sensors" → blue chip "microcontroller" → lilac "motor drivers" (H-bridges) → six small lilac motors. Step 2: from the chip down to a blue "radio" box, a dashed link to a grey handheld. Step 3: two small cards under the chip: "obstacle ahead? steer away: a reflex" (blue) and "which gas? a small neural network: 98% average accuracy, reported" (blue).',
    mo: ['Senses feed a small computer.', 'Which drives the motors through driver chips.', 'A radio link to the handheld.', 'Two smart bits: a reflex, and a classifier.'],
    vo: "Now the brain and muscles. {s1} The sensors feed a microcontroller, a whole computer on one chip. It drives six DC motors, one per wheel, through motor-driver chips: H-bridges that can spin each motor either way. {s2} A low-power radio link, called ZigBee, carries the readings and the position out to the handheld unit. {s3} And two pieces of control on top. Avoiding obstacles is a simple reflex: something close ahead, steer away. And naming the gas is a job for a small neural network, which learned to tell the gases apart from examples. The team reported 98 per cent accuracy, on average.",
    why: 'The whole robot as one block diagram, which the outro returns to.',
    svg: () => hd('Brain, muscles and a voice') + box(40, 160, 170, 70, 'a', { l: 'sensors', ls: 19 }) + arr(215, 195, 285, 195, 'd', { sw: 2.5 }) + chip(300, 160, 190, 70, { pins: 4, l: 'microcontroller', ls: 17 }) +
      frag(1, arr(505, 195, 570, 195, 'd', { sw: 2.5 }) + box(580, 160, 170, 70, 'v', { l: 'motor drivers', ls: 17 }) + t(665, 255, 'H-bridges', { a: 'middle', s: 13, c: 'd' }) + arr(755, 195, 805, 195, 'd', { sw: 2.5 }) +
        [0, 1, 2].map(r => [0, 1].map(c => motor(835 + c * 70, 130 + r * 65, { r: 17 })).join('')).join('')) +
      frag(2, arr(395, 240, 395, 300, 'd', { sw: 2.5 }) + box(320, 305, 150, 56, 'b', { l: 'radio', ls: 18 }) + PA('M475 333 C540 320 560 330 600 333', 'g', { sw: 2, dash: 1 }) + person(640, 340, { k: 1 }) + R_(662, 318, 18, 28, 'p', 0.3, { rx: 4 }) + t(560, 312, 'ZigBee', { a: 'middle', s: 13, c: 'd' })) +
      frag(3, card(60, 400, 400, 80, 'obstacle ahead? steer away', ['a reflex, no map needed'], 'b', { sans: 1, bs: 14 }) + card(500, 400, 440, 80, 'which gas? a small neural network', ['98% average accuracy, as reported'], 'b', { sans: 1, bs: 14 })) });

  const MON = 6;
  add({ s: 1, d: 40, ti: 'Six months on a chart', b: '8.3.gantt',
    tech: 'A Gantt chart: six month columns across, four task rows, one bar per step (illustrative timing): (1) design and build: CAD, body, motors, sensors, GPS, radio; (2) test each part; (3) navigation: flowchart, code, test somewhere unknown; (4) send the readings and position to the handheld. Bars overlap. Step 5: green caption: a robot is a project before it is a machine.',
    mo: ['Six months, four tasks.', 'Design and build.', 'Test each part.', 'Navigation.', 'Communications.', 'Planned before it is built.'],
    vo: "None of this was built in one go. The team planned it on a chart, six months wide. {s1} First, design and build: the computer model, the body, the motors, the sensors, GPS and the radio. {s2} Then test each part on its own, before trusting it inside the whole. {s3} Then navigation: a flowchart, the code, and trials somewhere the robot had never seen. {s4} And finally, getting the readings and the position out to the handheld. {s5} A robot is a project before it's a machine. The plan, with time for things going wrong, matters as much as the parts.",
    why: 'The planning side of a build, which every real project shares.',
    svg: () => {
      const X = m => 300 + m * 105;
      return hd('Six months on a chart') + [...Array(MON)].map((_, m) => t(X(m) + 52, 120, `month ${m + 1}`, { a: 'middle', s: 13, c: 'd' }) + line(X(m), 130, X(m), 430, 'k', { sw: 1 })).join('') + line(X(6), 130, X(6), 430, 'k', { sw: 1 }) +
        [['design and build', 0, 2.5, 'b'], ['test each part', 2, 3.5, 'a'], ['navigation', 3, 5, 'v'], ['send readings to the handheld', 4.5, 6, 'g']].map(([l, a, b, c], i) =>
          frag(i + 1, t(40, 175 + i * 72, l, { s: 16, w: 600 }) + R_(X(a) + 4, 152 + i * 72, (b - a) * 105 - 8, 34, c, 0.35, { rx: 6 }))).join('') +
        frag(5, t(500, 490, 'a robot is a project before it is a machine', { a: 'middle', s: 22, c: 'g', w: 700 }));
    } });

  /* ============ S2 · Reading a muscle ============ */
  add({ s: 2, d: 37, ti: 'A whisper from the muscle', b: '8.4.emg',
    tech: 'The chain strip across the top (electrodes lit). A grey upper arm. Step 1: two amber electrodes on the biceps and a reference electrode near the elbow; label "biceps brachii". Step 2: a long amber trace to the right: quiet, a burst as the muscle tenses, quiet again; "electromyogram (EMG)". Step 3: a zoom of the quiet part with a red wavy line riding on it: "about a millivolt, buried in hum from the mains wiring".',
    mo: ['Where the signal comes from.', 'Electrodes on the biceps.', 'Tense the muscle: a burst.', 'Tiny, and noisy.'],
    vo: "Now the hand. Every time a muscle tightens, its fibres fire electrically, and a little of that reaches the skin. {s1} So: two small electrodes on the skin over the biceps, the big muscle at the front of the upper arm, and a reference electrode nearby. {s2} Tense the muscle and the signal bursts into life. Relax, and it goes quiet. This recording is called an electromyogram, or EMG. {s3} The trouble is that it's tiny, around a millivolt, and it's buried in the hum picked up from the mains wiring all around us.",
    why: 'Shows what is being measured, and why the next block (the amplifier) is needed.',
    svg: () => hd('A whisper from the muscle') + chain([0]) + upperArm(60, 290) +
      frag(1, upperArm(60, 290, { el: true }) + t(185, 380, 'biceps brachii', { a: 'middle', s: 15, c: 'a', w: 700 })) +
      frag(2, line(420, 280, 940, 280, 'k', { sw: 1 }) + trace(420, 200, 520, 160, emg, 'a', { n: 600 }) + t(680, 390, 'electromyogram (EMG)', { a: 'middle', s: 16, c: 'a', w: 700 }) +
        t(470, 200, 'relaxed', { a: 'middle', s: 13, c: 'd' }) + t(700, 190, 'tense', { a: 'middle', s: 13, c: 'a' })) +
      frag(3, trace(420, 420, 220, 60, u => 0.6 * Math.sin(u * 2 * Math.PI * 5) + 0.15 * Math.sin(u * 300), 'r', { n: 300 }) +
        t(660, 455, 'about a millivolt, buried in hum', { s: 16, c: 'r', w: 700 })) });

  add({ s: 2, d: 40, ti: 'Amplify, then filter', b: '8.4.amp',
    tech: 'Chain strip: amplifier and filter lit. Left: two input traces, both carrying the same red hum, one also carrying the amber burst; they meet in a blue triangle "difference × 100". Step 1 brings the inputs, step 2 the clean, larger amber output; "hum common to both is rejected about 300,000 times over". Step 3, right: a frequency strip 1 Hz to 10 kHz (log), the band 10–500 Hz shaded green: below it "slow drift from movement", above it "high-frequency hiss".',
    mo: ['Two jobs: make it bigger, and make it cleaner.', 'Both electrodes pick up the same hum.', 'Take the difference and multiply by 100: the hum cancels.', 'Keep only the muscle\'s band, 10 to 500 hertz.'],
    vo: "Two jobs come next: make the signal bigger, and make it cleaner. {s1} Here's the trick. Both electrodes pick up almost exactly the same hum, but only one sits right over the busiest part of the muscle. {s2} So an instrumentation amplifier takes the difference between them and multiplies it by 100. Anything common to both, like the hum, cancels. This one rejects it by a factor of about 300,000. {s3} Then a band-pass filter keeps only frequencies between 10 and 500 hertz, where muscle signals live. Below that is slow drift from the electrodes moving. Above it is hiss.",
    why: 'Common-mode rejection drawn as subtraction, so CMRR needs no jargon.',
    svg: () => hd('Amplify, then filter') + chain([1, 2]) +
      frag(1, trace(40, 150, 220, 60, u => 0.4 * Math.sin(u * 2 * Math.PI * 6) + 0.5 * emg(u), 'r', { n: 300 }) + trace(40, 240, 220, 60, u => 0.4 * Math.sin(u * 2 * Math.PI * 6), 'r', { n: 300 }) +
        t(40, 145, 'electrode 1: muscle + hum', { s: 13, c: 'd' }) + t(40, 235, 'electrode 2: hum', { s: 13, c: 'd' })) +
      frag(2, arr(265, 180, 320, 215, 'd', { sw: 2 }) + arr(265, 270, 320, 235, 'd', { sw: 2 }) + PA('M325 175 L325 275 L415 225 Z', 'b', { fill: 'b', fo: 0.15 }) + t(350, 232, '× 100', { s: 15, c: 'b', w: 700 }) +
        arr(420, 225, 450, 225, 'd', { sw: 2 }) + trace(455, 175, 140, 100, emg, 'a', { n: 300 }) + t(40, 340, 'hum common to both: rejected about 300,000 times over', { s: 15, c: 'b', w: 700 })) +
      frag(3, (() => { const X = f => 620 + Math.log10(f) / 4 * 330; return line(X(1), 280, X(10000), 280, 'd', { sw: 2 }) + R_(X(10), 220, X(500) - X(10), 60, 'g', 0.25, { rx: 4 }) +
        [1, 10, 100, 1000, 10000].map(f => t(X(f), 300, f >= 1000 ? `${f / 1000}k` : String(f), { a: 'middle', s: 12, c: 'd', m: 1 })).join('') + t(X(10000), 320, 'Hz', { a: 'end', s: 12, c: 'd' }) +
        t((X(10) + X(500)) / 2, 255, 'keep: 10–500 Hz', { a: 'middle', s: 14, c: 'g', w: 700 }) + t(X(3), 262, 'drift', { a: 'middle', s: 13, c: 'r' }) + t(X(3000), 262, 'hiss', { a: 'middle', s: 13, c: 'r' }) +
        t(780, 420, 'a band-pass filter', { a: 'middle', s: 16, w: 700 }); })()) });

  add({ s: 2, d: 35, ti: 'Into numbers', b: '8.4.adc',
    tech: 'Chain strip: ADC lit. A smooth amber stretch of signal; step 1: evenly spaced dots drop onto it: "8,200 samples every second". Step 2: one dot is picked out; under it ten lamps showing 1001101100 = 620: "10 bits: 1024 possible levels". Step 3: a note: the filter stops at 500 Hz; to capture that you need more than 1,000 samples a second; 8,200 is comfortably above.',
    mo: ['The chip needs numbers.', 'Measure it 8,200 times a second.', 'Each measurement: a 10-bit number.', 'Fast enough? Comfortably.'],
    vo: "A microcontroller can't work with a wavy voltage. It needs numbers. {s1} So an analogue-to-digital converter measures the signal 8,200 times every second. {s2} Each measurement becomes a 10-bit number: ten on-off bits, which gives 1,024 possible levels from the lowest voltage to the highest. {s3} Is that fast enough? The rule of thumb says you must sample at more than twice the highest frequency you want to keep. The filter stops at 500 hertz, so you need more than 1,000 samples a second. 8,200 is comfortably above that.",
    why: 'Sampling and resolution with the real numbers, plus the Nyquist check the source leaves implicit.',
    svg: () => hd('Into numbers') + chain([3]) + trace(80, 150, 840, 160, u => 0.8 * Math.sin(u * 9) * Math.cos(u * 3.3), 'a', { sw: 2.5 }) +
      frag(1, [...Array(41)].map((_, i) => { const u = i / 40; return C_(80 + u * 840, 230 - 0.8 * Math.sin(u * 9) * Math.cos(u * 3.3) * 80, 4.5, 'b', 1, { sw: 0 }); }).join('') + t(500, 130, '8,200 samples every second', { a: 'middle', s: 18, c: 'b', w: 700 })) +
      frag(2, (() => { const u = 22 / 40, x = 80 + u * 840, y = 230 - 0.8 * Math.sin(u * 9) * Math.cos(u * 3.3) * 80; return C_(x, y, 10, 'b', 0.3) + line(x, y + 10, 500, 370, 'b', { dash: 1 }); })() +
        lamps(300, 400, '1001101100', { d: 44 }) + t(760, 406, '= 620', { s: 22, m: 1, w: 700 }) + t(500, 450, '10 bits: 1,024 possible levels', { a: 'middle', s: 16, c: 'd' })) +
      frag(3, t(500, 500, 'keep up to 500 Hz → need over 1,000 a second;  8,200 is plenty', { a: 'middle', s: 17, c: 'g', w: 700 })) });

  add({ s: 2, d: 36, ti: 'Squeeze a window to one number', b: '8.4.rms',
    tech: 'Chain strip: RMS window lit. The amber EMG trace across the middle; a blue bracket picks out one window: "50 ms". Step 1: "0.05 s × 8,200 = 410 samples". Step 2: the formula RMS = √(mean of x²), with a small icon: square each, average, square root → one blue bar. Step 3: below the trace, a row of blue bars, one per window, low while relaxed, tall while tense: "the envelope: how hard the muscle is working".',
    mo: ['Too many numbers, too wiggly.', 'Take 50 milliseconds at a time: 410 samples.', 'Square, average, square root: one number.', 'One bar per window: how hard the muscle is working.'],
    vo: "8,200 wiggly numbers a second are still hard to use. The question is simpler: how hard is the muscle working right now? {s1} So the hand takes the samples 50 milliseconds at a time. That's 0.05 times 8,200: 410 samples. {s2} It squares each one, so negatives count too, takes the average, and then the square root. That's the root mean square, or RMS: one number for the whole window. {s3} One bar per window, and the wiggle turns into a smooth envelope: low while relaxed, tall while the muscle is tense.",
    why: 'The RMS window with its arithmetic, which turns the raw signal into something a threshold can use.',
    svg: () => hd('Squeeze a window to one number') + chain([4]) + trace(60, 140, 880, 140, emg, 'a', { n: 800 }) +
      R_(60 + 0.5 * 880, 130, 0.05 * 880, 160, 'b', 0.12, { rx: 4 }) + t(60 + 0.525 * 880, 125, '50 ms', { a: 'middle', s: 14, c: 'b', w: 700 }) +
      frag(1, fm(60, 330, '0.05 s × 8,200 = 410 samples', { s: 20 })) +
      frag(2, fm(560, 330, 'RMS = √( mean of x² )', { s: 20, c: 'b', w: 700 }) + t(560, 358, 'square each, average, square root', { s: 13, c: 'd' })) +
      frag(3, [...Array(20)].map((_, i) => { const u = (i + 0.5) / 20, h = env(u) * 90; return R_(60 + i * 44 + 4, 480 - h, 36, h, 'b', 0.45, { rx: 3 }); }).join('') + line(60, 480, 940, 480, 'k') +
        t(500, 510, 'the envelope: how hard the muscle is working', { a: 'middle', s: 16, c: 'b', w: 700 })) });

  const st = (x, y, l, c = 'b') => C_(x, y, 58, c, 0.1, { sw: 2.5 }) + t(x, y + 6, l, { a: 'middle', s: 15, c, w: 700 });
  add({ s: 2, d: 38, ti: 'Deciding: a state machine', b: '8.4.fsm',
    tech: 'Chain strip: state machine and motors lit. Four state circles in a ring: open → intent detected → closing → holding, and holding → open. Step 1 the states. Step 2 the arrows with conditions: "RMS above threshold", "stays above", "fingers touching", "muscle relaxes". Step 3: a side note: why not machine learning? This is cheap and quick on a small chip, in real time.',
    mo: ['Now decide.', 'Four states.', 'Simple rules move between them.', 'Small enough to run in real time.'],
    vo: "Now the decision. {s1} The hand is always in one of a few states: open, intent detected, closing, or holding. {s2} Simple rules move it between them. When the RMS jumps above a threshold, that's a possible intent. If it stays above for a moment, it's real, and the motors start closing. When the fingers' sensors feel contact, it holds. When the muscle relaxes, it opens again. {s3} Why not a machine-learning model? Because this little state machine is cheap, predictable, and fast enough to run in real time on a small chip inside the hand.",
    why: 'A finite-state machine as four circles; it is the decision step in the chain.',
    svg: () => hd('Deciding: a state machine') + chain([5, 6]) +
      frag(1, st(230, 210, 'open', 'p') + st(530, 210, 'intent?', 'a') + st(530, 410, 'closing', 'b') + st(230, 410, 'holding', 'g')) +
      frag(2, arr(290, 210, 470, 210, 'd', { sw: 2.5 }) + t(380, 195, 'RMS above threshold', { a: 'middle', s: 13, c: 'd' }) +
        arr(530, 270, 530, 350, 'd', { sw: 2.5 }) + t(545, 315, 'stays above', { s: 13, c: 'd' }) +
        arr(470, 410, 290, 410, 'd', { sw: 2.5 }) + t(380, 440, 'fingers touching', { a: 'middle', s: 13, c: 'd' }) +
        arr(230, 350, 230, 270, 'd', { sw: 2.5 }) + t(215, 315, 'muscle relaxes', { a: 'end', s: 13, c: 'd' })) +
      frag(3, card(660, 230, 300, 140, 'why not machine learning?', ['cheap, predictable,', 'and fast enough for', 'a small chip in real time'], 'b', { sans: 1, bs: 15, lh: 24 })) });

  add({ s: 2, d: 36, ti: 'Faster than a hand', b: '8.4.time',
    tech: 'Step 1: two horizontal time bars on a 0–0.4 s scale: lilac "prosthetic hand: about 0.25 s" and grey "human hand: about 0.3 s". Step 2: a grey data glove with six amber dots on the fingertips and palm: "stable grasp: 3 newtons or more on at least two sensors". Step 3: a result card: 5 people, 4 sessions of 20 grasps, sitting and standing → about 96% succeeded (reported).',
    mo: ['How fast?', 'About a quarter of a second. Faster than a human.', 'Judged by a glove that feels the grip.', 'Five testers; about 96% of grasps succeeded.'],
    vo: "So how fast is it? {s1} From the muscle firing to a stable grip: about a quarter of a second. A human hand takes about 0.3. The prosthetic is slightly quicker than the real thing. {s2} Stable was measured, not guessed: the hand wore a glove with six force sensors, and a grip counted once at least two of them felt three newtons or more. {s3} Five people tried it, over four sessions of 20 grasps each, sitting and standing. About 96 per cent of grasps succeeded, as the team reported.",
    why: 'The headline result, with how it was measured and the sample size.',
    svg: () => {
      const X = s => 280 + s / 0.4 * 600;
      return hd('Faster than a hand') + line(X(0), 210, X(0.4), 210, 'd', { sw: 1.5 }) + [0, 0.1, 0.2, 0.3, 0.4].map(s => t(X(s), 230, `${s} s`, { a: 'middle', s: 12, c: 'd', m: 1 })).join('') +
        frag(1, R_(X(0), 120, X(0.25) - X(0), 30, 'v', 0.5, { rx: 4 }) + t(40, 141, 'prosthetic hand', { s: 16, c: 'v', w: 700 }) + t(X(0.25) + 10, 141, 'about 0.25 s', { s: 15, w: 700 }) +
          R_(X(0), 162, X(0.3) - X(0), 30, 'p', 0.4, { rx: 4 }) + t(40, 183, 'human hand', { s: 16, c: 'p', w: 700 }) + t(X(0.3) + 10, 183, 'about 0.3 s', { s: 15, w: 700 })) +
        frag(2, hand(170, 400, { k: 1.2 }) + [[-32, -95], [-11, -105], [11, -103], [31, -90], [-20, -10], [20, -10]].map(([dx, dy]) => C_(170 + dx * 1.2, 400 + dy * 1.2, 6, 'a', 0.9, { sw: 0 })).join('') +
          t(280, 340, 'stable grasp: 3 N or more', { s: 16, c: 'a', w: 700 }) + t(280, 364, 'on at least two of six sensors', { s: 16, c: 'a', w: 700 })) +
        frag(3, card(600, 310, 360, 130, 'tested', ['5 people · 4 sessions × 20 grasps', 'sitting and standing', '≈ 96% succeeded (reported)'], 'g', { sans: 1, bs: 15, lh: 24 }));
    } });

  /* ============ S3 · Smarter fingers ============ */
  const FP = tmap(560, 140, 380, 220);
  const force = u => 1 - Math.exp(-u * 9) * (Math.cos(u * 14) + 0.64 * Math.sin(u * 14));
  add({ s: 3, d: 47, ti: 'A loop in every finger', b: '8.5',
    tech: 'Left: a lilac finger pressing on a grey egg, a small amber force pad at the fingertip. Right: a force-vs-time plot with a green set-point line and a band around it: red "slips" below, red "crushes" above. Step 1: the force curve rises and settles on the set point. Step 2: "each finger runs its own PID loop on fingertip force". Step 3: a small phone with a 4 × 4 grid of 16 grasp icons and "one EMG channel says when; a phone app picks which grasp"; small print: 16 grasp types, tested with 4 able-bodied volunteers (reported).',
    mo: ['A different hand: how hard to squeeze?', 'Force rises to the target and holds.', 'A PID loop in every finger.', 'Muscle says when; a phone says which grip.'],
    vo: "Another team asked a different question: not when to close, but how hard. {s1} Grip an egg too gently and it slips. Too hard and it cracks. So each fingertip has a force sensor, and the force is steered up to a target and held there. {s2} That's a PID loop in every finger. It compares the force it feels with the force it wants, and adjusts the finger's joint angle, over and over. {s3} One EMG channel on the arm says when to grip. A phone app chooses which of 16 grasp types to use: a pinch for a pen, a wrap for a ball. The team reported all 16 working, in tests with four able-bodied volunteers.",
    why: 'Feedback control reappears in a hand, with the stakes shown (slip vs crush).',
    svg: () => hd('A loop in every finger') + PA('M180 470 C110 470 100 380 130 330 C160 280 230 280 260 330 C290 380 280 470 210 470 Z', 'p', { fill: 'p', fo: 0.2 }) +
      finger(80, 250, 0, -30, { L1: 90, L2: 70 }) + R_(186, 274, 26, 12, 'a', 0.7, { rx: 3 }) +
      tplot(560, 140, 380, 220, { xl: 'time', yl: 'fingertip force' }) + R_(560, FP(0, 0.8)[1], 380, FP(0, 0.6)[1] - FP(0, 0.8)[1], 'g', 0.1, { sw: 0 }) + line(560, FP(0, 0.7)[1], 940, FP(0, 0.7)[1], 'g', { dash: 1 }) +
      t(950, FP(0, 0.94)[1], 'crushes', { a: 'end', s: 13, c: 'r', w: 700 }) + t(950, FP(0, 0.48)[1], 'slips', { a: 'end', s: 13, c: 'r', w: 700 }) +
      frag(1, pl(samp(u => FP(u, 0.7 * force(u)), 0, 1, 120), 'a', { sw: 3 })) +
      frag(2, t(560, 410, 'each finger runs its own PID loop on fingertip force', { s: 16, c: 'b', w: 700 })) +
      frag(3, R_(330, 150, 110, 190, 'b', 0.08, { rx: 14 }) + [...Array(16)].map((_, i) => R_(344 + (i % 4) * 22, 175 + Math.floor(i / 4) * 30, 16, 22, 'b', i === 5 ? 0.8 : 0.25, { rx: 3, sw: 1 })).join('') +
        t(560, 450, 'one EMG channel says when; a phone app picks which grasp', { s: 15 }) + t(560, 475, '16 grasp types, tested with 4 able-bodied volunteers (reported)', { s: 13, c: 'd' })) });

  /* ============ S4 · Copying the body ============ */
  add({ s: 4, d: 41, ti: 'Six joints, three motors', b: '8.1',
    tech: 'Left: a three-fingered lilac hand, each finger two segments, a motor icon at each base with a tendon line running along it: "6 joints, 3 motors". Step 2: one finger meets a grey ball: the near segment stops against it, the far segment keeps curling and wraps. Step 3: the same hand wrapped around three shapes: an egg, a ball, a cup.',
    mo: ['Three fingers, six joints.', 'Only three motors: one per finger.', 'When one segment is blocked, the next keeps curling.', 'It wraps around whatever it meets.'],
    vo: "Hands have a lot of joints, and motors are heavy. Here's a trick that saves a lot of them. {s1} This three-fingered hand has six joints but only three motors, one per finger. Each motor pulls one joint directly, and the other follows along. {s2} When the first segment touches the object and stops, the pull carries on into the second, which keeps curling until it touches too. {s3} So the fingers wrap around the shape of whatever they meet, an egg, a ball or a cup, without the controller knowing the shape at all. That's called underactuation: fewer motors than joints, on purpose.",
    why: 'Underactuation as a mechanical shortcut, shown by a finger wrapping a ball.',
    svg: () => hd('Six joints, three motors') + R_(70, 205, 100, 130, 'v', 0.12, { rx: 12 }) +
      [270, 310, 350].map((y, i) => finger(170, y - 40, 0, 0, { L1: 60, L2: 50 }) + motor(110, y - 40, { r: 9 })).join('') +
      frag(1, t(160, 400, '6 joints, 3 motors', { a: 'middle', s: 20, c: 'v', w: 700 })) +
      frag(2, C_(470, 272, 55, 'p', 0.2) + finger(400, 205, 0, -45, { L1: 90, L2: 60 }) + t(480, 390, 'blocked, so the next segment curls', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, [['egg', 700], ['ball', 800], ['cup', 900]].map(([l, x]) => (l === 'cup' ? R_(x - 22, 230, 44, 60, 'p', 0.25, { rx: 6 }) : C_(x, 260, l === 'egg' ? 24 : 32, 'p', 0.25)) +
        PA(`M${x - 34} 240 Q${x - 40} 300 ${x} 304 Q${x + 40} 300 ${x + 34} 240`, 'v', { sw: 6 }) + t(x, 340, l, { a: 'middle', s: 14, c: 'd' })).join('') +
        t(800, 400, 'underactuation: fewer motors than joints', { a: 'middle', s: 16, c: 'g', w: 700 })) });

  add({ s: 4, d: 43, ti: 'Tendons in pairs', b: '8.2',
    tech: 'A lilac finger, side view, three segments, with two tendons running along it: amber on the palm side (flexor), blue on the back (extensor), each to its own pulley motor on the left. Step 1: pull the flexor: the finger swaps to curled. Step 2: pull the extensor: it straightens again. Step 3: a small top-view inset: the finger spreads side to side. Step 4: three boxes across the bottom: study the anatomy → work out what each part does → imitate it.',
    mo: ['A finger with two tendons.', 'Pull the front one: it curls.', 'Pull the back one: it straightens.', 'And it spreads sideways.', 'Copy the body in three steps.'],
    vo: "Another team copied the human finger itself. Finger prostheses are often rejected because they don't move like fingers: too few joints, too little range, and no sideways spread. {s1} This finger has tendons in pairs, like yours. Pull the one on the palm side, and it curls. {s2} Pull the one on the back, and it straightens. Two motors working against each other, just like the flexor and extensor muscles in your forearm. {s3} And it can spread sideways too, on command from muscle signals. {s4} The method has three steps: study the anatomy, work out what each part does, then imitate it. Copying nature like this is called biomimetics.",
    why: 'Antagonistic tendons shown as a pull-pull pair, with the biomimetic method as the takeaway.',
    svg: () => {
      const fg = (a2) => { const L = [80, 60, 45], c = 'v'; let x = 300, y = 240, a = 0, s = ''; L.forEach((l, i) => { if (i) a += a2; const nx = x + l * Math.cos(a * Math.PI / 180), ny = y - l * Math.sin(a * Math.PI / 180); s += line(x, y, nx, ny, c, { sw: 18 }) + C_(x, y, 9, c, 0.5); x = nx; y = ny; }); return s; };
      return hd('Tendons in pairs') + gear(130, 210, 26, 'a') + gear(130, 290, 26, 'b') + line(156, 210, 300, 230, 'b', { sw: 2 }) + line(156, 290, 300, 250, 'a', { sw: 2 }) +
        t(130, 340, 'two motors', { a: 'middle', s: 13, c: 'd' }) + t(230, 300, 'flexor (front)', { s: 13, c: 'a' }) + t(200, 196, 'extensor (back)', { s: 13, c: 'b' }) +
        fragOut(1, fg(0)) + frag(1, fragOut(2, fg(-40) + arr(200, 330, 170, 312, 'a', { sw: 3 }) + t(380, 380, 'pull the front: it curls', { s: 15, c: 'a', w: 700 }))) +
        frag(2, fg(0) + t(380, 380, 'pull the back: it straightens', { s: 15, c: 'b', w: 700 })) +
        frag(3, box(680, 120, 260, 230, 'd', { fo: 0.03 }) + t(810, 145, 'from above', { a: 'middle', s: 13, c: 'd' }) + line(810, 320, 810, 180, 'v', { sw: 14, op: 0.35 }) + line(810, 320, 860, 190, 'v', { sw: 14 }) +
          PA('M820 200 A120 120 0 0 1 852 205', 'g', { sw: 2.5 }) + t(810, 340, 'it spreads sideways', { a: 'middle', s: 14, c: 'v', w: 700 })) +
        frag(4, ['study the anatomy', 'work out what each part does', 'imitate it'].map((l, i) => box(40 + i * 320, 440, 290, 50, 'g', { l, ls: 16 }) + (i ? arr(40 + i * 320 - 28, 465, 40 + i * 320 - 4, 465, 'g', { sw: 2.5 }) : '')).join(''));
    } });

  /* ============ S5 · The workbench ============ */
  const tile = (x, y, l, c) => box(x, y, 200, 56, c, { fo: 0.08, l, ls: 16 });
  add({ s: 5, d: 37, ti: 'The workbench', b: '8.6',
    tech: 'A fast montage of tool tiles, three groups, one per step: (1) lilac mechanical: vice, screwdrivers, wrenches, saw, vernier caliper, files, drill press, hot glue, safety goggles; (2) amber electrical: soldering iron, anti-static strap, bench power supply; (3) blue software: robot simulators, free robotics toolboxes, models for DH tables, kinematics and dynamics.',
    mo: ['What it takes to build them.', 'Mechanical tools.', 'Electrical tools.', 'Software: try it before you build it.'],
    vo: "Every one of these robots was built on an ordinary workbench. {s1} Mechanical tools: a vice, screwdrivers, wrenches, a saw, files, a drill press, a vernier caliper for measuring to a fraction of a millimetre, a hot-glue gun, and safety goggles. {s2} Electrical tools: a soldering iron, an anti-static wrist strap so you don't zap the chips, and a bench power supply. {s3} And software: free simulators and robotics toolboxes that build the joint tables, the kinematics and the dynamics for you, so you can test an arm before you cut any metal.",
    why: 'A brisk montage; the next frame slows on the two machines that matter.',
    svg: () => hd('The workbench') +
      frag(1, ['vice', 'screwdrivers', 'wrenches', 'saw', 'files', 'drill press', 'vernier caliper', 'hot-glue gun', 'safety goggles'].map((l, i) => tile(40 + (i % 3) * 215, 100 + Math.floor(i / 3) * 70, l, 'v')).join('')) +
      frag(2, ['soldering iron', 'anti-static strap', 'bench power supply'].map((l, i) => tile(40 + i * 215, 320, l, 'a')).join('')) +
      frag(3, ['robot simulators', 'robotics toolboxes', 'joint tables, kinematics, dynamics'].map((l, i) => box(700, 100 + i * 90, 260, 66, 'b', { fo: 0.08, l, ls: i === 2 ? 13 : 16 })).join('') +
        t(830, 400, 'test it before you cut metal', { a: 'middle', s: 15, c: 'b', w: 700 })) });

  add({ s: 5, d: 44, ti: 'Machines that build robots', b: '8.6.cnc',
    tech: 'Left to right: a teal CAD shape → a code card "G01 X10 Y5 / G02 X20 Y5 I5 J0" → a blue chip "controller" → two lilac stepper motors (X, Y) → a tool head. Step 1 the CAD → G-code. Step 2: a small XY grid: G01 draws a straight line from (0, 0) to (10, 5); G02 draws a clockwise arc from (10, 5) to (20, 5) around (15, 5). Step 3: controller and motors, with an amber "encoders" arrow back to the controller. Step 4: green caption: the machines that build robots are robots too.',
    mo: ['3-D printers and CNC machines.', 'A drawing becomes G-code.', 'Each line is a move: a straight line, an arc.', 'A controller drives the motors; encoders report back.', 'They are robots too.'],
    vo: "Two machines deserve a closer look: the 3-D printer and the CNC mill. {s1} You draw the part on a computer, and software turns the drawing into a list of moves called G-code. {s2} Each line is one move. G01 X10 Y5 means: go in a straight line to x 10, y 5. G02 means: go there along a clockwise arc instead, and G03 counter-clockwise. {s3} An embedded controller reads the list, line by line, and drives a motor on each axis. On many machines, encoders report where each axis actually is, and the controller corrects. {s4} Code in, motion out, sensors closing the loop. The machines that build robots are robots too.",
    why: 'Ends the workbench on a machine that uses every idea in the video, which sets up the recap.',
    svg: () => {
      const M = (x, y) => [600 + x * 15, 300 - y * 15];
      const arcPts = samp(a => M(15 + 5 * Math.cos(a), 5 + 5 * Math.sin(a)), Math.PI, 0, 40);
      return hd('Machines that build robots') + PA('M60 140 h90 l30 30 v60 h-120 Z', 'c', { fill: 'c', fo: 0.15 }) + t(120, 255, 'the drawing', { a: 'middle', s: 13, c: 'd' }) +
        frag(1, arr(190, 190, 240, 190, 'd', { sw: 2.5 }) + code(250, 130, 270, ['G01 X10 Y5', 'G02 X20 Y5 I5 J0'], { title: 'G-code', s: 17 })) +
        frag(2, [...Array(5)].map((_, i) => line(M(0, 0)[0], M(0, i * 2.5)[1], M(22, 0)[0], M(0, i * 2.5)[1], 'k', { sw: 1 })).join('') + line(M(0, 0)[0], M(0, 0)[1], M(0, 0)[0], M(0, 10)[1], 'k', { sw: 1 }) +
          arr(M(0, 0)[0], M(0, 0)[1], M(10, 5)[0], M(10, 5)[1], 'g', { sw: 3 }) + pl(arcPts, 'b', { sw: 3 }) + t(M(4, 4)[0], M(4, 4)[1], 'G01', { s: 14, c: 'g', w: 700, m: 1 }) + t(M(15, 11)[0], M(15, 11)[1], 'G02', { a: 'middle', s: 14, c: 'b', w: 700, m: 1 }) +
          t(M(0, 0)[0], M(0, 0)[1] + 20, '(0, 0)', { a: 'middle', s: 12, c: 'd', m: 1 }) + t(M(20, 5)[0], M(20, 5)[1] + 20, '(20, 5)', { a: 'middle', s: 12, c: 'd', m: 1 })) +
        frag(3, chip(70, 370, 160, 70, { pins: 4, l: 'controller', ls: 17 }) + arr(245, 405, 300, 405, 'd', { sw: 2.5 }) + stepper(340, 405, 0, { r: 28 }) + stepper(440, 405, 30, { r: 28 }) + t(340, 455, 'X', { a: 'middle', s: 14, c: 'v', w: 700 }) + t(440, 455, 'Y', { a: 'middle', s: 14, c: 'v', w: 700 }) +
          PA('M440 440 V490 H150 V445', 'a', { sw: 2.5, dash: 1 }) + arr(150, 470, 150, 446, 'a', { sw: 2.5 }) + t(300, 510, 'encoders: where each axis really is', { a: 'middle', s: 13, c: 'a' })) +
        frag(4, t(750, 460, 'the machines that build robots', { a: 'middle', s: 20, c: 'g', w: 700 }) + t(750, 490, 'are robots too', { a: 'middle', s: 20, c: 'g', w: 700 }));
    } });

  /* ============ S6 · Outro ============ */
  add({ s: 6, d: 34, ti: 'Every box, one idea', b: 'recap',
    tech: 'The rover block diagram again, every box drawn: body (rocker-bogie), sensors, microcontroller, motor drivers, motors, radio, reflex + classifier. Steps 1–5 light the boxes in groups with a green tag naming the idea: (1) body: degrees of freedom; (2) sensors: sensing; (3) chip: a computer on a chip; (4) drivers and motors: muscles; (5) reflex and classifier: control and learning. Step 6: banner.',
    mo: ['The rover, as boxes.', 'A body: degrees of freedom.', 'Sensors.', 'A computer on a chip.', 'Muscles.', 'Loops: control and learning.', 'The takeaway.'],
    vo: "Look at the rover one more time. {s1} A body, designed for how it needs to move. {s2} Sensors, each answering one question about the world. {s3} A computer on a chip, running the program. {s4} Motors and the drivers that power them. {s5} And loops on top: reflexes, feedback, and a little learning. {s6} A real robot is every idea at once, planned and built one box at a time. And every box is something you can buy, wire and program. The rest is deciding what to build.",
    why: 'The block diagram is the recap: each idea is a box the viewer has now seen working.',
    svg: () => {
      const tag = (x, y, l) => pill(x, y, l, 'g', { s: 13 });
      return hd('Every box, one idea') +
        g(rockerBogie(170, 260, {}), { op: 0.9 }) + box(330, 140, 160, 60, 'a', { l: 'sensors', ls: 17 }) + chip(560, 140, 160, 60, { pins: 3, l: 'microcontroller', ls: 15 }) +
        box(790, 140, 170, 60, 'v', { l: 'drivers + motors', ls: 15 }) + box(560, 270, 160, 56, 'b', { l: 'radio', ls: 16 }) + box(790, 270, 170, 56, 'b', { l: 'reflex + classifier', ls: 14 }) +
        arr(495, 170, 548, 170, 'd') + arr(730, 170, 780, 170, 'd') + arr(640, 205, 640, 264, 'd') +
        frag(1, tag(90, 300, 'degrees of freedom')) + frag(2, tag(340, 210, 'sensing')) + frag(3, tag(440, 210, 'a computer on a chip')) + frag(4, tag(805, 210, 'muscles')) +
        frag(5, tag(780, 335, 'control and learning')) +
        frag(6, banner('A real robot is every idea at once: sensors, a chip, motors, frames, maths and loops.', { label: 'In short', y: 420 }) +
          t(500, 510, 'Each box is something you can buy, wire and program; the rest is deciding what to build.', { a: 'middle', s: 17, c: 'g', w: 700 }));
    } });

  add({ s: 6, d: 4, ti: 'Title card', b: 'end',
    tech: 'The rocker-bogie rover, faint, across the frame. Step 1: the title in large type.',
    mo: ['The rover, faint.', 'Built for Real.'],
    vo: "Plan it, build it, {s1} close the loop.",
    why: 'Closes on the first robot of the video.',
    svg: () => g(rockerBogie(500, 330, {}), { op: 0.3 }) + frag(1, t(500, 460, 'Built for Real', { a: 'middle', s: 58, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
