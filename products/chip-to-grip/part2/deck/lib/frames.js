/* Storyboard data for "Senses and Muscles" (From Chip to Grip, video 2 of 6): one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids (OUTLINE.md part 3)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there)
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, g, frag, fragOut, stamp, card, check, cross, banner, pl, samp, col,
    rover, person, R_, C_, PA, rad, chip, led, motor, hbridge, loopD, servo, gear, stepper, piston, trace, hand, battery, sonar, tplot, tmap } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What a sensor does', fam: 'se' },
    { id: 'S2', name: 'A tour of sensors', fam: 'se' },
    { id: 'S3', name: 'Reading a spec sheet', fam: 'se' },
    { id: 'S4', name: 'Actuators: the muscles', fam: 'ac' },
    { id: 'S5', name: 'The circuits between', fam: 'em' },
    { id: 'S6', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  // a hand pointing down (the hand helper, turned over)
  const handDown = (x, y, o = {}) => `<g transform="translate(${x} ${y}) rotate(180)">${hand(0, 0, o)}</g>`;
  // a resistor zigzag from (x, y), w wide
  const zig = (x, y, w, c = 'a') => PA(`M${x} ${y} h${w * 0.15} ` + Array.from({ length: 6 }, (_, i) => `l${w * 0.7 / 12} ${i % 2 ? 14 : -14} l${w * 0.7 / 12} ${i % 2 ? -14 : 14}`).join(' ') + ` h${w * 0.15}`, c, { sw: 2.5 });
  // a horizontal spring between x1 and x2 at y
  const spring = (x1, x2, y, c = 'd', n = 6) => PA(`M${x1} ${y} ` + Array.from({ length: n }, (_, i) => `L${x1 + (x2 - x1) * (i + 0.5) / n} ${y + (i % 2 ? 9 : -9)}`).join(' ') + ` L${x2} ${y}`, c, { sw: 2 });
  // wavy heat line rising from (x, y), h tall
  const heat = (x, y, h, c = 'r') => PA(`M${x} ${y} q8 ${-h / 6} 0 ${-h / 3} t0 ${-h / 3} t0 ${-h / 3}`, c, { sw: 2.5 });
  // a small sensor tile: title + two lines
  const tile = (x, y, title, l1, l2) => box(x, y, 225, 100, 'a', { fo: 0.06 }) + t(x + 14, y + 28, title, { s: 17, c: 'a', w: 700 }) +
    t(x + 14, y + 55, l1, { s: 13.5, c: 'i' }) + t(x + 14, y + 77, l2 || '', { s: 13.5, c: 'd' });
  // a dartboard with shots
  const board = (x, y, shots) => C_(x, y, 70, 's', 0.03, { sw: 1.5 }) + C_(x, y, 46, 's', 0.03, { sw: 1.5 }) + C_(x, y, 22, 's', 0.03, { sw: 1.5 }) +
    C_(x, y, 5, 'g', 1, { sw: 0 }) + shots.map(([dx, dy]) => C_(x + dx, y + dy, 5.5, 'a', 0.9, { sw: 1.5 })).join('');
  // a pulse train: duty 0..1, n periods across w, high at y, low at y + h
  const pwm = (x, y, w, h, duty, n = 6, c = 'b') => {
    const p = w / n; let d = `M${x} ${y + h}`;
    for (let i = 0; i < n; i++) d += ` V${y} H${x + i * p + duty * p} V${y + h} H${x + (i + 1) * p}`;
    return PA(d, c, { sw: 2.5 });
  };

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 30, ti: 'The hot plate', b: '3.hook',
    tech: 'Left: a hot plate (red top, grey base) with red heat lines; a grey hand pointing down, fingertips on the plate. Right: a grey box "spinal cord". Step 1: an amber dashed arrow from the fingertips to the box, "hot!". Step 2: a lilac arrow back to the arm, "pull away"; the hand swaps to a raised position, a lilac up-arrow beside it. Step 3: the robot loop slides in underneath (sensor amber, controller blue, actuator lilac), with grey captions under the boxes: skin · spinal cord · muscles.',
    mo: ['A hand touches a hot plate.', 'Skin sends the signal: hot.', 'Muscles pull the hand away.', 'Sensor, controller, actuator.'],
    vo: "Touch a hot plate, and your hand is back before you've even thought about it. {s1} Nerves in your skin turn the heat into a signal that races to your spinal cord. {s2} The spinal cord doesn't wait for the brain. It fires straight back to your arm muscles, and they pull your hand away. {s3} That's a robot's loop, made of you. A sensor, the skin. A controller, the nervous system. An actuator, the muscles.",
    why: 'Everyone has done this; it puts the three boxes on a body before any electronics appear. The reflex is handled by the spinal cord, which is the accurate version.',
    svg: () => R_(130, 344, 260, 18, 'r', 0.3, { rx: 6 }) + R_(150, 362, 220, 16, 'p', 0.15, { rx: 4 }) + heat(160, 338, 60) + heat(360, 338, 60) + heat(200, 338, 40) +
      box(560, 110, 220, 64, 'p', { l: 'spinal cord', ls: 18, fo: 0.08 }) + cap(670, 196, 'before the brain feels it', { a: 'middle', s: 13 }) +
      fragOut(2, handDown(260, 250)) +
      frag(1, PA('M310 300 C420 300 470 150 556 140', 'a', { sw: 2.5, dash: 1 }) + arr(530, 146, 556, 140, 'a', { sw: 0.1, h: 12 }) + t(430, 250, 'hot!', { s: 18, c: 'a', w: 800 })) +
      frag(2, handDown(260, 170) + PA('M560 160 C480 170 420 120 330 110', 'v', { sw: 2.5 }) + arr(350, 112, 330, 110, 'v', { sw: 0.1, h: 12 }) +
        t(430, 96, 'pull away', { s: 18, c: 'v', w: 800 }) + arr(110, 300, 110, 220, 'v', { sw: 3 })) +
      frag(3, loopD(240, 420, { k: 0.8, power: false }) + ['skin', 'spinal cord', 'muscles'].map((l, i) => t(308 + i * 192, 500, l, { a: 'middle', s: 16, c: 'p', w: 600 })).join('')) });

  add({ s: 0, d: 21, ti: 'Title and road map', b: '3.hook',
    tech: 'Title "Senses and Muscles" large, centred, subtitle. Steps 1–3: three numbered rows: 1 sensors (amber), 2 actuators (lilac), 3 the circuits between (blue).',
    mo: ['Senses and Muscles.', 'Sensors: how a robot reads the world.', 'Actuators: how it moves.', 'The circuits between.'],
    vo: "A robot needs the same three things, and this video opens two of the boxes. {s1} Sensors: how a machine turns the world into electrical signals, and how to read a sensor's spec sheet. {s2} Actuators: the motors and pistons that turn power back into motion. {s3} And the small circuits in between.",
    why: 'Sets out the three parts so the long sensor and motor tours have a shape.',
    svg: () => t(500, 150, 'Senses and Muscles', { a: 'middle', s: 60, w: 800 }) + t(500, 192, 'sensors, actuators, and the circuits between', { a: 'middle', s: 20, c: 'd' }) +
      [['Sensors: reading the world', 'a'], ['Actuators: making motion', 'v'], ['The circuits between', 'b']].map(([l, c], i) =>
        frag(i + 1, box(250, 240 + i * 74, 500, 56, c, { fo: 0.08 }) + t(285, 276 + i * 74, String(i + 1), { s: 24, c, w: 800 }) + t(325, 276 + i * 74, l, { s: 22, w: 600 }))).join('') });

  /* ============ S1 · What a sensor does ============ */
  add({ s: 1, d: 29, ti: 'From the world to a signal', b: '3.1',
    tech: 'Left: a column of amber pills under the word "measurand": temperature · light · pressure · sound · touch. Step 1: an arrow into an amber "sensor" box. Step 2: the box forks into two signal cards: "analog: any value" (a smooth wave) and "digital: fixed levels" (a square wave). Step 3: both arrows run into a blue controller chip.',
    mo: ['The thing being measured: the measurand.', 'A sensor turns it into an electrical signal.', 'Analog or digital.', 'Into the controller.'],
    vo: "A sensor turns something physical into an electrical signal. The thing it measures is called the measurand: a temperature, a light level, a pressure, a sound, a touch. {s1} The sensor turns it into a voltage or a current. {s2} That signal is either analog, able to take any value in its range, or digital, with only fixed levels, like on and off. {s3} Either way, it ends up in the controller.",
    why: 'The definition, drawn as a pipeline so "measurand" and "analog vs digital" each have a place.',
    svg: () => hd('What a sensor does') + t(40, 118, 'measurand', { s: 16, c: 'a', w: 700 }) +
      ['temperature', 'light', 'pressure', 'sound', 'touch'].map((l, i) => pill(40, 135 + i * 48, l, 'a', { s: 15, w: 140 })).join('') +
      frag(1, arr(190, 250, 290, 250, 'd', { sw: 3 }) + box(295, 195, 150, 110, 'a', { l: 'sensor', ls: 22, fo: 0.12 })) +
      frag(2, arr(450, 240, 520, 190, 'd', { sw: 2.5 }) + arr(450, 262, 520, 316, 'd', { sw: 2.5 }) +
        R_(525, 140, 220, 100, 'a', 0.05, { rx: 8 }) + t(540, 162, 'analog: any value', { s: 14, c: 'a', w: 700 }) + trace(540, 175, 190, 55, u => 0.8 * Math.sin(u * 2 * Math.PI * 1.5)) +
        R_(525, 270, 220, 100, 'a', 0.05, { rx: 8 }) + t(540, 292, 'digital: fixed levels', { s: 14, c: 'a', w: 700 }) + trace(540, 305, 190, 55, u => (Math.floor(u * 7) % 2 ? -0.8 : 0.8), 'a', { n: 700 })) +
      frag(3, arr(750, 190, 812, 238, 'd', { sw: 2.5 }) + arr(750, 320, 812, 274, 'd', { sw: 2.5 }) + chip(825, 215, 120, 80, { l: 'controller', ls: 15 })) });

  add({ s: 1, d: 35, ti: 'Resistance, capacitance, inductance', b: '3.3',
    tech: 'Three panels. Step 1, left: a resistor zigzag with gold light rays falling on it, "light up → resistance down". Step 2, middle: two capacitor plates, the right one on a spring; an acceleration arrow; the gap closes, "plates closer → capacitance up"; a small "MEMS" tag. Step 3, right: a coil with a grey metal block sliding towards it, "metal nearby → inductance changes". Step 4: a line across the bottom: a change in R, C or L → a change in voltage → the controller reads it.',
    mo: ['Most sensors work the same way.', 'Light changes a resistance.', 'Movement changes a capacitance.', 'Nearby metal changes an inductance.', 'Each change becomes a voltage.'],
    vo: "Most sensors work the same way. Something inside changes when the world does: a resistance, a capacitance or an inductance. {s1} A light-dependent resistor conducts better in light, so its resistance drops. {s2} Two tiny plates, one on a spring: shake them and they move closer, and the capacitance rises. Etched into silicon, this is MEMS, micro-electro-mechanical systems, the inside of almost every motion sensor. {s3} Bring metal near a coil and its inductance changes. {s4} A small circuit turns each change into a voltage the controller can read.",
    why: 'One idea that explains most of the sensors in the tour, so the tour can go fast.',
    svg: () => hd('How sensors work') + line(340, 100, 340, 420, 'k') + line(660, 100, 660, 420, 'k') +
      frag(1, t(185, 130, 'resistance', { a: 'middle', s: 19, c: 'a', w: 700 }) + zig(80, 260, 210) +
        [[110, 160], [160, 150], [210, 160]].map(([x, y]) => arr(x, y, x + 30, y + 75, 'l', { sw: 2.5 })).join('') + C_(90, 150, 14, 'l', 0.5, { sw: 0 }) +
        t(185, 340, 'light up → resistance down', { a: 'middle', s: 15, c: 'i', w: 600 })) +
      frag(2, t(500, 130, 'capacitance', { a: 'middle', s: 19, c: 'a', w: 700 }) + R_(420, 190, 14, 120, 'a', 0.5) + R_(500, 190, 14, 120, 'a', 0.5) + spring(514, 600, 250) + R_(600, 180, 10, 140, 'p', 0.3) +
        arr(500, 330, 450, 330, 'v', { sw: 2.5 }) + t(475, 352, 'shake', { a: 'middle', s: 13, c: 'v' }) + t(500, 385, 'plates closer → capacitance up', { a: 'middle', s: 15, c: 'i', w: 600 }) + pill(455, 150, 'MEMS', 'a', { s: 13 })) +
      frag(3, t(815, 130, 'inductance', { a: 'middle', s: 19, c: 'a', w: 700 }) + line(690, 250, 712, 250, 'a') +
        PA('M712 250 ' + [0, 1, 2, 3, 4].map(i => `a12 26 0 1 1 ${20} 0`).join(' '), 'a', { sw: 2.5 }) + line(812, 250, 830, 250, 'a') +
        R_(860, 220, 60, 60, 'p', 0.2) + arr(880, 310, 835, 310, 'p', { sw: 2.5 }) + t(815, 340, 'metal nearby →', { a: 'middle', s: 15, c: 'i', w: 600 }) + t(815, 362, 'inductance changes', { a: 'middle', s: 15, c: 'i', w: 600 })) +
      frag(4, t(500, 470, 'a change in R, C or L  →  a change in voltage  →  the controller reads it', { a: 'middle', s: 19, w: 700 })) });

  add({ s: 1, d: 40, ti: 'Inside and outside', b: '3.2',
    tech: 'A big blue rover in the middle. Step 1, lilac, left: "inside: proprioceptive" with pills wheel encoders · battery monitor · accelerometer, dashed lines to a wheel, the body, the deck. Step 2, amber: "outside: exteroceptive": gas · GPS · compass pills along the top (lines to the deck and the mast), ultrasonic and IR cliff sensor on the right (lines to the front and the underside); small amber modules appear on the rover. Step 3: the caption across the bottom: sensing yourself · sensing the world.',
    mo: ['One small robot.', 'Sensors that read the robot itself.', 'Sensors that read the world.', 'Proprioceptive and exteroceptive.'],
    vo: "Take a small wheeled robot and start fitting sensors. {s1} Some read the robot itself: encoders count how far the wheels have turned, a monitor watches the battery, an accelerometer feels tilt and jolts. These are proprioceptive, from the Latin for 'one's own'. {s2} Others read the world. Ultrasound on the front finds obstacles. Infrared underneath spots a table edge. A gas sensor sniffs the air. GPS says where it is, and a compass which way it faces. These are exteroceptive. {s3} You have both kinds: you know where your arm is with your eyes shut, and you can see the room.",
    why: 'The two words are clearest when they are sorted onto one robot in two colours.',
    svg: () => hd('Inside and outside') + rover(500, 300, { k: 3 }) +
      frag(1, t(40, 190, 'inside: proprioceptive', { s: 18, c: 'v', w: 700 }) +
        [['accelerometer', 220, [480, 260]], ['battery monitor', 280, [455, 285]], ['wheel encoders', 340, [431, 342]]].map(([l, y, [tx, ty]]) =>
          pill(40, y, l, 'v', { s: 15, w: 160 }) + line(200, y + 16, tx, ty, 'v', { dash: 1, sw: 1.6 }) + C_(tx, ty, 5, 'v', 1, { sw: 0 })).join('')) +
      frag(2, t(960, 190, 'outside: exteroceptive', { a: 'end', s: 18, c: 'a', w: 700 }) +
        R_(608, 250, 16, 30, 'a', 0.6, { rx: 3 }) + R_(575, 330, 22, 10, 'a', 0.6, { rx: 3 }) + R_(436, 228, 26, 12, 'a', 0.6, { rx: 3 }) +
        pill(800, 220, 'ultrasonic', 'a', { s: 15, w: 140 }) + line(800, 236, 626, 265, 'a', { dash: 1, sw: 1.6 }) +
        pill(800, 280, 'IR cliff sensor', 'a', { s: 15, w: 150 }) + line(800, 296, 598, 336, 'a', { dash: 1, sw: 1.6 }) +
        pill(330, 95, 'gas', 'a', { s: 15, w: 70 }) + line(365, 127, 448, 228, 'a', { dash: 1, sw: 1.6 }) +
        pill(560, 95, 'GPS', 'a', { s: 15, w: 70 }) + line(595, 127, 552, 165, 'a', { dash: 1, sw: 1.6 }) +
        pill(650, 95, 'compass', 'a', { s: 15, w: 100 }) + line(680, 127, 556, 168, 'a', { dash: 1, sw: 1.6 })) +
      frag(3, t(500, 470, '{v|proprioceptive}: sensing yourself  ·  {a|exteroceptive}: sensing the world', { a: 'middle', s: 22, w: 700 })) });

  /* ============ S2 · A tour of sensors ============ */
  add({ s: 2, d: 43, ti: 'Infrared, two ways', b: '3.3.1',
    tech: 'Split frame. Step 1, left "active": an amber board with an emitter (top) and a receiver (bottom); a dashed beam out to a grey wall and back. Step 2, right "passive (PIR)": a grey person walking right towards an amber sensor with two elements, A and B, side by side, "wired against each other". Step 3: below, an amber trace with a positive blip ("passes A") and a negative blip ("passes B"), flat elsewhere, "steady warmth cancels". Step 4: caption "a pyroelectric crystal: charge appears when its temperature changes".',
    mo: ['Infrared: two different sensors.', 'Active: shine a beam, catch the bounce.', 'Passive: two elements, wired against each other.', 'A moving warm body makes a blip up, then down.', 'The crystal responds to a change in temperature.'],
    vo: "Infrared sensors come in two quite different kinds. {s1} An active one shines an invisible infrared beam and watches for the reflection. More light coming back means something is close. {s2} A passive one, the kind on a porch light, has no beam. It holds a pyroelectric crystal, which makes a tiny charge when its temperature changes. There are two, wired so their signals subtract. {s3} A person walking past warms one, then the other, so the output jumps one way, then the other. A room that's simply warm warms both equally, and they cancel. {s4} So it notices people moving, and ignores a heater that's been on all day.",
    why: 'Separates two sensors that share a name, and explains the passive one with the correct physics.',
    svg: () => hd('Infrared') + line(500, 90, 500, 470, 'k') +
      frag(1, t(250, 110, 'active: shine and catch', { a: 'middle', s: 18, c: 'a', w: 700 }) + R_(50, 190, 90, 170, 'a', 0.08, { rx: 8 }) +
        C_(95, 235, 14, 'a', 0.6) + t(95, 270, 'LED', { a: 'middle', s: 12, c: 'd' }) + C_(95, 315, 14, 'a', 0.15) + t(95, 350, 'receiver', { a: 'middle', s: 12, c: 'd' }) +
        arr(115, 235, 375, 268, 'a', { sw: 2.5, dash: 1 }) + arr(375, 282, 115, 315, 'a', { sw: 2.5, dash: 1 }) + R_(380, 180, 40, 190, 'p', 0.2) +
        t(250, 410, 'more light back → something is close', { a: 'middle', s: 15, c: 'i', w: 600 })) +
      frag(2, t(750, 110, 'passive (PIR): feel the change', { a: 'middle', s: 18, c: 'a', w: 700 }) + person(620, 250, { k: 1.8 }) + arr(660, 250, 720, 250, 'p', { sw: 2 }) +
        heat(600, 205, 30, 'p') + heat(640, 205, 30, 'p') +
        R_(810, 200, 120, 90, 'a', 0.08, { rx: 8 }) + R_(825, 220, 40, 50, 'a', 0.4) + R_(875, 220, 40, 50, 'a', 0.4) + t(845, 252, 'A', { a: 'middle', s: 16, w: 800 }) + t(895, 252, 'B', { a: 'middle', s: 16, w: 800 }) +
        t(870, 312, 'wired against each other', { a: 'middle', s: 13, c: 'd' })) +
      frag(3, tplot(560, 340, 380, 110) + line(560, 395, 940, 395, 'k', { sw: 1 }) +
        trace(560, 345, 380, 100, u => 0.9 * Math.exp(-(((u - 0.35) / 0.07) ** 2)) - 0.9 * Math.exp(-(((u - 0.65) / 0.07) ** 2))) +
        t(655, 365, 'passes A', { a: 'end', s: 12, c: 'a' }) + t(845, 448, 'passes B', { s: 12, c: 'a' }) + t(750, 478, 'steady warmth on both: they cancel', { a: 'middle', s: 14, c: 'd' })) +
      frag(4, t(750, 510, 'a pyroelectric crystal: charge appears when its temperature changes', { a: 'middle', s: 14, c: 'i', w: 600 })) });

  add({ s: 2, d: 35, ti: 'Ultrasonic: timing an echo', b: '3.3.2',
    tech: 'An amber ultrasonic module on the left, a grey wall on the right. Step 1: amber ping arcs leave the module, an arrow along the top, "ping". Step 2: a dashed arrow returns along the bottom, "echo". Step 3: a timer card "5.8 ms" between them. Step 4: the formula block under it, mono: distance = speed of sound × time ÷ 2 / = 343 m/s × 0.0058 s ÷ 2 / ≈ 0.99 m, the last line green.',
    mo: ['An ultrasonic sensor: a speaker and a microphone.', 'It sends a ping.', 'The echo comes back.', 'The echo took 5.8 milliseconds.', 'Distance = speed × time ÷ 2: about 1 metre.'],
    vo: "An ultrasonic sensor works like a bat: a tiny speaker and a microphone. {s1} It sends a ping, too high for you to hear. {s2} The ping bounces off whatever is in front, and the echo comes back. {s3} Say the echo arrives after 5.8 milliseconds. {s4} Sound travels about 343 metres a second, and the time covers the trip there and back, so halve it. 343 times 0.0058, halved, is 0.99. The wall is about a metre away, and the sensor works just as well in the dark.",
    why: 'The one sensor worked with real numbers, chosen because the arithmetic is short and the "÷ 2" is a nice catch.',
    svg: () => hd('Ultrasonic: timing an echo') + sonar(140, 250) + t(140, 300, 'speaker · microphone', { a: 'middle', s: 13, c: 'd' }) + R_(860, 140, 30, 230, 'p', 0.2) + t(875, 395, 'wall', { a: 'middle', s: 14, c: 'd' }) +
      frag(1, [215, 245, 275].map(x => PA(`M${x} 222 Q${x + 18} 250 ${x} 278`, 'a', { sw: 2.5 })).join('') + arr(300, 205, 850, 205, 'a', { sw: 2.5 }) + t(575, 190, 'ping', { a: 'middle', s: 16, c: 'a', w: 700 })) +
      frag(2, arr(850, 290, 235, 290, 'a', { sw: 2.5, dash: 1 }) + t(575, 316, 'echo', { a: 'middle', s: 16, c: 'a', w: 700 })) +
      frag(3, box(500, 230, 150, 44, 'a', { l: '5.8 ms', ls: 22, lm: 1, fo: 0.15 })) +
      frag(4, fm(250, 390, 'distance = speed of sound × time ÷ 2', { s: 21 }) + fm(250, 425, '         = 343 m/s × 0.0058 s ÷ 2', { s: 21 }) + fm(250, 460, '         ≈ 0.99 m', { s: 21, c: 'g', w: 700 }) +
        t(560, 460, 'about a metre; works in the dark', { s: 16, c: 'g', w: 600 })) });

  add({ s: 2, d: 43, ti: 'Encoders and accelerometers', b: '3.3.5',
    tech: 'Split frame. Step 1, left: a lilac slotted disc on a motor shaft (20 slots), an amber light spot shining through one slot, "light through the slots". Step 2: an amber square-wave pulse train under it, with three lines: 20 slots → 20 pulses a turn · 5 pulses = a quarter turn, 90° · pulses per second → speed. Step 3, right: an amber MEMS accelerometer (a box, a mass between two springs), level, a grey gravity arrow down. Step 4: the same box swaps to tilted 25°, the mass slid towards the low end; caption: at rest it still feels gravity, so it knows its tilt.',
    mo: ['Two proprioceptive sensors.', 'An encoder: a slotted disc and a beam of light.', 'Count the pulses: angle; pulses per second: speed.', 'An accelerometer: a mass on springs.', 'Tilt it: gravity moves the mass.'],
    vo: "Two sensors a robot uses on itself. {s1} A rotary encoder is a slotted disc on a motor shaft, with a beam of light shining through. {s2} As it turns, the slots chop the light into pulses. With 20 slots, 5 pulses is a quarter turn, 90 degrees, and pulses per second give the speed. {s3} An accelerometer is a tiny mass on springs inside a chip. Speed up, and the mass lags behind. {s4} It also feels gravity. Sitting still, it reads one g, straight down. Tilt it, and that pull moves to another axis, which is how a robot, or a phone, knows which way is up.",
    why: 'The two proprioceptive sensors that come back whenever a robot measures its own motion. The accelerometer is described as measuring acceleration, gravity included, which is the accurate version.',
    svg: () => hd('Encoders and accelerometers') + line(500, 90, 500, 480, 'k') +
      frag(1, t(40, 110, 'rotary encoder', { s: 18, c: 'a', w: 700 }) + C_(200, 225, 80, 'v', 0.25, { sw: 2.5 }) +
        Array.from({ length: 20 }, (_, i) => { const a = i * Math.PI / 10; return line(200 + 56 * Math.cos(a), 225 + 56 * Math.sin(a), 200 + 72 * Math.cos(a), 225 + 72 * Math.sin(a), '#16181d', { sw: 6 }); }).join('') +
        C_(200, 225, 12, 'v', 0.6) + C_(200, 161, 11, 'a', 0.5, { sw: 0 }) + C_(200, 161, 4, 'a', 1, { sw: 0 }) + line(211, 158, 300, 130, 'a', { sw: 1.5 }) + t(305, 134, 'light through the slots', { s: 13, c: 'a' })) +
      frag(2, trace(60, 330, 380, 50, u => (Math.floor(u * 20) % 2 ? -0.9 : 0.9), 'a', { n: 1000 }) +
        t(60, 418, '20 slots → 20 pulses a turn', { s: 15, w: 600 }) + t(60, 443, '5 pulses = a quarter turn = 90°', { s: 15, w: 600 }) + t(60, 468, 'pulses per second → speed', { s: 15, w: 600 })) +
      frag(3, t(540, 110, 'accelerometer (MEMS)', { s: 18, c: 'a', w: 700 }) +
        fragOut(4, R_(620, 190, 200, 110, 'a', 0.06, { rx: 8 }) + spring(620, 695, 245) + spring(745, 820, 245) + R_(695, 220, 50, 50, 'a', 0.45) + arr(720, 280, 720, 350, 'p', { sw: 2.5 }) + t(732, 340, 'gravity', { s: 13, c: 'p' }))) +
      frag(4, `<g transform="rotate(-25 720 245)">` + R_(620, 190, 200, 110, 'a', 0.06, { rx: 8 }) + spring(620, 680, 245) + spring(730, 820, 245) + R_(680, 220, 50, 50, 'a', 0.45) + `</g>` +
        arr(712, 270, 712, 350, 'p', { sw: 2.5 }) + t(724, 340, 'gravity', { s: 13, c: 'p' }) +
        t(730, 405, 'at rest it still feels gravity,', { a: 'middle', s: 15, w: 600 }) + t(730, 428, 'so it knows its tilt', { a: 'middle', s: 15, w: 600 })) });

  add({ s: 2, d: 44, ti: 'A sensor for almost everything', b: '3.3.x',
    tech: 'A 4 × 3 grid of amber tiles, each a sensor name with a one-line principle, a row per step. Row 1 (touch and feel): touch · pressure · temperature · colour. Row 2 (where and what): GPS · compass · sound · water flow. Row 3 (the air and the body): rain · gas · faces · biosensor.',
    mo: ['A sensor for almost anything.', 'Touch, pressure, temperature, colour.', 'Position, heading, sound, flow.', 'Rain, gas, faces, and the body itself.'],
    vo: "There's a sensor for almost anything. {s1} Touch sensors feel a finger's capacitance. Pressure sensors change resistance when squeezed. A temperature chip's voltage rises ten millivolts per degree. Colour sensors measure red, green and blue separately. {s2} GPS times signals from satellites. A magnetic sensor measures the Earth's field, so it works as a compass. A microphone and amplifier pick up sound. A flow sensor counts one pulse per turn of a little rotor. {s3} A rain sensor notices water bridging its tracks. A gas sensor's heated element changes resistance in certain gases. A camera module can read faces. And a biosensor uses a biological layer that reacts to one particular substance.",
    why: 'A fast montage: twelve sensors, one honest line each, in three groups so it is not one long list.',
    svg: () => hd('A sensor for almost everything') +
      [[['touch', 'a finger changes the', 'capacitance'], ['pressure', 'squeeze it: the', 'resistance changes'], ['temperature', 'a chip: 10 mV', 'per degree'], ['colour', 'red, green and blue', 'measured separately']],
       [['GPS', 'times signals from', 'satellites'], ['compass', 'measures the Earth’s', 'magnetic field'], ['sound', 'a microphone and', 'an amplifier'], ['water flow', 'a rotor: one pulse', 'per turn']],
       [['rain', 'water bridges the', 'tracks'], ['gas', 'a heated element', 'reacts to gases'], ['faces', 'a camera module that', 'reads expressions'], ['biosensor', 'a biological layer', 'reacts to one substance']]]
        .map((row, r) => frag(r + 1, row.map(([a, b, c], i) => tile(30 + i * 237, 100 + r * 125, a, b, c)).join(''))).join('') });

  /* ============ S3 · Reading a spec sheet ============ */
  add({ s: 3, d: 41, ti: 'Accurate versus precise', b: '3.4',
    tech: 'Four dartboards in a row (slate rings, a green bullseye = the true value, amber shots). Step 1: board 1, tight cluster on the bullseye, "accurate and precise" ✓; board 2, tight cluster off to one side, "precise, not accurate". Step 2: board 3, shots scattered around the bullseye, "accurate, not precise"; board 4, scattered and off, "neither". Step 3: a numbers card under them: true 101.0 kPa; readings 100.2 · 100.3 · 100.2 kPa; precise: they agree within 0.1; not accurate: about 0.8 off, and that gap is the error.',
    mo: ['Two words that are easy to mix up.', 'Precise is not the same as accurate.', 'Scattered shots can still centre on the target.', 'In numbers: precise, but 0.8 kPa off.'],
    vo: "The first two words on a spec sheet are easy to mix up. Picture a dartboard with the true value in the middle. {s1} Accuracy is how close readings land to the truth. Precision is how close they land to each other. A tight cluster in the wrong place is precise, but not accurate. {s2} Scattered readings centred on the truth are accurate on average, but not precise. {s3} In numbers: the true pressure is 101.0 kilopascals, and a sensor reads 100.2, 100.3, 100.2. They agree within a tenth, so it's precise. But they're about 0.8 off, and that gap is called the error.",
    why: 'The dartboard makes the difference visible; the numbers card ties it to an actual reading and names "error" correctly.',
    svg: () => hd('Accurate versus precise') +
      frag(1, board(130, 210, [[3, -4], [-5, 2], [2, 5], [-2, -3]]) + t(130, 315, 'accurate and precise', { a: 'middle', s: 15, w: 600 }) + check(130, 345) +
        board(370, 210, [[30, -28], [35, -24], [27, -22], [33, -31]]) + t(370, 315, 'precise, not accurate', { a: 'middle', s: 15, w: 600 })) +
      frag(2, board(610, 210, [[30, 10], [-28, 18], [5, -35], [-12, -22], [8, 32]]) + t(610, 315, 'accurate, not precise', { a: 'middle', s: 15, w: 600 }) +
        board(850, 210, [[40, -10], [15, -45], [52, 20], [-5, -30]]) + t(850, 315, 'neither', { a: 'middle', s: 15, w: 600 })) +
      frag(3, box(120, 370, 760, 140, 'a', { fo: 0.05 }) + t(145, 402, 'true pressure', { s: 15, c: 'd' }) + fm(330, 402, '101.0 kPa', { s: 18, c: 'g' }) +
        t(145, 432, 'readings', { s: 15, c: 'd' }) + fm(330, 432, '100.2 · 100.3 · 100.2 kPa', { s: 18, c: 'a' }) +
        t(145, 470, 'precise: they agree within 0.1', { s: 16, w: 600 }) + t(145, 495, 'not accurate: about 0.8 off, and that gap is the {r|error}', { s: 16, w: 600 })) });

  const T = tmap(80, 110, 480, 320);
  const fsens = u => Math.min(0.95 * u + 0.05 * Math.sin(3 * Math.PI * u), 0.74);
  add({ s: 3, d: 38, ti: 'One curve, five numbers', b: '3.4',
    tech: 'An input–output plot: a dashed green ideal straight line and the amber real response, slightly wavy, flattening at the top. A term list builds on the right, one per step, each linked to a mark on the curve: (1) a rise/run triangle, "sensitivity"; (2) a red bracket at the widest gap from the line, "linearity"; (3) an inset magnifier showing the curve as tiny stairs, "resolution"; (4) a red label on the flat top, "saturation"; (5) a bracket under the input axis up to where it flattens, "range".',
    mo: ['Input along the bottom, output up the side.', 'Sensitivity: the slope.', 'Linearity: the largest gap from the straight line.', 'Resolution: the smallest step it can see.', 'Saturation: the flat top.', 'Range: the inputs it is built for.'],
    vo: "Most of the rest fits on one curve: input along the bottom, output up the side. An ideal sensor draws a straight line. {s1} Its slope is the sensitivity: how much the output moves per step of input. {s2} Real sensors wobble around the line; the biggest gap is the linearity. {s3} Zoom in and the curve is a staircase. The smallest step it can tell apart is the resolution. {s4} Push too far and the output stops changing, pinned at the top: saturation. {s5} And the stretch of inputs it's built to measure is its range.",
    why: 'Five spec-sheet words become five marks on one picture, which is easier to keep than five definitions.',
    svg: () => hd('One curve, five numbers') + tplot(80, 110, 480, 320, { xl: 'input', yl: 'output' }) +
      pl([T(0, 0), T(1, 0.95)], 'g', { sw: 1.8, dash: 1 }) + pl(samp(u => T(u, fsens(u)), 0, 1, 120), 'a', { sw: 3 }) +
      frag(1, pl([T(0.2, fsens(0.2)), T(0.4, fsens(0.2)), T(0.4, fsens(0.4))], 'c', { sw: 2 }) + t(600, 150, 'sensitivity', { s: 19, c: 'a', w: 700 }) + t(600, 172, 'the slope: output change per unit input', { s: 14, c: 'd' })) +
      frag(2, line(T(0.5, 0)[0] + 6, T(0.5, 0.475)[1], T(0.5, 0)[0] + 6, T(0.5, fsens(0.5))[1], 'r', { sw: 3 }) + t(600, 220, 'linearity', { s: 19, c: 'a', w: 700 }) + t(600, 242, 'the largest gap from the ideal line', { s: 14, c: 'd' })) +
      frag(3, line(T(0.25, fsens(0.25))[0], T(0.25, fsens(0.25))[1], 380, 345, 'd', { dash: 1, sw: 1.4 }) + C_(T(0.25, fsens(0.25))[0], T(0.25, fsens(0.25))[1], 10, 'd', 0, { fill: 'none', sw: 1.5 }) +
        R_(380, 320, 160, 90, 's', 0.06, { rx: 8 }) + PA('M395 395 h25 v-14 h25 v-14 h25 v-14 h25 v-14 h25 v-14', 'a', { sw: 2.5 }) + t(460, 404, 'one step', { a: 'middle', s: 11, c: 'd' }) +
        t(600, 290, 'resolution', { s: 19, c: 'a', w: 700 }) + t(600, 312, 'the smallest change it can detect', { s: 14, c: 'd' })) +
      frag(4, t(T(0.9, 0.74)[0], T(0.9, 0.74)[1] + 24, 'flat top', { a: 'middle', s: 14, c: 'r', w: 700 }) + t(600, 360, 'saturation', { s: 19, c: 'a', w: 700 }) + t(600, 382, 'past the top, the output stops changing', { s: 14, c: 'd' })) +
      frag(5, PA(`M${T(0, 0)[0]} 452 v8 H${T(0.78, 0)[0]} v-8`, 'g', { sw: 2.5 }) + t((T(0, 0)[0] + T(0.78, 0)[0]) / 2, 482, 'range (of inputs)', { a: 'middle', s: 14, c: 'g', w: 700 }) +
        t(600, 430, 'range', { s: 19, c: 'a', w: 700 }) + t(600, 452, 'the inputs it is built to measure', { s: 14, c: 'd' })) });

  const T2 = tmap(80, 140, 440, 260);
  const resp = u => (u < 0.15 ? 0 : 0.85 * (1 - Math.exp(-(u - 0.15) / 0.12)));
  add({ s: 3, d: 29, ti: 'How fast, and how repeatable', b: '3.4',
    tech: 'Left: a time plot. Step 1: a green step input jumps up at t = 0.15. Step 2: the amber output curves up after it, lagging. Step 3: a dashed line at 95% of the final value and a bracket along the time axis from the step to where the output crosses it, "response time". Step 4, right: two cards: "repeatability: same sensor, same conditions, again and again" and "reproducibility: changed conditions: another instrument, operator or lab".',
    mo: ['Change the input suddenly.', 'The input jumps.', 'The output takes time to follow.', 'Response time: until it reaches 95% of the final value.', 'Repeatability and reproducibility.'],
    vo: "Two more. Suppose the input changes all at once. {s1} The temperature jumps. {s2} The output doesn't jump with it; it creeps up and settles. {s3} The time to get 95 percent of the way is the response time. A slow sensor reports the world as it was a moment ago. {s4} Repeatability asks: same sensor, same conditions, again and again, same answer? Reproducibility asks the same with a different instrument, person or lab.",
    why: 'Response time is the one spec that matters most once the sensor is inside a control loop; the two "re-" words are paired so the difference is clear.',
    svg: () => hd('How fast, and how repeatable') + tplot(80, 140, 440, 260, { xl: 'time' }) +
      frag(1, pl([T2(0, 0), T2(0.15, 0), T2(0.15, 0.85), T2(1, 0.85)], 'g', { sw: 2.5 }) + t(T2(0.15, 0.85)[0] - 8, T2(0.15, 0.85)[1] - 10, 'input', { s: 14, c: 'g', w: 700 })) +
      frag(2, pl(samp(u => T2(u, resp(u)), 0, 1, 100), 'a', { sw: 3 }) + t(200, 283, 'output', { s: 14, c: 'a', w: 700 })) +
      frag(3, pl([T2(0, 0.8075), T2(1, 0.8075)], 'd', { sw: 1.4, dash: 1 }) + t(T2(1, 0.8075)[0], T2(1, 0.8075)[1] + 18, '95%', { a: 'end', s: 13, c: 'd' }) +
        line(T2(0.51, 0)[0], T2(0.51, 0)[1], T2(0.51, 0.8075)[0], T2(0.51, 0.8075)[1], 'd', { sw: 1.4, dash: 1 }) +
        PA(`M${T2(0.15, 0)[0]} 418 v8 H${T2(0.51, 0)[0]} v-8`, 'a', { sw: 2.5 }) + t((T2(0.15, 0)[0] + T2(0.51, 0)[0]) / 2, 448, 'response time', { a: 'middle', s: 14, c: 'a', w: 700 })) +
      frag(4, card(580, 150, 380, 110, 'repeatability', ['same sensor, same conditions,', 'again and again: same answer?'], 'a', { sans: 1, bs: 15, ts: 18, lh: 24 }) +
        card(580, 290, 380, 110, 'reproducibility', ['changed conditions: another instrument,', 'operator or lab: same answer?'], 'a', { sans: 1, bs: 15, ts: 18, lh: 24 })) });

  /* ============ S4 · Actuators: the muscles ============ */
  add({ s: 4, d: 29, ti: 'Actuators: the muscles', b: '3.5',
    tech: 'Top row: three energy pills (electric blue, compressed air slate, pressurised oil gold) → arrow → a lilac "actuator" box → arrow → "force or torque". Step 1: two family cards below: left "rotary" with a motor and spin arrow, "rated by torque and speed", "AC · DC · servo · stepper"; right "linear" with a piston, "rated by stroke, force and speed", "lead screws · solenoids · muscle wire · cylinders". Step 2: under them, a row of small transmission icons (two meshing gears) and the line "directly, or through gears, chains, belts, cables or screws".',
    mo: ['Energy in, force or torque out.', 'Two families: rotary and linear.', 'Joined to the joint directly, or through a transmission.'],
    vo: "Now the muscles. An actuator turns energy, electrical, compressed air or oil under pressure, into a force, or a turning force, a torque. {s1} Rotary actuators turn, and are rated by torque and speed. Linear ones push and pull, and are rated by stroke, how far they travel, plus force and speed. {s2} They drive a joint directly, or through gears, chains, belts, cables or screws, which trade speed for force.",
    why: 'Sorts every actuator that follows into one of two families, with the number that rates each.',
    svg: () => hd('Actuators: the muscles') +
      [['electric', 'b'], ['compressed air', 's'], ['pressurised oil', 'l']].map(([l, c], i) => pill(40, 90 + i * 44, l, c, { s: 15, w: 160 })).join('') +
      arr(210, 150, 290, 150, 'd', { sw: 3 }) + box(295, 115, 170, 70, 'v', { l: 'actuator', ls: 22 }) + arr(470, 150, 550, 150, 'd', { sw: 3 }) + pill(555, 134, 'force or torque', 'v', { s: 16 }) +
      frag(1, box(40, 230, 440, 170, 'v', { fo: 0.05 }) + t(60, 260, 'rotary', { s: 20, c: 'v', w: 800 }) + motor(120, 330, { r: 30, dir: 1 }) +
        t(200, 312, 'rated by torque and speed', { s: 16, w: 600 }) + t(200, 342, 'AC · DC · servo · stepper', { s: 15, c: 'd' }) +
        box(520, 230, 440, 170, 'v', { fo: 0.05 }) + t(540, 260, 'linear', { s: 20, c: 'v', w: 800 }) + piston(545, 300, 120, 44, 30) + arr(705, 322, 745, 322, 'v', { sw: 2 }) +
        t(765, 312, 'rated by stroke,', { s: 16, w: 600 }) + t(765, 334, 'force and speed', { s: 16, w: 600 }) + t(545, 385, 'lead screws · solenoids · muscle wire · cylinders', { s: 14, c: 'd' })) +
      frag(2, gear(80, 460, 26) + gear(121, 460, 17) + t(160, 467, 'directly, or through gears, chains, belts, cables or screws', { s: 17, w: 600 })) });

  add({ s: 4, d: 41, ti: 'The electric motor', b: '3.7.2',
    tech: 'Split frame. Left, DC: two grey magnet blocks N and S, dashed field lines between with arrows (N → S). Step 1: a blue wire cross-section ⊙ (current out of the screen) in the field, a lilac arrow up, "push". Step 2: the wire swaps to ⊗ (current into the screen) and the arrow points down, "flip the current: the push flips". Step 3, right, AC: a lilac stator ring with six coils, a rotor inside, a blue curved arrow running round the ring ("the field rotates") and the rotor following.',
    mo: ['Put a wire carrying current in a magnetic field.', 'It feels a push.', 'Reverse the current: the push reverses.', 'An AC motor: a rotating field drags the rotor round.'],
    vo: "The workhorse is the electric motor. {s1} A wire carrying current through a magnetic field feels a push, sideways to both: the Lorentz force. Wind the wire into a loop on a shaft, and one side is pushed up while the other is pushed down, so it turns. {s2} Reverse the current and the push reverses: the motor turns the other way. That's a DC motor, which drives most small robots' wheels. {s3} An AC motor's fixed coils make a field that rotates. It induces currents in the rotor, which gets dragged round after it. These induction motors are the tough workhorses of factories.",
    why: 'Shows the motor effect correctly (a force on a current in a field), and separates it from induction, which is how the AC motor works.',
    svg: () => hd('The electric motor') + line(500, 90, 500, 470, 'k') +
      t(270, 110, 'DC motor', { a: 'middle', s: 18, c: 'v', w: 700 }) + R_(60, 160, 70, 190, 'p', 0.15) + t(95, 262, 'N', { a: 'middle', s: 26, c: 'p', w: 800 }) +
      R_(410, 160, 70, 190, 'p', 0.15) + t(445, 262, 'S', { a: 'middle', s: 26, c: 'p', w: 800 }) +
      [195, 255, 315].map(y => arr(140, y, 400, y, 'd', { sw: 1.4, dash: 1, h: 8 })).join('') + t(95, 375, 'magnetic field', { a: 'middle', s: 13, c: 'd' }) +
      frag(1, fragOut(2, C_(270, 255, 22, 'b', 0.25) + C_(270, 255, 5, 'b', 1, { sw: 0 }) + arr(270, 228, 270, 150, 'v', { sw: 4, h: 14 }) + t(285, 165, 'push', { s: 16, c: 'v', w: 700 }))) +
      frag(2, C_(270, 255, 22, 'b', 0.25) + line(256, 241, 284, 269, 'b', { sw: 3 }) + line(284, 241, 256, 269, 'b', { sw: 3 }) + arr(270, 282, 270, 360, 'v', { sw: 4, h: 14 }) +
        t(270, 420, 'flip the current: the push flips', { a: 'middle', s: 16, w: 600 })) +
      frag(3, t(740, 110, 'AC induction motor', { a: 'middle', s: 18, c: 'v', w: 700 }) + C_(740, 270, 120, 'v', 0.05, { sw: 2.5 }) +
        [0, 60, 120, 180, 240, 300].map(a => R_(740 + 98 * Math.cos(rad(a)) - 14, 270 - 98 * Math.sin(rad(a)) - 14, 28, 28, 'v', 0.3, { rx: 5 })).join('') +
        C_(740, 270, 55, 'v', 0.2) + PA('M857 202 A135 135 0 0 1 857 338', 'b', { sw: 3 }) + arr(862, 330, 855, 340, 'b', { sw: 0.1, h: 12 }) + t(888, 262, 'the field\nrotates', { s: 13, c: 'b' }) +
        PA('M770 245 A40 40 0 0 1 770 295', 'v', { sw: 2.5 }) + arr(774, 288, 768, 297, 'v', { sw: 0.1, h: 10 }) +
        t(740, 420, 'it drags the rotor round after it', { a: 'middle', s: 16, w: 600 })) });

  add({ s: 4, d: 29, ti: 'The stepper motor', b: '3.7.4',
    tech: 'Four lilac stepper end-views in a row (four stator coils, a magnet rotor arrow). In each, a different coil glows amber and the rotor points at it: top, right, bottom, left, with grey arrows between. The first is there from the start; steps 1–3 add the others. Step 4: two caption lines: real steppers: 200 steps a turn, 1.8° each · count the steps and you know the angle.',
    mo: ['Energise one coil: the rotor lines up.', 'Next coil: one step.', 'And the next.', 'And the next.', 'Count the steps, know the angle.'],
    vo: "A stepper motor moves in fixed clicks. Switch one coil on and the magnet rotor lines up with it. {s1} Switch on the next, and the rotor follows: one step. {s2} And again. {s3} And again. {s4} Real steppers have many more steps, often 200 a turn, 1.8 degrees each. Count the steps you've sent and you know the angle without measuring it, as long as it never slips. That's why they run 3D printers.",
    why: 'Shows a stepper as a sequence the viewer can count, which is exactly how it is driven.',
    svg: () => hd('The stepper motor') +
      [[90, 0], [0, 1], [270, 2], [180, 3]].map(([rot, lit], i) => {
        const x = 140 + i * 240;
        const body = stepper(x, 250, rot, { lit, r: 70 }) + t(x, 350, `coil ${i + 1} on`, { a: 'middle', s: 15, c: 'a', w: 600 }) + (i ? arr(x - 160, 250, x - 82, 250, 'd', { sw: 2.5 }) : '');
        return i ? frag(i, body) : body;
      }).join('') +
      frag(4, t(500, 420, 'real steppers: 200 steps a turn, 1.8° each', { a: 'middle', s: 20, w: 700 }) + t(500, 455, 'count the steps and you know the angle', { a: 'middle', s: 18, c: 'g', w: 600 })) });

  add({ s: 4, d: 42, ti: 'The servo: a loop in a box', b: '3.7.3',
    tech: 'Left: a lilac hobby servo box with its output horn and three wires (signal blue, + red, − grey). Step 1: it swaps to the cut-away: motor, two gears, an amber potentiometer and a blue driver board. Step 2, right: three pulse rows with a pulse every 20 ms: ≈1 ms → one end, 1.5 ms → middle, ≈2 ms → other end, each with a small dial showing the horn angle. Step 3, bottom: a small loop: pot (amber) → driver (blue) → motor (lilac) with a green feedback arrow over the top, "the angle it reached", and the caption "a whole robot loop, in a box".',
    mo: ['A servo: three wires and a horn.', 'Inside: motor, gears, a potentiometer, a driver.', 'The pulse width sets the angle.', 'A whole robot loop, in a box.'],
    vo: "A servo is a small box with three wires: power, ground and signal. {s1} Inside: a DC motor, gears, a driver circuit, and a potentiometer on the output that measures its angle. {s2} You command it with a pulse every 20 milliseconds. About one millisecond sends it to one end, one and a half to the middle, about two to the other end. {s3} The driver compares the angle you asked for with the angle it reads, and runs the motor until they match. Push it, and it pushes back. A sensor, a controller and an actuator in one box: a robot loop in miniature.",
    why: 'The servo is the clearest closed loop most viewers will ever hold; it previews feedback without any maths. Pulse-width control and the potentiometer are the accurate details.',
    svg: () => hd('The servo: a loop in a box') + fragOut(1, servo(140, 160, { w: 260, h: 160 })) + frag(1, servo(140, 160, { w: 260, h: 160, open: true })) +
      frag(2, t(520, 110, 'a pulse every 20 ms; its width sets the angle', { s: 15, c: 'b', w: 600 }) +
        [[14, '≈1 ms → one end', 180], [21, '1.5 ms → middle', 90], [28, '≈2 ms → other end', 0]].map(([w, l, ang], i) => {
          const y = 150 + i * 70;
          return PA(`M520 ${y + 30} H540 V${y} H${540 + w} V${y + 30} H700 V${y} H${700 + w} V${y + 30} H760`, 'b', { sw: 2.5 }) + t(780, y + 20, l, { s: 14, c: 'i' }) +
            C_(940, y + 15, 18, 'v', 0.1) + line(940, y + 15, 940 + 16 * Math.cos(rad(ang)), y + 15 - 16 * Math.sin(rad(ang)), 'v', { sw: 3.5 });
        }).join('')) +
      frag(3, loopD(140, 440, { k: 0.55, power: false, labels: ['pot', 'driver', 'motor'], back: 'g', backl: 'the angle it reached' }) +
        t(560, 460, 'a whole robot loop, in a box', { s: 22, c: 'g', w: 700 }) + t(560, 488, 'it holds the angle you ask for, even when pushed', { s: 15, c: 'd' })) });

  add({ s: 4, d: 38, ti: 'Straight-line motion', b: '3.7.5',
    tech: 'Step 1, top left: a paper ramp (a right triangle) → arrow "wrap it round a rod" → a lilac threaded rod. Step 2, bottom: a linear actuator: motor, a long screw, a lilac nut-and-rod block on the screw, a stroke bracket with arrows. Step 3: an amber linear potentiometer strip along the screw, a wiper on the nut, "position feedback". Step 4, top right: two small cards: solenoid (a coil pulls a plunger in) and muscle wire (shrinks when heated by a current).',
    mo: ['Straight-line motion.', 'A screw is a ramp, wrapped round a rod.', 'A motor turns the screw; the nut slides along.', 'A sensor along it reports the position.', 'Two more ways to push and pull.'],
    vo: "For straight-line motion, the common trick is a screw. {s1} A screw is a ramp wrapped round a rod. Turn it, and a nut on the thread slides along. {s2} So a linear actuator is a motor, gears and a long screw. The nut and its rod travel in and out, and how far is the stroke. {s3} A sliding sensor, a linear potentiometer, tells the controller where the rod is. {s4} Two smaller options: a solenoid, a coil that yanks a plunger in, and muscle wire, an alloy that shrinks when a current heats it.",
    why: 'The ramp picture makes the screw intuitive; feedback is added so the actuator fits the robot loop.',
    svg: () => hd('Straight-line motion') +
      frag(1, PA('M50 290 L250 290 L250 190 Z', 'p', { fill: 'p', fo: 0.1 }) + arr(272, 240, 332, 240, 'd', { sw: 2.5 }) + t(312, 274, 'wrap it round a rod', { a: 'middle', s: 13, c: 'd' }) +
        R_(340, 220, 200, 40, 'v', 0.15) + Array.from({ length: 12 }, (_, i) => line(348 + i * 16, 258, 360 + i * 16, 222, 'v', { sw: 2 })).join('')) +
      frag(2, motor(80, 420, { r: 26 }) + R_(124, 410, 30, 20, 'v', 0.3) + R_(155, 412, 650, 16, 'v', 0.15) + Array.from({ length: 40 }, (_, i) => line(160 + i * 16, 428, 168 + i * 16, 412, 'v', { sw: 1.5 })).join('') +
        R_(470, 395, 50, 50, 'v', 0.45) + R_(520, 410, 300, 20, 'v', 0.3, { rx: 6 }) +
        PA('M470 470 v8 H800 v-8', 'v', { sw: 2.5 }) + arr(560, 495, 470, 495, 'v', { sw: 2 }) + arr(710, 495, 800, 495, 'v', { sw: 2 }) + t(635, 500, 'stroke', { a: 'middle', s: 15, c: 'v', w: 700 })) +
      frag(3, R_(160, 370, 640, 12, 'a', 0.3, { rx: 6 }) + line(495, 382, 495, 395, 'a', { sw: 3 }) + C_(495, 376, 6, 'a', 1, { sw: 0 }) + t(830, 380, 'position feedback', { s: 14, c: 'a', w: 600 })) +
      frag(4, card(600, 100, 170, 160, 'solenoid', ['a coil pulls a', 'plunger in'], 'v', { sans: 1, bs: 14 }) +
        PA('M630 200 ' + [0, 1, 2, 3, 4].map(() => 'a8 16 0 1 1 14 0').join(' '), 'v', { sw: 2 }) + R_(700, 192, 50, 16, 'p', 0.3) + arr(730, 230, 690, 230, 'v', { sw: 2 }) +
        card(790, 100, 170, 160, 'muscle wire', ['shrinks when a', 'current heats it'], 'v', { sans: 1, bs: 14 }) + PA('M810 210 q15 -12 30 0 t30 0 t30 0 t30 0', 'v', { sw: 2.5 }) + heat(875, 245, 20)) });

  add({ s: 4, d: 32, ti: 'Air and oil', b: '3.7.6',
    tech: 'Two piston rows. Step 1, top: a cylinder full of slate "air", rod out against a grey load block; text right: compressed air · light, clean, fast · springy: air squashes · grippers, pick-and-place. Step 2, bottom: the same cylinder full of gold "oil": oil barely squashes · stiff and precise · the biggest forces · excavators, presses. Step 3: caption "both push in a straight line; add a crank and they turn".',
    mo: ['The same piston, two fluids.', 'Air: light, fast, springy.', 'Oil: stiff and enormously strong.', 'Straight-line or, with a crank, rotary.'],
    vo: "The same cylinder can run on two fluids. {s1} Pneumatic actuators use compressed air: light, clean and fast. But air squashes, so they're springy and hard to stop at an exact spot. Perfect for grippers that are just open or closed. {s2} Hydraulic actuators use oil under high pressure. Oil hardly squashes, so they're stiff and precise, with the biggest forces of any actuator: excavators, presses, the largest robots. {s3} Both push in a straight line; add a crank and they turn.",
    why: 'The same drawing twice, with only the fluid changed, makes the trade-off the whole point.',
    svg: () => hd('Air and oil') +
      frag(1, piston(60, 120, 280, 90, 60, { fluid: 's' }) + R_(420, 125, 70, 80, 'p', 0.2) + t(455, 172, 'load', { a: 'middle', s: 13, c: 'd' }) + t(185, 236, 'air', { a: 'middle', s: 15, c: 's', w: 700 }) +
        t(540, 140, 'compressed air (pneumatic)', { s: 19, c: 'v', w: 700 }) + t(540, 168, 'light, clean, fast', { s: 15 }) + t(540, 192, 'air squashes: springy, hard to stop exactly', { s: 15 }) + t(540, 216, 'grippers, pick-and-place', { s: 15, c: 'd' })) +
      frag(2, piston(60, 300, 280, 90, 60, { fluid: 'l' }) + R_(420, 305, 70, 80, 'p', 0.2) + t(455, 352, 'load', { a: 'middle', s: 13, c: 'd' }) + t(185, 416, 'oil', { a: 'middle', s: 15, c: 'l', w: 700 }) +
        t(540, 320, 'pressurised oil (hydraulic)', { s: 19, c: 'v', w: 700 }) + t(540, 348, 'oil barely squashes: stiff and precise', { s: 15 }) + t(540, 372, 'the biggest forces of any actuator', { s: 15 }) + t(540, 396, 'excavators, presses, the largest arms', { s: 15, c: 'd' })) +
      frag(3, t(500, 480, 'both push in a straight line; add a crank and they turn', { a: 'middle', s: 18, w: 600 })) });

  /* ============ S5 · The circuits between ============ */
  add({ s: 5, d: 28, ti: 'One battery, many voltages', b: '3.8.1',
    tech: 'Top: a row of grey source pills: mains · battery · fuel cell · solar. Left: a green battery "12 V". Steps 1–3: a rail fans out to the right each step: 12 V straight through → a lilac motor; a "5 V regulator" box → a blue microcontroller chip; a "3.3 V regulator" box → an amber sensor module.',
    mo: ['Power from a battery, the mains, a fuel cell or the sun.', '12 volts for the motors.', '5 volts for the controller.', '3.3 volts for the sensors.'],
    vo: "The power supply turns one source, the mains, a battery, a fuel cell or the sun, into the voltages each part needs. Take a 12-volt battery. {s1} The motors might take the full 12. {s2} A regulator makes a steady 5 volts for the controller, {s3} and another makes 3.3 for the sensors. Each rail must hold steady even when a motor suddenly gulps current, or the controller can reset mid-move.",
    why: 'Shows the power box that the loop picture always draws underneath, as one battery fanning out.',
    svg: () => hd('One battery, many voltages') + ['mains', 'battery', 'fuel cell', 'solar'].map((l, i) => pill(400 + i * 125, 30, l, 'p', { s: 14, w: 110 })).join('') +
      battery(60, 262, { l: '12 V battery', c: 'g' }) + line(150, 280, 200, 280, 'g', { sw: 3 }) +
      frag(1, PA('M200 280 V160 H560', 'g', { sw: 3 }) + t(380, 150, '12 V, straight through', { a: 'middle', s: 14, c: 'g', w: 600 }) + motor(640, 160, { r: 28, l: 'motors' })) +
      frag(2, line(200, 280, 300, 280, 'g', { sw: 3 }) + box(305, 255, 170, 50, 'g', { l: '5 V regulator', ls: 15, fo: 0.08 }) + arr(480, 280, 580, 280, 'g', { sw: 3 }) + chip(590, 250, 120, 60, { l: 'controller', ls: 14 })) +
      frag(3, PA('M200 280 V400 H300', 'g', { sw: 3 }) + box(305, 375, 170, 50, 'g', { l: '3.3 V regulator', ls: 15, fo: 0.08 }) + arr(480, 400, 580, 400, 'g', { sw: 3 }) + sonar(650, 400) + t(650, 445, 'sensors', { a: 'middle', s: 13, c: 'd', w: 600 })) });

  add({ s: 5, d: 32, ti: 'The H-bridge', b: '3.8.2',
    tech: 'The H-bridge: a red +V rail on top, a grey GND rail below, two legs with two switches each (S1 top-left, S2 bottom-left, S3 top-right, S4 bottom-right), a lilac motor across the middle. Starts all open. Step 1: S1 and S4 close (amber), an amber dashed current path runs left → right through the motor, which spins one way; caption on the right. Step 2: swaps to S3 and S2 closed, the current runs right → left, the motor spins the other way. Step 3: swaps to S1 and S2 closed, a red dashed path straight down the left leg, "short circuit!", and a red card "never: shoot-through".',
    mo: ['Four switches in an H, a motor in the middle.', 'S1 and S4: current left to right, it turns one way.', 'S3 and S2: right to left, it turns back.', 'Never S1 and S2: a short circuit.'],
    vo: "To drive a motor both ways, you need an H-bridge: four switches in an H, with the motor across the middle. {s1} Close top-left and bottom-right, and current flows through the motor from left to right. It turns one way. {s2} Close the other diagonal instead, and the current reverses, and so does the motor. {s3} Never close both switches on one side. That connects the supply straight to ground: a short circuit called shoot-through, which can destroy the switches instantly.",
    why: 'The H-bridge is easier to see than to describe; the shoot-through state is shown in red as the one to avoid.',
    svg: () => hd('The H-bridge') + fragOut(1, hbridge(330, 140, 'off')) + frag(1, fragOut(2, hbridge(330, 140, 'fwd'))) + frag(2, fragOut(3, hbridge(330, 140, 'rev'))) + frag(3, hbridge(330, 140, 'short')) +
      t(450, 420, 'four switches, a motor in the middle', { a: 'middle', s: 15, c: 'd' }) +
      frag(1, t(690, 170, 'S1 + S4: left → right', { s: 17, c: 'a', w: 700 }) + t(690, 194, 'turns one way', { s: 15 })) +
      frag(2, t(690, 250, 'S3 + S2: right → left', { s: 17, c: 'a', w: 700 }) + t(690, 274, 'turns the other way', { s: 15 })) +
      frag(3, box(680, 315, 290, 80, 'r', { fo: 0.1 }) + t(696, 345, 'never S1 + S2 (or S3 + S4)', { s: 16, c: 'r', w: 700 }) + t(696, 372, 'shoot-through: a short circuit', { s: 15 })) });

  add({ s: 5, d: 31, ti: 'Speed by switching: PWM', b: '3.8.2',
    tech: 'Three rows, each a blue square wave between 0 V and 12 V with a dashed green average line, and a lilac motor on the right with a spin arrow. Step 1: 25% duty → about 3 V average, slow. Step 2: 50% → 6 V. Step 3: 75% → 9 V, fast. Step 4: caption: switching thousands of times a second, the motor feels only the average; pulse-width modulation (PWM).',
    mo: ['Speed: switch the voltage on and off, fast.', 'On a quarter of the time: about 3 volts.', 'Half the time: 6 volts.', 'Three quarters: 9 volts.', 'Pulse-width modulation.'],
    vo: "For speed, the same switches flick on and off, very fast. {s1} On a quarter of the time, a 12-volt supply averages 3 volts, and the motor turns slowly. {s2} Half the time, 6 volts. {s3} Three quarters, 9 volts: fast. {s4} The switching is far too quick for the motor to follow, so it feels the average. This is pulse-width modulation, PWM. It wastes very little power, because each switch is always fully on or fully off.",
    why: 'PWM is how speed is actually controlled, and it sets up the register-level motor control a viewer will meet when programming a chip.',
    svg: () => hd('Speed by switching: PWM') +
      [[0.25, '25%', '≈ 3 V'], [0.5, '50%', '≈ 6 V'], [0.75, '75%', '≈ 9 V']].map(([dty, l, v], i) => {
        const y = 110 + i * 110;
        return frag(i + 1, t(40, y + 34, l, { s: 18, c: 'b', w: 700, m: 1 }) + pwm(110, y, 480, 56, dty, 8) + line(110, y + 56 - dty * 56, 590, y + 56 - dty * 56, 'g', { dash: 1, sw: 2 }) +
          t(610, y + 34, v, { s: 18, c: 'g', w: 700, m: 1 }) + motor(780, y + 28, { r: 24, dir: 1 }) + t(830, y + 34, ['slow', 'medium', 'fast'][i], { s: 15, c: 'd' }));
      }).join('') + t(110, 98, '12 V', { s: 12, c: 'd' }) +
      frag(4, t(500, 470, 'switching thousands of times a second, the motor feels only the average', { a: 'middle', s: 17, w: 600 }) + t(500, 500, 'pulse-width modulation (PWM)', { a: 'middle', s: 19, c: 'b', w: 700 })) });

  add({ s: 5, d: 23, ti: 'Small into big: the amplifier', b: '3.8.3',
    tech: 'Left: a grey microphone capsule with a tiny amber wiggle coming out ("a few thousandths of a volt"). Step 1: a blue amplifier triangle. Step 2: on its far side, a large amber wiggle, same shape, "big enough to read", → a blue controller chip. Step 3: underneath, a smaller card: "buffer: same voltage, more current".',
    mo: ['A microphone makes a tiny signal.', 'An amplifier.', 'Out comes the same shape, much bigger.', 'A buffer: the same voltage, with more current behind it.'],
    vo: "Last, the amplifier. A microphone's signal is a wiggle of a few thousandths of a volt. {s1} An amplifier {s2} makes a copy, the same shape but much bigger, big enough for the controller to read. {s3} Its cousin, the buffer, keeps the voltage the same but supplies more current, so a weak source can drive a hungry load.",
    why: 'A short last stop that completes the "circuits between" and explains why sensor signals are rarely wired straight in.',
    svg: () => hd('Small into big: the amplifier') + R_(50, 220, 50, 80, 'p', 0.2, { rx: 25 }) + line(75, 300, 75, 330, 'p', { sw: 3 }) + t(75, 355, 'microphone', { a: 'middle', s: 13, c: 'd' }) +
      trace(120, 245, 180, 30, u => 0.5 * Math.sin(u * 2 * Math.PI * 3) * Math.sin(u * Math.PI)) + t(210, 225, 'a few thousandths of a volt', { a: 'middle', s: 13, c: 'a' }) +
      frag(1, PA('M330 190 L330 330 L460 260 Z', 'b', { fill: 'b', fo: 0.12 }) + t(370, 266, 'amp', { s: 16, c: 'b', w: 700 }) + line(300, 260, 330, 260, 'd')) +
      frag(2, line(460, 260, 490, 260, 'd') + trace(500, 150, 260, 220, u => 0.9 * Math.sin(u * 2 * Math.PI * 3) * Math.sin(u * Math.PI)) + t(630, 400, 'big enough to read', { a: 'middle', s: 15, c: 'a', w: 600 }) +
        arr(770, 260, 820, 260, 'd', { sw: 2.5 }) + chip(830, 225, 110, 70, { l: 'controller', ls: 13 })) +
      frag(3, box(250, 440, 500, 56, 'b', { fo: 0.06 }) + t(270, 474, 'buffer:', { s: 17, c: 'b', w: 700 }) + t(345, 474, 'the same voltage, with more current behind it', { s: 16 })) });

  /* ============ S6 · Outro ============ */
  add({ s: 6, d: 31, ti: 'Recap', b: 'recap',
    tech: 'The robot loop across the top (sensor amber, controller blue, actuator lilac), wide. Step 1: under "sensor": a sonar module, an encoder disc and the words resistance · capacitance · inductance. Step 2: under "actuator": a motor, a stepper and a piston. Step 3: under "controller": a small H-bridge and the words power · H-bridge · PWM · amplifier. Step 4: the green takeaway banner.',
    mo: ['The loop, with two boxes opened.', 'Sensors: the world into voltages.', 'Actuators: voltages back into motion.', 'The circuits between.', 'In short.'],
    vo: "So: the robot loop, with two boxes opened. {s1} Sensors turn the world into voltages, mostly by letting it change a resistance, a capacitance or an inductance. {s2} Actuators turn power back into motion: motors spin, steppers click, pistons push, servos hold. {s3} In between, the power supply makes the voltages, the H-bridge sets direction, PWM sets speed, and amplifiers make small signals readable. {s4} Sensors turn the world into voltages, and actuators turn them back into motion.",
    why: 'Puts every part of the video back on the one diagram it started from.',
    svg: () => loopD(100, 70, { w: 200, gap: 100, power: false }) +
      frag(1, sonar(200, 210) + C_(200, 300, 34, 'v', 0.2) + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return line(200 + 22 * Math.cos(a), 300 + 22 * Math.sin(a), 200 + 31 * Math.cos(a), 300 + 31 * Math.sin(a), '#16181d', { sw: 5 }); }).join('') +
        t(200, 370, 'resistance · capacitance', { a: 'middle', s: 14, c: 'a' }) + t(200, 390, '· inductance', { a: 'middle', s: 14, c: 'a' })) +
      frag(2, motor(740, 210, { r: 24, dir: 1 }) + stepper(860, 210, 90, { r: 32, lit: 0 }) + piston(720, 290, 120, 40, 30) +
        t(800, 370, 'spin · click · push · hold', { a: 'middle', s: 14, c: 'v' })) +
      frag(3, g(hbridge(0, 0, 'fwd'), { x: 452, y: 190, k: 0.4 }) + t(500, 320, 'power · H-bridge', { a: 'middle', s: 14, c: 'b' }) + t(500, 340, 'PWM · amplifier', { a: 'middle', s: 14, c: 'b' })) +
      frag(4, banner('Sensors turn the world into voltages; actuators turn voltages back into motion.', { label: 'In short', y: 440 })) });

  add({ s: 6, d: 6, ti: 'Title card', b: 'end',
    tech: 'The hand-on-the-plate picture, faint, left of centre, and the loop. Step 1: the title in large type.',
    mo: ['A hand, a sensor, a muscle.', 'Senses and Muscles.'],
    vo: "Skin and muscle, {s1} or sensor and motor. The same loop, either way.",
    why: 'Closes on the opening image, now with its electronic name.',
    svg: () => g(handDown(500, 180) + R_(370, 274, 260, 18, 'r', 0.3, { rx: 6 }), { op: 0.3 }) + frag(1, t(500, 420, 'Senses and Muscles', { a: 'middle', s: 58, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
