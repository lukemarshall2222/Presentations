/* Storyboard data for "Closing the Loop" (From Chip to Grip, video 5 of 6): one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids (OUTLINE.md parts 6 (dynamics) and 7)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there)
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone.
   Response curves are simulated on the spot: one joint, 1 kg at 0.3 m (I = 0.09 kg m², viscous 1.0, gravity m g l = 2.94 N·m),
   target 90° from hanging; P 12 settles at 76°, P 60 rings and settles at 87°, PI (12, 30) reaches 90°, PID (12, 30, 0.8) settles smoothly. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, g, frag, fragOut, stamp, card, check, cross, banner, pl, samp, col,
    rover, arm, person, R_, C_, PA, rad, chip, motor, loopD, arm2, servo, gear, hand, sonar, tplot, tmap, trace } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What it takes to move', fam: 'ac' },
    { id: 'S2', name: 'The feedback loop', fam: 'em' },
    { id: 'S3', name: 'PID, one term at a time', fam: 'em' },
    { id: 'S4', name: 'Beyond PID', fam: 'em' },
    { id: 'S5', name: 'How to organise a robot’s mind', fam: 'em' },
    { id: 'S6', name: 'Senses and smarter control', fam: 'se' },
    { id: 'S7', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const DEG = Math.PI / 180;

  /* ---- the joint simulation ---- */
  const sim = (Kp, Ki, Kd, T = 2, dt = 0.0005) => {
    let th = 0, w = 0, ie = 0; const out = [];
    for (let k = 0; k <= T / dt; k++) {
      const e = Math.PI / 2 - th; ie += e * dt;
      const u = Kp * e + Ki * ie - Kd * w, a = (u - 1.0 * w - 2.94 * Math.sin(th)) / 0.09;
      w += a * dt; th += w * dt;
      if (k % 40 === 0) out.push([k * dt, th / DEG]);
    }
    return out;
  };
  const CURVES = { p: sim(12, 0, 0), p60: sim(60, 0, 0), pi: sim(12, 30, 0), pid: sim(12, 30, 0.8) };
  // a response plot at (x, y) w × h: time 0..2 s, angle 0..130°
  const rplot = (x, y, w, h) => {
    const M = (tt, a) => [x + tt / 2 * w, y + h - a / 130 * h];
    const ax = tplot(x, y, w, h, { xl: 'time (s)', yl: 'angle' }) + pl([M(0, 90), M(2, 90)], 'g', { sw: 1.8, dash: 1 }) + t(x + w + 4, M(0, 90)[1] + 5, '90°', { s: 13, c: 'g', w: 700 }) +
      [0.5, 1, 1.5].map(s => t(M(s, 0)[0], y + h + 18, String(s), { a: 'middle', s: 11, c: 'd' })).join('');
    return { M, ax, curve: (k, c, o = {}) => pl(CURVES[k].map(([tt, a]) => M(tt, a)), c, { sw: o.sw || 3, op: o.op }) };
  };
  // the joint, pendulum-style: pivot (x, y), length L px, angle th degrees from hanging straight down
  const joint = (x, y, L, th, o = {}) => {
    const ex = x + L * Math.sin(th * DEG), ey = y + L * Math.cos(th * DEG), c = o.c || 'v';
    return g(line(x, y, ex, ey, c, { sw: o.sw || 10 }) + C_(x, y, 10, c, 0.4) + C_(ex, ey, 18, c, 0.5) + (o.l ? t(ex, ey + 6, o.l, { a: 'middle', s: 12, w: 800 }) : ''), { op: o.op });
  };
  const target = (x, y, L) => line(x, y, x + L + 30, y, 'g', { dash: 1, sw: 2 }) + t(x + L + 36, y + 5, '90°', { s: 14, c: 'g', w: 700 });

  /* ============ S0 · Cold open ============ */
  const toaster = (x, y, c = 'p') => R_(x - 70, y - 50, 140, 90, c, 0.1, { rx: 18 }) + R_(x - 40, y - 62, 24, 14, c, 0.4, { rx: 3 }) + R_(x + 16, y - 62, 24, 14, c, 0.4, { rx: 3 }) + R_(x + 70, y - 20, 14, 8, c, 0.5, { rx: 2 });
  const toast = (x, y, shade) => R_(x - 30, y - 40, 60, 54, 'l', shade, { rx: 10 });
  add({ s: 0, d: 38, ti: 'Two ways to make toast', b: '7.hook',
    tech: 'Split frame. Left: a grey toaster with a dial clock "2:00"; step 1: a thick slice pops out pale, "thick bread: still pale" in red. Right: a grey toaster and a grey person watching it; step 2: a slice the right golden colour, "stop when it\'s golden" in green; a dashed loop arrow from the toast to the eye to the lever. Step 3: captions under each: open loop: no measuring · closed loop: it measures.',
    mo: ['Two toasters.', 'A timer: two minutes, whatever the bread.', 'A person watching: stop when it\'s golden.', 'Only the second one measures.'],
    vo: "Two ways to make toast. {s1} The first uses a timer: two minutes, no matter what. Put in thin bread and it's fine. Put in a thick slice and it comes out pale. {s2} The second has someone standing by, watching the colour, and popping it up when it's golden, whatever the bread. {s3} The difference is that the second one measures the result, and uses that to decide what to do. That idea, called feedback, is how robots move precisely. And before it, there's the question of how hard a robot has to push at all.",
    why: 'Open versus closed loop on something everyone has done, before any symbols.',
    svg: () => line(500, 90, 500, 470, 'k') + t(250, 105, 'a timer', { a: 'middle', s: 20, c: 'p', w: 700 }) + t(750, 105, 'someone watching', { a: 'middle', s: 20, c: 'p', w: 700 }) +
      toaster(250, 330) + C_(330, 220, 28, 'p', 0.08) + line(330, 220, 330, 200, 'p', { sw: 2.5 }) + line(330, 220, 345, 228, 'p', { sw: 2.5 }) + t(330, 270, '2:00', { a: 'middle', s: 15, c: 'p', m: 1 }) +
      toaster(720, 330) + person(870, 300, { k: 2 }) +
      frag(1, toast(250, 250, 0.15) + t(250, 420, 'thick bread: still pale', { a: 'middle', s: 17, c: 'r', w: 700 })) +
      frag(2, toast(720, 250, 0.6) + PA('M755 230 C800 200 840 200 862 240', 'g', { sw: 2.5, dash: 1 }) + PA('M855 300 C840 360 800 360 790 340', 'g', { sw: 2.5, dash: 1 }) + arr(796, 350, 790, 338, 'g', { sw: 0.1, h: 11 }) +
        t(750, 420, 'stop when it’s golden', { a: 'middle', s: 17, c: 'g', w: 700 })) +
      frag(3, t(250, 470, 'open loop: no measuring', { a: 'middle', s: 19, w: 700 }) + t(750, 470, 'closed loop: it measures', { a: 'middle', s: 19, w: 700 })) });

  add({ s: 0, d: 23, ti: 'Title and road map', b: '7.hook',
    tech: 'Title "Closing the Loop" large, centred, subtitle. Steps 1–4: four numbered rows: 1 what it takes to move (lilac), 2 feedback and PID (blue), 3 how to organise a robot\'s mind (blue), 4 senses and smarter control (amber).',
    mo: ['Closing the Loop.', 'What it takes to move.', 'Feedback, and PID.', 'How to organise a robot\'s mind.', 'Senses and smarter control.'],
    vo: "Here's the plan. {s1} First, what it takes to move an arm: the forces and torques. {s2} Then feedback, and the controller that runs most of the world's machines, called PID. {s3} Then, how to organise a robot's whole mind, from one loop to many. {s4} And finally, the senses a robot hand needs, and two ideas for smarter control.",
    why: 'Four stops; the long PID stretch sits in the middle where attention is best.',
    svg: () => t(500, 140, 'Closing the Loop', { a: 'middle', s: 60, w: 800 }) + t(500, 182, 'forces, feedback, PID and robot architectures', { a: 'middle', s: 20, c: 'd' }) +
      [['What it takes to move', 'v'], ['Feedback, and PID', 'b'], ['How to organise a robot’s mind', 'b'], ['Senses and smarter control', 'a']].map(([l, c], i) =>
        frag(i + 1, box(230, 215 + i * 68, 540, 52, c, { fo: 0.08 }) + t(262, 249 + i * 68, String(i + 1), { s: 22, c, w: 800 }) + t(300, 249 + i * 68, l, { s: 21, w: 600 }))).join('') });

  /* ============ S1 · What it takes to move ============ */
  add({ s: 1, d: 47, ti: 'One link: the pendulum', b: '6.5.pend',
    tech: 'Left: a lilac link on a pivot, held straight out horizontally, a 1 kg mass at 0.3 m; a grey gravity arrow "m g" down from the mass; a curved lilac torque arrow at the pivot "τ". The equation on the right: τ = m l² θ̈ + m g l sin θ (θ from hanging straight down). Step 1: "hold it still, straight out": θ̈ = 0, sin 90° = 1. Step 2: τ = m g l = 1 × 9.81 × 0.3 ≈ 2.94 N·m, green. Step 3: two bars: needed 2.94 N·m vs a small hobby servo, about 1 N·m (red: not enough).',
    mo: ['One link, one motor.', 'Hold it still, straight out.', 'About 2.94 newton-metres.', 'More than a small hobby servo can hold.'],
    vo: "Start with one link: a weight on a stick, driven by a motor at the pivot. The torque the motor needs has two parts. One part speeds the link up: mass times length squared times the angular acceleration. The other part fights gravity: m g l times the sine of the angle from hanging straight down. {s1} Say you just want to hold it still, sticking straight out. No acceleration, and the sine of 90 degrees is one. {s2} So the torque is m g l. For one kilogram at 30 centimetres, that's one times 9.81 times 0.3: about 2.94 newton-metres. {s3} That's more than a small hobby servo can hold. Just keeping an arm still takes real torque.",
    why: 'The one dynamics number worth remembering, sized against a real motor.',
    svg: () => hd('One link: the pendulum') + R_(110, 180, 40, 40, 'p', 0.2) + joint(150, 200, 230, 90, { l: '1 kg' }) + arr(380, 222, 380, 300, 'p', { sw: 3 }) + t(392, 290, 'm g', { s: 16, c: 'p', it: 1 }) +
      PA('M150 160 A40 40 0 0 1 190 200', 'v', { sw: 3 }) + arr(186, 186, 190, 200, 'v', { sw: 0.1, h: 11 }) + t(168, 150, 'τ', { s: 20, c: 'v', w: 700 }) +
      PA('M150 240 v10 H380 v-10', 'd', { sw: 1.5 }) + t(265, 270, 'l = 0.3 m', { a: 'middle', s: 14, c: 'd' }) +
      fm(470, 130, 'τ = m l² θ̈ + m g l sin θ', { s: 22 }) + t(470, 158, 'θ measured from hanging straight down', { s: 13, c: 'd' }) +
      frag(1, t(470, 210, 'hold it still, straight out:', { s: 17, w: 600 }) + fm(470, 245, 'θ̈ = 0,   sin 90° = 1', { s: 20, c: 'a' })) +
      frag(2, fm(470, 300, 'τ = m g l = 1 × 9.81 × 0.3', { s: 20 }) + fm(470, 335, '  ≈ 2.94 N·m', { s: 24, c: 'g', w: 700 })) +
      frag(3, R_(470, 390, 2.94 * 100, 30, 'v', 0.4) + t(480 + 2.94 * 100, 411, 'needed: 2.94 N·m', { s: 15, w: 600 }) +
        R_(470, 430, 1 * 100, 30, 'p', 0.3) + t(580, 451, 'a small hobby servo: about 1 N·m', { s: 15, c: 'r', w: 600 })) });

  add({ s: 1, d: 45, ti: 'From energy, in one line', b: '6.5.lag',
    tech: 'Four mono lines build: (1) T = ½ m l² θ̇² ("energy of motion") and U = −m g l cos θ ("energy of height"); (2) L = T − U; (3) the rule: d/dt (∂L/∂θ̇) − ∂L/∂θ = τ; (4) out comes m l² θ̈ + m g l sin θ = τ, green, the same equation as before.',
    mo: ['Where does that come from?', 'Energy of motion and energy of height.', 'Their difference: the Lagrangian.', 'One rule, applied once.', 'Out comes the equation.'],
    vo: "Where does that equation come from? One neat route goes through energy. {s1} The link's energy of motion is a half m l squared times its angular speed squared. Its energy of height, measured from the pivot, is minus m g l cos theta. {s2} Take the first minus the second: that's called the Lagrangian. {s3} There's one rule to apply to it: the rate of change of its slope with respect to speed, minus its slope with respect to angle, equals the torque. {s4} Do the two derivatives, and out comes exactly the torque equation: m l squared theta double-dot, plus m g l sin theta. The same bookkeeping works for a whole arm.",
    why: 'Shows the energy (Lagrange) route on the simplest case, so the full arm equation is not a mystery.',
    svg: () => hd('From energy, in one line') +
      frag(1, fm(80, 140, 'T = 1/2 m l² θ̇²', { s: 22 }) + t(520, 140, 'energy of motion', { s: 16, c: 'd' }) + fm(80, 185, 'U = −m g l cos θ', { s: 22 }) + t(520, 185, 'energy of height', { s: 16, c: 'd' })) +
      frag(2, fm(80, 250, 'L = T − U', { s: 24, c: 'c', w: 700 }) + t(520, 250, 'the Lagrangian', { s: 16, c: 'c' })) +
      frag(3, fm(80, 320, 'd/dt (∂L/∂θ̇) − ∂L/∂θ = τ', { s: 22 }) + t(520, 320, 'one rule', { s: 16, c: 'd' })) +
      frag(4, box(60, 370, 560, 70, 'g', { fo: 0.08 }) + fm(80, 415, 'm l² θ̈ + m g l sin θ = τ', { s: 26, c: 'g', w: 700 })) });

  const MT = (x, y, l) => t(x, y, l, { a: 'middle', s: 15, w: 700 });
  add({ s: 1, d: 40, ti: 'The whole arm', b: '6.5',
    tech: 'Top: the arm equation in mono, M(q) q̈ + C(q, q̇) q̇ + G(q) = τ, each term underlined in its own colour as its picture appears. Step 1, left panel (lilac): the two-link arm stretched out with a thick curved arrow at the shoulder, and folded with a thin one: "inertia changes as the arm folds". Step 2, middle panel (amber): the elbow swinging fast, the upper arm pushed sideways, "one joint flings the other". Step 3, right panel (grey): weights hanging from both links, "gravity". Step 4: τ underlined: the motor torques that pay for all three.',
    mo: ['For a whole arm, the same three ingredients.', 'M: inertia, which changes as the arm folds.', 'C: one joint\'s motion flinging the other.', 'G: gravity.', 'τ: the motor torques that pay for it all.'],
    vo: "For a whole arm, the equation looks like this, and it has the same ingredients. {s1} M is the inertia. It's not fixed: a stretched-out arm is much harder to swing at the shoulder than a folded one. {s2} C collects the forces that appear because things are already moving. Swing the elbow fast and it yanks the upper arm sideways. These are called the Coriolis and centripetal terms, and even a simple two-joint arm has them. {s3} G is gravity, pulling on every link. {s4} And tau is the column of motor torques that have to pay for all three at once.",
    why: 'Each term of the equation of motion gets its own picture, so the symbols map to something felt.',
    svg: () => hd('The whole arm') + fm(500, 110, 'M(q) q̈ + C(q, q̇) q̇ + G(q) = τ', { a: 'middle', s: 26 }) +
      frag(1, line(252, 122, 360, 122, 'v', { sw: 3 }) + box(30, 160, 300, 260, 'v', { fo: 0.04 }) + arm2(60, 240, 120, 110, 0, 0, { sw: 8 }) + t(180, 205, 'stretched: hard to swing', { a: 'middle', s: 13, c: 'v', w: 700 }) +
        arm2(90, 395, 120, 110, 70, -160, { sw: 8 }) + t(190, 340, 'folded: easy', { s: 13, c: 'v', w: 700 }) + MT(180, 440, 'inertia changes as it folds')) +
      frag(2, line(380, 122, 600, 122, 'a', { sw: 3 }) + box(350, 160, 300, 260, 'a', { fo: 0.04 }) + arm2(400, 360, 120, 100, 50, -60, { sw: 8 }) +
        PA('M560 230 a60 60 0 0 1 20 70', 'a', { sw: 3 }) + arr(578, 290, 580, 302, 'a', { sw: 0.1, h: 11 }) + arr(470, 280, 430, 250, 'r', { sw: 3 }) + MT(500, 440, 'one joint flings the other')) +
      frag(3, line(610, 122, 690, 122, 'p', { sw: 3 }) + box(670, 160, 300, 260, 'p', { fo: 0.04 }) + arm2(720, 330, 110, 100, 20, -20, { sw: 8 }) +
        [[775, 312], [880, 293]].map(([x, y]) => line(x, y, x, y + 50, 'p', { sw: 1.5 }) + R_(x - 12, y + 50, 24, 20, 'p', 0.4)).join('') + MT(820, 440, 'gravity on every link')) +
      frag(4, line(722, 122, 748, 122, 'g', { sw: 3 }) + t(500, 490, 'τ: the motor torques that pay for all three', { a: 'middle', s: 18, c: 'g', w: 700 })) });

  add({ s: 1, d: 35, ti: 'Two directions again', b: '6.5',
    tech: 'Left: a lilac "torques" card; right: a teal "motion" card (angle, speed, acceleration curves). Step 1: top arrow torques → motion, "forward dynamics: simulate", with q̈ = M⁻¹(τ − C q̇ − G). Step 2: bottom arrow motion → torques, "inverse dynamics: control, and sizing motors". Step 3: a small motor card with a check: "pick a motor that can deliver it".',
    mo: ['Torques on one side, motion on the other.', 'Forward: torques in, motion out. Simulation.', 'Inverse: the motion you want in, the torques it needs out.', 'Which is also how you choose the motors.'],
    vo: "Like kinematics, dynamics runs two ways. {s1} Forward dynamics: given the motor torques, how will the arm move? Solve the equation for the acceleration and step it forward in time. That's simulation: trying a robot out before it exists. {s2} Inverse dynamics: given the motion you want, what torques does it take? Plug the wanted angles, speeds and accelerations straight in. Controllers do this many times a second. {s3} And designers do it once, at the start, to choose motors, gears and bearings strong enough for the job.",
    why: 'Separates simulation from control with one picture, which matters for the control half of the video.',
    svg: () => hd('Two directions again') + box(40, 180, 260, 200, 'v', { fo: 0.05 }) + t(170, 215, 'torques', { a: 'middle', s: 20, c: 'v', w: 700 }) + fm(170, 290, 'τ₁, τ₂, …', { a: 'middle', s: 24 }) +
      box(700, 180, 260, 200, 'c', { fo: 0.05 }) + t(830, 215, 'motion', { a: 'middle', s: 20, c: 'c', w: 700 }) + trace(730, 240, 200, 50, u => Math.sin(u * 4) * 0.7, 'c') + trace(730, 300, 200, 50, u => Math.cos(u * 4) * 0.7, 'c', { op: 0.6 }) +
      frag(1, arr(310, 230, 690, 230, 'v', { sw: 3.5 }) + t(500, 212, 'forward dynamics: simulate', { a: 'middle', s: 17, w: 700 }) + fm(500, 262, 'q̈ = M⁻¹ (τ − C q̇ − G)', { a: 'middle', s: 17, c: 'd' })) +
      frag(2, arr(690, 340, 310, 340, 'c', { sw: 3.5 }) + t(500, 322, 'inverse dynamics: control', { a: 'middle', s: 17, w: 700 }) + t(500, 370, 'the motion you want → the torques it needs', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, motor(450, 460, { r: 24 }) + t(500, 467, 'and sizing the motors, gears and bearings', { s: 17, c: 'g', w: 700 })) });

  add({ s: 1, d: 37, ti: 'Two kinds of bookkeeping', b: '6.5.ne',
    tech: 'Split frame. Step 1, left "Lagrange: energy": the whole arm inside one dashed box with T and U totals, "keep the energy books for the whole arm", "good for analysis and designing controllers". Step 2, right "Newton–Euler: forces": the arm split into two links with force and torque arrows at the joint between them, "balance forces link by link, base out and back", "fast for computers". Step 3: caption: same answer, different route.',
    mo: ['Two ways to get the equation.', 'Lagrange: the energy of the whole arm.', 'Newton–Euler: forces, one link at a time.', 'Same answer.'],
    vo: "There are two classic ways to get those equations for a real arm. {s1} The Lagrange way keeps the energy books for the whole arm at once. Forces inside the joints never appear, and you get tidy formulas, which suits analysis and designing controllers. {s2} The Newton–Euler way treats each link separately, balancing the forces and torques on it, working out from the base and back again. It keeps the internal forces, and it's very fast for a computer to run. {s3} Both give the same answer. They're two routes up the same hill.",
    why: 'A one-frame comparison so both names are familiar, without the algebra.',
    svg: () => hd('Two kinds of bookkeeping') + line(500, 90, 500, 450, 'k') +
      frag(1, t(250, 110, 'Lagrange: energy', { a: 'middle', s: 20, c: 'v', w: 700 }) + R_(80, 140, 340, 200, 'v', 0.03, { dash: 1, rx: 12 }) + arm2(140, 300, 130, 110, 40, -30, { sw: 9 }) +
        t(330, 180, 'T, U', { s: 22, c: 'c', w: 700, m: 1 }) + t(250, 380, 'energy books for the whole arm', { a: 'middle', s: 15 }) + t(250, 404, 'tidy formulas: analysis, control design', { a: 'middle', s: 14, c: 'd' })) +
      frag(2, t(750, 110, 'Newton–Euler: forces', { a: 'middle', s: 20, c: 'v', w: 700 }) + arm2(570, 300, 130, 0.1, 40, 0, { sw: 9, nogrip: 1 }) + arm2(690, 200, 0.1, 110, 30, -30, { sw: 9, nobase: 1 }) +
        arr(670, 215, 640, 180, 'r', { sw: 2.5 }) + arr(700, 195, 730, 230, 'r', { sw: 2.5 }) + t(745, 250, 'f, n', { s: 18, c: 'r', w: 700, it: 1 }) +
        t(750, 380, 'balance each link, base out and back', { a: 'middle', s: 15 }) + t(750, 404, 'keeps inner forces; fast on a computer', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, t(500, 470, 'same answer, different route', { a: 'middle', s: 20, c: 'g', w: 700 })) });

  /* ============ S2 · The feedback loop ============ */
  const L8 = (s, c) => t(0, 0, s, { s: 22, c, w: 800, it: 1 });
  add({ s: 2, d: 47, ti: 'The loop, letter by letter', b: '7.3',
    tech: 'A feedback block diagram built in steps. Step 1: green "r" (reference) into a summing circle with a minus on the lower input; red "e = r − y" out of it. Step 2: a blue "controller" box, its output "u" (control signal). Step 3: a lilac "robot" box, output "x" (the true state), with a red "disturbances" arrow coming in from above. Step 4: an amber "sensors" box under the robot, its output "y" (the estimate) running back to the minus input. Step 5: caption: make e go to zero, so x follows r.',
    mo: ['Feedback, as a loop.', 'Where you want to be, r; the error, e = r − y.', 'The controller turns error into a command, u.', 'The robot moves; its true state is x. Disturbances push it around.', 'The sensors report y, an estimate of x, back to the start.', 'The job: drive the error to zero.'],
    vo: "Feedback, drawn properly, is a loop. {s1} It starts with where you want to be: the reference, r. Subtract where the sensors say you are, and you get the error, e. {s2} The controller turns that error into a command, u. {s3} The robot moves. Its true state, x, is its real position, speed and force. Things the controller didn't plan for, like friction, a heavier load or a bump, push it around. {s4} The sensors measure x, never quite exactly, and report an estimate, y. That goes back to the start, and the loop runs again. {s5} The whole job of control is to choose u so that the error shrinks to zero, and x follows r, despite everything.",
    why: 'Each letter appears with its meaning, so later frames can say "the error" without reintroducing it.',
    svg: () => hd('The loop, letter by letter') +
      frag(1, t(60, 216, 'r', { s: 26, c: 'g', w: 800, it: 1 }) + t(60, 245, 'reference', { s: 13, c: 'g' }) + arr(85, 208, 162, 208, 'g', { sw: 2.5 }) + C_(185, 208, 22, 'p', 0.08) +
        t(185, 216, '−', { a: 'middle', s: 22, c: 'r', w: 800 }) + t(173, 192, '+', { a: 'middle', s: 16, c: 'g', w: 800 }) + arr(208, 208, 290, 208, 'r', { sw: 2.5 }) +
        t(250, 196, 'e', { a: 'middle', s: 22, c: 'r', w: 800, it: 1 }) + t(250, 245, 'e = r − y', { a: 'middle', s: 14, c: 'r', m: 1 })) +
      frag(2, box(295, 175, 170, 66, 'b', { l: 'controller', ls: 19 }) + arr(470, 208, 555, 208, 'b', { sw: 2.5 }) + t(512, 196, 'u', { a: 'middle', s: 22, c: 'b', w: 800, it: 1 })) +
      frag(3, box(560, 175, 170, 66, 'v', { l: 'robot', ls: 19 }) + arr(735, 208, 900, 208, 'v', { sw: 2.5 }) + t(860, 196, 'x', { a: 'middle', s: 22, c: 'v', w: 800, it: 1 }) + t(860, 245, 'true state', { a: 'middle', s: 13, c: 'v' }) +
        arr(645, 110, 645, 170, 'r', { sw: 2.5 }) + t(645, 100, 'disturbances', { a: 'middle', s: 14, c: 'r', w: 700 })) +
      frag(4, line(800, 208, 800, 353, 'd', { sw: 2 }) + arr(800, 353, 735, 353, 'd', { sw: 2.5 }) + box(560, 320, 170, 66, 'a', { l: 'sensors', ls: 19 }) +
        PA('M555 353 H185 V234', 'a', { sw: 2.5 }) + arr(185, 260, 185, 232, 'a', { sw: 2.5 }) + t(370, 343, 'y', { a: 'middle', s: 22, c: 'a', w: 800, it: 1 }) + t(370, 378, 'estimate', { a: 'middle', s: 13, c: 'a' })) +
      frag(5, t(500, 460, 'make e → 0, so that x follows r', { a: 'middle', s: 24, c: 'g', w: 700 })) });

  add({ s: 2, d: 39, ti: 'Open loop meets a rug', b: '7.3.6',
    tech: 'Two lanes, each with a start line and a green flag at 1 m; a brown rug patch halfway along both. Step 1, top lane "open loop: run the motors for 4 seconds": the rover crosses the rug, slows, and stops short at about 0.8 m; a red gap bracket "short". Step 2, bottom lane "closed loop: count encoder ticks until 1 m": the rover crosses the rug, keeps going, stops at the flag, green check. Step 3: caption: feedback fixes what it can measure.',
    mo: ['Drive one metre. A rug lies in the way.', 'Open loop: run for four seconds. It stops short.', 'Closed loop: count wheel turns until one metre. It arrives.', 'Feedback corrects what it measures.'],
    vo: "Here's the difference on a robot. Tell a small rover to drive one metre, with a rug in the way. {s1} An open-loop rover runs its motors for four seconds, because four seconds was a metre on the bare floor. The rug slows it down, and it stops short. It has no idea. {s2} A closed-loop rover counts the ticks from its wheel encoders, and keeps driving until they add up to one metre, however long that takes. It arrives. {s3} Feedback corrects for anything it can measure. Open loop is only ever as good as its last calibration.",
    why: 'Puts the loop on the familiar rover, with a disturbance that open loop cannot see.',
    svg: () => hd('Open loop meets a rug') + [170, 360].map(y => line(80, y + 30, 900, y + 30, 'k', { sw: 2 }) + line(120, y - 40, 120, y + 40, 'd', { sw: 2 }) + R_(400, y + 14, 200, 18, 'l', 0.35, { rx: 4 }) +
        line(820, y - 50, 820, y + 30, 'g', { sw: 2.5 }) + PA(`M820 ${y - 50} l40 12 l-40 12 Z`, 'g', { fill: 'g', fo: 0.6 }) + t(820, y + 55, '1 m', { a: 'middle', s: 14, c: 'g', w: 700 })).join('') +
      t(120, 112, 'open loop: run the motors for 4 seconds', { s: 17, w: 700 }) + t(120, 302, 'closed loop: count encoder ticks until 1 m', { s: 17, w: 700 }) + rover(160, 186, { k: 1 }) + rover(160, 376, { k: 1 }) +
      frag(1, rover(700, 186, { k: 1 }) + PA('M740 150 v-8 H820 v8', 'r', { sw: 2.5 }) + t(780, 136, 'short', { a: 'middle', s: 15, c: 'r', w: 700 })) +
      frag(2, rover(780, 376, { k: 1 }) + check(870, 330, 'g', 30)) +
      frag(3, t(500, 500, 'feedback corrects what it measures', { a: 'middle', s: 20, c: 'g', w: 700 })) });

  /* ============ S3 · PID, one term at a time ============ */
  const PL = rplot(450, 120, 470, 290);
  const pidLeft = (th, extra = '') => joint(200, 230, 170, th) + target(200, 230, 170) + extra;
  add({ s: 3, d: 48, ti: 'P: push in proportion to the error', b: '7.3.7.p',
    tech: 'Left: the joint hanging down, a dashed green target line at 90° (straight out). Right: a response plot, angle against time, 0–2 s, with the green 90° line. Top: u = Kp · e. Step 1: the P curve (amber) rises, overshoots a little and settles at about 76°; the joint swings to 76°; a red bracket on the plot "droop". Step 2: text: to hold the arm out it needs torque, and P only pushes when there is error. Step 3: a second curve in red (much higher gain) overshoots to about 124°, rings, and still settles a few degrees short: "turn P up: it rings".',
    mo: ['Goal: swing the joint to 90°. u = Kp · e.', 'It gets close, then droops: stuck short of 90°.', 'Holding the arm up takes torque, and P only pushes when there is error.', 'Turn P up: less droop, but it overshoots and rings.'],
    vo: "Now the controller itself. Here's one joint, hanging down, told to swing out to 90 degrees. The simplest controller is proportional: push in proportion to the error. Far from the target, push hard. Close, push gently. {s1} It swings up, overshoots a little, and settles: at about 76 degrees. Not 90. It droops. {s2} The reason is gravity. Holding the arm out takes a steady torque, and a proportional controller only pushes when there's an error. So it settles exactly where the leftover error makes just enough torque to hold the weight. {s3} Turn the gain up, and the droop shrinks, but now the arm overshoots wildly and rings before settling. More feedback isn't automatically better. Too much makes a system shake.",
    why: 'P alone, simulated on a gravity-loaded joint: the steady-state droop and the ringing are both real behaviour, not a sketch.',
    svg: () => hd('P: push in proportion to the error') + fm(450, 90, 'u = Kp · e', { s: 22, c: 'b', w: 700 }) + PL.ax +
      fragOut(1, pidLeft(0)) +
      frag(1, PL.curve('p', 'a') + pidLeft(76) + PA(`M${PL.M(1.8, 90)[0]} ${PL.M(1.8, 90)[1]} h8 V${PL.M(1.8, 76.4)[1]} h-8`, 'r', { sw: 2.5 }) + t(PL.M(1.8, 83)[0] + 14, PL.M(1.8, 83)[1] + 5, 'droop', { s: 14, c: 'r', w: 700 })) +
      frag(2, t(40, 470, 'holding the arm out takes torque,', { s: 16, w: 600 }) + t(40, 494, 'and P only pushes when there is error', { s: 16, w: 600 })) +
      frag(3, PL.curve('p60', 'r', { sw: 2 }) + t(PL.M(0.25, 124)[0] + 12, PL.M(0.25, 124)[1] + 4, 'turn P up: it rings', { s: 14, c: 'r', w: 700 })) });

  add({ s: 3, d: 36, ti: 'I: add up the past', b: '7.3.7.i',
    tech: 'Same layout. Top: u = Kp · e + Ki ∫ e dt, the new term in green. Step 1: a small inset error plot with the area under it shading in, growing, "the total keeps growing while any error remains". Step 2: the P curve faint; the PI curve (blue) rises, overshoots to about 116°, and settles exactly on 90°; the joint at 90°. Step 3: caption: the droop fills in, at the cost of more overshoot.',
    mo: ['Add a second term: the running total of the error.', 'While any error remains, the total grows.', 'So the push grows until the arm reaches 90°.', 'No droop; a bit more overshoot.'],
    vo: "So add a second term: the integral. Keep a running total of the error over time, and push in proportion to that too. {s1} As long as the arm is even slightly short, the total keeps growing, so the push keeps growing. {s2} And it only stops growing when the error is exactly zero. The arm climbs the last few degrees and settles right on 90. {s3} The droop is gone. The price is a little more overshoot: the total built up on the way, and takes a moment to unwind.",
    why: 'The integral term shown fixing exactly the problem P left behind.',
    svg: () => hd('I: add up the past') + fm(450, 90, 'u = Kp · e', { s: 22, c: 'b', w: 700 }) + fm(597, 90, '+ Ki ∫ e dt', { s: 22, c: 'g', w: 700 }) + PL.ax + PL.curve('p', 'a', { op: 0.3, sw: 2 }) +
      fragOut(2, pidLeft(76)) +
      frag(1, R_(40, 300, 330, 120, 's', 0.04, { rx: 8 }) + t(52, 320, 'the error, and its running total', { s: 13, c: 'd' }) +
        PA('M60 400 L60 340 Q120 380 180 392 T350 398 L350 400 Z', 'g', { fill: 'g', fo: 0.3, sw: 1.5 }) + PA('M60 340 Q120 380 180 392 T350 398', 'r', { sw: 2 }) + t(220, 375, 'total keeps growing', { s: 13, c: 'g', w: 700 })) +
      frag(2, PL.curve('pi', 'b') + pidLeft(90)) +
      frag(3, t(40, 470, 'no droop; a little more overshoot', { s: 17, c: 'g', w: 700 })) });

  add({ s: 3, d: 39, ti: 'D: watch the speed', b: '7.3.7.d',
    tech: 'Same layout. Step 1: top formula completes: u = Kp · e + Ki ∫ e dt + Kd de/dt, the new term in amber. Step 2: the PI curve faint; the PID curve (green, bold) rises and settles on 90° with only a small overshoot. Step 3: a legend of all three in a row: P (droops) · PI (overshoots) · PID (settles), and the caption: proportional: the present · integral: the past · derivative: the future.',
    mo: ['Add a third term: how fast the error is changing.', 'Rushing towards the target? Ease off early.', 'It settles smoothly on 90°.', 'Present, past and future.'],
    vo: "The third term is the derivative: how fast the error is changing. {s1} If the arm is rushing towards the target, the error is shrinking fast, and this term eases off the push before it arrives, like braking before a junction rather than at it. {s2} The overshoot shrinks, the swinging dies away, and the arm settles smoothly on 90 degrees. {s3} That's PID: proportional, integral, derivative. The present error, the past error added up, and a guess at the future from how fast it's changing. Three numbers to tune, and it runs most of the world's machines.",
    why: 'Completes the formula, which is the core of the video, and contrasts all three simulated responses.',
    svg: () => hd('D: watch the speed') + fm(450, 90, 'u = Kp · e + Ki ∫ e dt', { s: 22, c: 'b', w: 700 }) + PL.ax + PL.curve('pi', 'b', { op: 0.3, sw: 2 }) +
      pidLeft(90) +
      frag(1, fm(755, 90, '+ Kd de/dt', { s: 22, c: 'a', w: 700 }) + t(40, 330, 'rushing in? ease off early', { s: 16, c: 'a', w: 700 })) +
      frag(2, PL.curve('pid', 'g', { sw: 4 })) +
      frag(3, [['P', 'a', 'droops'], ['PI', 'b', 'overshoots'], ['PID', 'g', 'settles']].map(([n, c, l], i) => line(450 + i * 160, 445, 480 + i * 160, 445, c, { sw: 4 }) + t(488 + i * 160, 450, `${n}: ${l}`, { s: 14, c, w: 700 })).join('') +
        t(500, 500, 'proportional: the present  ·  integral: the past  ·  derivative: the future', { a: 'middle', s: 17, w: 600 })) });

  add({ s: 3, d: 36, ti: 'A PID loop in a box', b: '7.servo',
    tech: 'Left: a lilac hobby servo, opened: motor, gears, an amber potentiometer and a blue driver. Step 1: the feedback loop overlaid on it: command pulse (r) → driver (blue, "PID") → motor (u) → output angle (x) → pot (y) → back to the driver. Step 2: on the right, the three letters matched: "r: the pulse width you send", "y: the pot\'s reading", "the driver: a small controller". Step 3: green caption: a hobby servo is this whole loop, sealed in a plastic box.',
    mo: ['Open a hobby servo.', 'The loop is inside.', 'Reference, sensor, controller.', 'A feedback loop, sealed in a box.'],
    vo: "You may already own one of these loops. {s1} Open a hobby servo, the small motor box used in model planes and robot kits. The command pulse you send it is the reference. The potentiometer on the output shaft is the sensor. And the little driver circuit compares the two, and runs the motor. {s2} Reference in, error, command, motion, measurement, and back again. {s3} A hobby servo is a complete feedback loop, sealed in a plastic box. Push on its arm and you can feel the loop push back.",
    why: 'Reveals the servo as a closed loop, which ties the abstract diagram to an object the viewer can buy.',
    svg: () => hd('A PID loop in a box') + servo(110, 170, { w: 300, h: 190, open: true }) +
      frag(1, PA('M60 180 C120 120 150 150 160 190', 'g', { sw: 2.5, dash: 1 }) + t(40, 160, 'r', { s: 22, c: 'g', w: 800, it: 1 }) +
        PA('M220 210 C260 250 200 270 200 290', 'b', { sw: 2.5, dash: 1 }) + t(240, 260, 'u', { s: 20, c: 'b', w: 800, it: 1 }) +
        PA('M240 310 C300 330 330 300 330 260', 'v', { sw: 2.5, dash: 1 }) + PA('M350 300 C380 240 300 180 210 196', 'a', { sw: 2.5, dash: 1 }) + arr(222, 194, 210, 196, 'a', { sw: 0.1, h: 10 }) +
        t(380, 230, 'y', { s: 20, c: 'a', w: 800, it: 1 })) +
      frag(2, t(520, 180, 'r', { s: 22, c: 'g', w: 800, it: 1 }) + t(550, 180, 'the pulse width you send', { s: 17 }) + t(520, 230, 'y', { s: 22, c: 'a', w: 800, it: 1 }) + t(550, 230, 'the pot’s reading of the shaft', { s: 17 }) +
        t(520, 280, 'u', { s: 22, c: 'b', w: 800, it: 1 }) + t(550, 280, 'the driver’s command to the motor', { s: 17 }) + t(520, 330, '⟳', { s: 22, c: 'd', w: 800 }) + t(550, 330, 'compared and corrected, over and over', { s: 17 })) +
      frag(3, t(500, 450, 'a hobby servo is a feedback loop, sealed in a plastic box', { a: 'middle', s: 21, c: 'g', w: 700 })) });

  /* ============ S4 · Beyond PID ============ */
  const slider = (x, y, w, f, l, c) => line(x, y, x + w, y, 's', { sw: 4 }) + C_(x + f * w, y, 12, c, 0.8) + t(x, y - 18, l, { s: 16, c, w: 700 });
  add({ s: 4, d: 43, ti: 'Optimal gains: LQR', b: '7.3.7.lqr',
    tech: 'Step 1: two sliders: "how much error can I live with?" (red) and "how much effort can I spend?" (blue). Step 2: a blue box "the maths" with an arrow out to "the best gains K", and u = −K x. Step 3: the cost being minimised, mono: ∫ (xᵀ Q x + uᵀ R u) dt, with Q under the error slider and R under the effort slider. Step 4: caption: one recipe for many inputs and outputs at once.',
    mo: ['Choosing gains by hand gets hard.', 'Say how much error and how much effort you can tolerate.', 'The maths picks the best gains.', 'By minimising one cost.', 'For many motors and sensors at once.'],
    vo: "Tuning three numbers by hand is fine for one joint. For a whole robot, with many motors and sensors all affecting each other, there's a more systematic way. {s1} You decide two things: how much error you can live with, and how much effort, meaning motor power, you're willing to spend. {s2} Then the maths works out the best feedback gains for that trade-off. {s3} It does it by minimising one total cost: error, weighted by Q, plus effort, weighted by R, added up over time. That's the linear quadratic regulator, or LQR. {s4} Its strength is that it handles many inputs and outputs at once, in one recipe.",
    why: 'Replaces a garbled description with the standard idea: two weights, one cost, the best gains.',
    svg: () => hd('Optimal gains: LQR') +
      frag(1, slider(60, 160, 340, 0.3, 'how much error can I live with?', 'r') + slider(60, 260, 340, 0.65, 'how much effort can I spend?', 'b') + t(60, 190, 'Q', { s: 16, c: 'r', w: 700, m: 1 }) + t(60, 290, 'R', { s: 16, c: 'b', w: 700, m: 1 })) +
      frag(2, arr(420, 210, 500, 210, 'd', { sw: 3 }) + box(505, 170, 150, 80, 'b', { l: 'the maths', ls: 18 }) + arr(660, 210, 740, 210, 'd', { sw: 3 }) +
        t(750, 200, 'the best gains', { s: 17, c: 'g', w: 700 }) + fm(750, 235, 'u = −K x', { s: 22, c: 'g', w: 700 })) +
      frag(3, t(60, 360, 'minimise', { s: 16, c: 'd' }) + fm(160, 362, '∫ ( xᵀ Q x + uᵀ R u ) dt', { s: 24 }) + t(240, 395, 'error', { a: 'middle', s: 13, c: 'r' }) + t(400, 395, 'effort', { a: 'middle', s: 13, c: 'b' })) +
      frag(4, t(500, 470, 'one recipe for many motors and sensors at once', { a: 'middle', s: 19, c: 'g', w: 700 })) });

  add({ s: 4, d: 42, ti: 'Look ahead; learn as you go', b: '7.3.7.mpc',
    tech: 'Split frame. Step 1, left "predictive": a blue rover on a curving road; a dashed predicted path a few steps ahead with small dots; one solid step taken; caption: plan a few steps ahead, take one, look again. Step 2, right "adaptive": a lilac arm holding a light cup, then a heavy one (a weight icon); a blue model card updating "load: 0.2 kg → 1.0 kg"; caption: the controller relearns its model. Step 3: a line under adaptive: good for slow change, not sudden bumps.',
    mo: ['Two more ideas.', 'Predictive: plan ahead, take one step, re-plan.', 'Adaptive: notice the change, update the model.', 'Adaptive is for slow change.'],
    vo: "Two more ideas from modern control. {s1} Model predictive control looks ahead. It uses a model to predict where the robot will be over the next few moments, plans the best moves, takes just the first one, then measures and plans again. It's like driving: you look down the road, but you only ever turn the wheel for now. {s2} Adaptive control learns as it goes. Pick up a heavy cup, and the arm moves differently. An adaptive controller notices, updates its model of the arm, and adjusts. {s3} It's good for changes that happen slowly, like wear or a new load, but not for sudden knocks.",
    why: 'One picture each for two named techniques, with the honest limit of adaptive control.',
    svg: () => hd('Look ahead; learn as you go') + line(500, 90, 500, 450, 'k') +
      frag(1, t(250, 110, 'predictive', { a: 'middle', s: 20, c: 'b', w: 700 }) + PA('M60 380 C160 380 220 300 300 260 S420 180 460 150', 's', { sw: 28, op: 0.25 }) + rover(110, 372, { k: 0.8 }) +
        pl([[150, 372], [200, 352], [240, 322], [280, 290], [320, 255]], 'b', { sw: 2, dash: 1 }) + [[200, 352], [240, 322], [280, 290], [320, 255]].map(([x, y]) => C_(x, y, 4, 'b', 1, { sw: 0 })).join('') +
        line(150, 372, 200, 352, 'b', { sw: 4 }) + t(250, 430, 'plan a few steps, take one, look again', { a: 'middle', s: 15 })) +
      frag(2, t(750, 110, 'adaptive', { a: 'middle', s: 20, c: 'v', w: 700 }) + arm2(580, 360, 110, 100, 60, -60, { sw: 9 }) + (() => { const T = arm2.pts(580, 360, 110, 100, 60, -60).t; return R_(T[0] - 15, T[1] + 6, 30, 40, 'p', 0.3, { rx: 5 }) + R_(T[0] - 23, T[1] + 46, 46, 30, 'r', 0.4, { rx: 4 }) + t(T[0], T[1] + 66, '1 kg', { a: 'middle', s: 11, w: 800 }); })() +
        card(760, 160, 200, 110, 'model', ['load: 0.2 kg', '   → 1.0 kg'], 'b', { bs: 16 }) + t(750, 400, 'notice the change, update the model', { a: 'middle', s: 15 })) +
      frag(3, t(750, 430, 'good for slow change, not sudden knocks', { a: 'middle', s: 14, c: 'd' })) });

  const pair = (x, y, a, ea, b, eb) => box(x, y, 290, 110, 's', { fo: 0.04 }) + t(x + 16, y + 30, a, { s: 16, c: 'b', w: 700 }) + t(x + 16, y + 52, ea, { s: 14 }) +
    t(x + 16, y + 80, b, { s: 16, c: 'v', w: 700 }) + t(x + 16, y + 100, eb, { s: 14 });
  add({ s: 4, d: 48, ti: 'Sorting control systems', b: '7.2',
    tech: 'A 3 × 2 grid of pair cards, two per step: (1) open / closed loop (a toaster timer · a thermostat) and linear / non-linear (a spring · an on–off thermostat); (2) time-invariant / time-varying (a kitchen scale · a rocket burning fuel) and continuous / discrete (an analogue regulator · a microcontroller sampling 1000 times a second); (3) SISO / MIMO (cruise control: throttle in, speed out · an aircraft) and deterministic / stochastic (a room heater · a drone in gusty wind).',
    mo: ['Control systems come in pairs of types.', 'Open or closed; linear or not.', 'Changing over time or not; continuous or sampled.', 'One input and output, or many; predictable or random.'],
    vo: "Control engineers sort systems into pairs, and it's worth knowing the words. {s1} Open loop or closed loop: a toaster's timer, or a thermostat. Linear or non-linear: a spring, where double the push gives double the stretch, or an on-off thermostat, which is anything but. {s2} Time-invariant or time-varying: a kitchen scale behaves the same every day, but a rocket gets lighter as it burns fuel. Continuous or discrete: an analogue circuit reacts all the time, a microcontroller samples, say, a thousand times a second. {s3} Single-input single-output, like cruise control, throttle in and speed out, or many in and many out, like an aircraft. And deterministic or stochastic: a room heater, or a drone being knocked about by random gusts.",
    why: 'A fast sort with correct examples (a fridge thermostat is non-linear; a speedometer is not a controller).',
    svg: () => hd('Sorting control systems') +
      [[['open loop', 'a toaster’s timer', 'closed loop', 'a thermostat'], ['linear', 'a spring: double push, double stretch', 'non-linear', 'an on–off thermostat']],
       [['time-invariant', 'a kitchen scale', 'time-varying', 'a rocket burning fuel'], ['continuous', 'an analogue regulator', 'discrete', 'a chip sampling 1000 times a second']],
       [['single in, single out', 'cruise control: throttle → speed', 'many in, many out', 'an aircraft'], ['deterministic', 'a room heater', 'stochastic', 'a drone in gusty wind']]]
        .map((row, i) => frag(i + 1, row.map((p, j) => pair(40 + i * 315, 100 + j * 140, ...p)).join(''))).join('') });

  /* ============ S5 · How to organise a robot's mind ============ */
  const clockI = (x, y, r = 20) => C_(x, y, r, 'p', 0.08) + line(x, y, x, y - r * 0.7, 'p', { sw: 2.5 }) + line(x, y, x + r * 0.5, y + r * 0.1, 'p', { sw: 2.5 });
  add({ s: 5, d: 42, ti: 'Sense, plan, act', b: '7.3.8.spa',
    tech: 'A chain of four boxes across the top: camera (amber) → world model (blue) → planner (blue) → act (lilac). Step 1: under it, a grey clock ticking beside the planner, "thinking…". Step 2: below, a box on the floor slides from where the model has it (ghost) to somewhere else; the robot\'s planned path points at the ghost, red: "the world moved while it thought". Step 3: caption: look, think for a long time, take a few steps, repeat.',
    mo: ['The first approach: sense, plan, act.', 'Build a model of the world, then plan.', 'While it plans, the world moves.', 'Look, think, step, repeat.'],
    vo: "Beyond single loops, there's a bigger question: how should a robot's whole mind be organised? The first answer came from Shakey, a robot built at SRI, the Stanford Research Institute, in the late 1960s. Sense, plan, act. Take in the world through a camera, build a detailed model of it, plan a path, and then carry it out. {s1} The trouble is that planning took a long time. {s2} And while it was thinking, the world didn't wait. The box it planned around had moved. {s3} So it worked in bursts: look, think for a long time, take a few steps, and stop to look again.",
    why: 'Shows the cost of planning in a changing world, which motivates the next two architectures.',
    svg: () => hd('Sense, plan, act') + [['camera', 'a'], ['world model', 'b'], ['planner', 'b'], ['act', 'v']].map(([l, c], i) => box(40 + i * 240, 110, 190, 66, c, { l, ls: 19 }) + (i ? arr(40 + i * 240 - 46, 143, 40 + i * 240 - 4, 143, 'd', { sw: 2.5 }) : '')).join('') +
      frag(1, clockI(615, 225) + t(645, 232, 'thinking…', { s: 16, c: 'p', it: 1 })) +
      frag(2, line(60, 450, 940, 450, 'k') + rover(160, 430, { k: 1.1 }) + R_(560, 390, 60, 60, 'p', 0.06, { dash: 1 }) + R_(760, 390, 60, 60, 'p', 0.3) + arr(630, 420, 750, 420, 'p', { sw: 2 }) +
        pl([[210, 420], [420, 330], [580, 380]], 'r', { sw: 2.5, dash: 1 }) + t(560, 300, 'the world moved while it thought', { s: 16, c: 'r', w: 700 })) +
      frag(3, t(500, 515, 'look, think for a long time, take a few steps, repeat', { a: 'middle', s: 18, w: 600 })) });

  add({ s: 5, d: 36, ti: 'Stacked reflexes', b: '7.3.8.sub',
    tech: 'Three horizontal behaviour bars stacked, each running from sensors on the left to motors on the right: bottom "avoid obstacles", middle "wander", top "explore" (all blue). Steps 1–3 add one layer each. Each higher layer has a small "S" circle where its output joins the line below, "can override". Step 4: on the right, a small bug-like robot scurrying round an obstacle; caption: no world model; many simple behaviours at once.',
    mo: ['A different idea: no model at all.', 'Layer 1: avoid obstacles.', 'Layer 2: wander.', 'Layer 3: explore; higher layers can override lower ones.', 'Simple, fast, surprisingly capable.'],
    vo: "In 1986, Rodney Brooks proposed something radical: skip the world model entirely. Build the robot from layers of simple reflexes, each wired straight from sensors to motors. {s1} The bottom layer just avoids obstacles. {s2} The next one wanders about. {s3} The layer above explores, heading for open space. Each higher layer can override the ones below it when it has something to say, and otherwise leaves them alone. It's called the subsumption architecture. {s4} No map, no long thinking. Robots built this way reacted instantly and scurried about like insects.",
    why: 'The opposite design to sense–plan–act; the layers build up the way the robot was actually built.',
    svg: () => hd('Stacked reflexes') + t(60, 120, 'sensors', { s: 15, c: 'a', w: 700 }) + t(620, 120, 'motors', { a: 'end', s: 15, c: 'v', w: 700 }) +
      [['avoid obstacles', 390], ['wander', 290], ['explore', 190]].map(([l, y], i) => frag(i + 1, line(60, y, 140, y, 'a', { sw: 2.5 }) + box(140, y - 30, 340, 60, 'b', { l, ls: 19 }) + arr(480, y, 620, y, 'v', { sw: 2.5 }) +
        (i ? C_(550, y + 100, 13, 'b', 0.3) + t(550, y + 105, 'S', { a: 'middle', s: 14, c: 'b', w: 800 }) + line(550, y, 550, y + 87, 'b', { sw: 2, dash: 1 }) : ''))).join('') +
      frag(3, t(540, 165, 'higher layers can override', { s: 13, c: 'b' })) +
      frag(4, R_(760, 260, 80, 80, 'p', 0.25) + PA('M700 420 C700 340 740 240 860 220', 'b', { sw: 2, dash: 1 }) + rover(860, 210, { k: 0.8 }) +
        t(820, 470, 'no world model;', { a: 'middle', s: 16, w: 600 }) + t(820, 494, 'many simple behaviours at once', { a: 'middle', s: 16, w: 600 })) });

  add({ s: 5, d: 42, ti: 'Three layers', b: '7.3.8.hyb',
    tech: 'Three stacked bands, built bottom-up, each with a clock tag: (1) "reflexes: controller" (blue), milliseconds: PID loops, stop if bumped; (2) "sequencer" (blue), seconds: pick up cup → move to table → put down; (3) "planner" (blue), minutes: plan a route round the house. Arrows go both ways between the bands. Step 4: caption: think slowly at the top, react fast at the bottom: most modern robots.',
    mo: ['The compromise: three layers.', 'At the bottom, fast reflexes.', 'In the middle, a sequencer.', 'At the top, a planner.', 'How most modern robots are organised.'],
    vo: "Most modern robots use a compromise: three layers that run at different speeds. {s1} At the bottom, the controller: fast reflexes and feedback loops, running every millisecond, like the PID loops on each joint, or stopping the instant something is hit. {s2} In the middle, a sequencer, working in seconds: pick up the cup, move to the table, put it down. {s3} At the top, a planner, thinking over minutes: the route through the house, or the order of jobs for the day. {s4} Think slowly at the top, react fast at the bottom. It's called a hybrid architecture, and it's how most robots built today are organised.",
    why: 'Shows the arrangement modern robots use, with time scales as the organising idea.',
    svg: () => hd('Three layers') +
      [['reflexes: the controller', 'milliseconds', 'PID loops; stop if bumped', 380], ['sequencer', 'seconds', 'pick up cup → move → put down', 270], ['planner', 'minutes', 'a route round the house', 160]].map(([l, tm, ex, y], i) =>
        frag(i + 1, box(100, y, 560, 80, 'b', { fo: 0.06 + i * 0.04 }) + t(120, y + 34, l, { s: 20, c: 'b', w: 700 }) + t(120, y + 62, ex, { s: 15, c: 'd' }) + pill(700, y + 24, tm, 'p', { s: 15, w: 130 }) +
          (i ? arr(360, y + 82, 360, y + 104, 'd', { sw: 2 }) + arr(400, y + 104, 400, y + 82, 'd', { sw: 2 }) : ''))).join('') +
      frag(4, t(500, 505, 'think slowly at the top, react fast at the bottom', { a: 'middle', s: 20, c: 'g', w: 700 })) });

  /* ============ S6 · Senses and smarter control ============ */
  const gripper = (x, y) => R_(x - 20, y - 120, 40, 60, 'v', 0.2) + R_(x - 90, y - 60, 180, 24, 'v', 0.2) + R_(x - 90, y - 36, 24, 120, 'v', 0.2) + R_(x + 66, y - 36, 24, 120, 'v', 0.2);
  add({ s: 6, d: 48, ti: 'Senses for a hand', b: '7.3.8.3',
    tech: 'Left: a lilac two-finger gripper holding a grey block. Step 1: amber tactile pads (a grid of dots) on the inner faces of the fingers, "touch: an array of pressure points, like skin". Step 2: a small amber disc against the block, "slip: a roller that turns if the object slides". Step 3: an amber membrane in the wrist, "force: a membrane that bends under load". Step 4, right: a triangulation sketch: an emitter and a camera a baseline b apart, a beam straight out to a spot, the camera\'s line of sight at angle θ, "range: d = b tan θ".',
    mo: ['What a robot hand needs to feel.', 'Touch: a grid of pressure points.', 'Slip: a roller that turns when things slide.', 'Force: a membrane that bends.', 'Distance, by triangulation.'],
    vo: "A robot that picks things up needs senses of its own. {s1} Tactile sensors cover the fingers with a grid of tiny pressure points, a little like skin, so the hand knows where it's touching and how hard. {s2} A slip sensor is a small roller pressed against the object. If the object starts to slide, the roller turns, and the hand grips tighter. {s3} A force sensor in the wrist is a membrane that bends slightly under load, changing its resistance or capacitance. {s4} And to judge distance without touching, there's triangulation. Shine a beam straight out, watch the spot from a camera a known distance b away, and measure the angle. The distance is b times the tangent of that angle.",
    why: 'The hand-specific sensors, plus the one geometric range method, each in one line.',
    svg: () => hd('Senses for a hand') + gripper(220, 260) + R_(155, 250, 130, 90, 'p', 0.15, { rx: 6 }) +
      frag(1, [0, 1, 2, 3].map(r => [0, 1].map(c => C_(140 + c * 8, 240 + r * 18, 3, 'a', 1, { sw: 0 }) + C_(292 + c * 8, 240 + r * 18, 3, 'a', 1, { sw: 0 })).join('')).join('') +
        t(40, 420, 'touch: a grid of pressure points', { s: 15, c: 'a', w: 700 })) +
      frag(2, C_(220, 352, 14, 'a', 0.4) + line(220, 352, 230, 342, 'a', { sw: 2 }) + t(40, 445, 'slip: a roller that turns if it slides', { s: 15, c: 'a', w: 700 })) +
      frag(3, PA('M195 170 Q220 182 245 170', 'a', { sw: 4 }) + t(40, 470, 'force: a membrane that bends', { s: 15, c: 'a', w: 700 })) +
      frag(4, line(520, 400, 520, 160, 'a', { sw: 2.5, dash: 1 }) + R_(505, 400, 30, 24, 'a', 0.5) + t(520, 445, 'emitter', { a: 'middle', s: 13, c: 'd' }) + C_(520, 170, 7, 'r', 1, { sw: 0 }) +
        R_(745, 400, 30, 24, 'a', 0.2) + t(760, 445, 'camera', { a: 'middle', s: 13, c: 'd' }) + line(760, 400, 524, 172, 'a', { sw: 2 }) + PA('M535 400 v10 H745 v-10', 'd', { sw: 1.5 }) + t(640, 430, 'b', { a: 'middle', s: 16, c: 'd', it: 1 }) +
        PA('M700 400 A60 60 0 0 1 718 360', 'c', { sw: 2.5 }) + t(690, 370, 'θ', { s: 17, c: 'c', w: 700 }) + t(500, 280, 'd', { a: 'end', s: 18, c: 'a', it: 1 }) +
        fm(800, 250, 'd = b tan θ', { s: 22, c: 'g', w: 700 })) });

  const MF = tmap(80, 130, 380, 220);
  const near = d => Math.max(0, Math.min(1, (2 - d) / 1.5));
  add({ s: 6, d: 36, ti: 'Fairly near: fuzzy logic', b: '7.3.9.fz',
    tech: 'Left: a membership plot: distance to the wall 0–2.5 m along the bottom, "how near?" 0–1 up the side; an amber curve falling from 1 at 0.5 m to 0 at 2 m. Step 1: a marker at 1.1 m reads 0.6: "fairly near". Step 2: a blue rule card "if near, then slow". Step 3, right: a speed-vs-distance plot with two curves: a red step (crisp: full speed, then a sudden stop) and a smooth green curve (fuzzy: eases off).',
    mo: ['Not near or far, but fairly near.', 'At 1.1 m the wall is 0.6 near.', 'A rule in words: if near, then slow.', 'A smooth slow-down instead of a jerk.'],
    vo: "Real decisions aren't always yes or no. Fuzzy logic lets a controller reason with degrees of truth. {s1} Is a wall 1.1 metres away near? Not completely, not at all: it's near to a degree of 0.6. Fairly near. {s2} Then you write rules in plain words: if near, then slow. The more near it is, the more the rule applies. {s3} The result: instead of driving at full speed and then slamming on the brakes at some sharp cut-off, the robot eases off smoothly as the wall gets closer.",
    why: 'One membership value and one rule are enough to show why fuzzy control feels smooth.',
    svg: () => hd('Fairly near: fuzzy logic') + tplot(80, 130, 380, 220, { xl: 'distance to the wall (m)', yl: 'how near? (0 to 1)' }) +
      pl(samp(d => MF(d / 2.5, near(d)), 0, 2.5, 60), 'a', { sw: 3 }) + [0.5, 1, 1.5].map(d => t(MF(d / 2.5, 0)[0], 372, String(d), { a: 'middle', s: 12, c: 'd' })).join('') +
      frag(1, line(MF(1.1 / 2.5, 0)[0], MF(0, 0)[1], MF(1.1 / 2.5, 0.6)[0], MF(1.1 / 2.5, 0.6)[1], 'b', { dash: 1 }) + line(MF(0, 0.6)[0], MF(0, 0.6)[1], MF(1.1 / 2.5, 0.6)[0], MF(1.1 / 2.5, 0.6)[1], 'b', { dash: 1 }) +
        C_(MF(1.1 / 2.5, 0.6)[0], MF(1.1 / 2.5, 0.6)[1], 6, 'b', 1, { sw: 0 }) + t(MF(1.1 / 2.5, 0.6)[0] + 10, MF(1.1 / 2.5, 0.6)[1] - 10, '1.1 m → 0.6: fairly near', { s: 15, c: 'b', w: 700 })) +
      frag(2, box(80, 420, 300, 56, 'b', { l: 'if near, then slow', ls: 20 })) +
      frag(3, tplot(560, 130, 380, 220, { xl: 'distance (m)', yl: 'speed' }) + pl([[560, 350], [560 + 0.4 * 380, 350], [560 + 0.4 * 380, 150], [940, 150]], 'r', { sw: 2.5 }) +
        pl(samp(d => [560 + d / 2.5 * 380, 350 - (1 - near(d)) * 200], 0, 2.5, 60), 'g', { sw: 3 }) + t(720, 400, 'crisp: full speed, then a jerk', { s: 15, c: 'r', w: 700 }) + t(720, 425, 'fuzzy: eases off smoothly', { s: 15, c: 'g', w: 700 })) });

  add({ s: 6, d: 45, ti: 'One artificial neuron', b: '7.3.9.nn',
    tech: 'Three amber input circles x₁, x₂, x₃ on the left. Step 1: lines to a blue sum node, each labelled with a weight w₁, w₂, w₃ (line thickness ∝ weight). Step 2: the sum node "Σ wᵢ xᵢ" then a threshold/activation box with a small S-shaped curve. Step 3: an output arrow "y". Step 4: a faint network of many such neurons behind, caption: learning = adjusting the weights; networks like this can learn to read muscle signals.',
    mo: ['Inputs.', 'Each one weighted.', 'Add them up; compare with a threshold.', 'Out comes a signal.', 'Many together can learn.'],
    vo: "The other big idea is borrowed from the brain. An artificial neuron takes several inputs. {s1} Each input is multiplied by a weight: how much this neuron cares about it. {s2} The neuron adds up the weighted inputs and compares the total with a threshold, passing it through a smooth on-off curve called the activation function. {s3} Out comes a single signal. {s4} Wire thousands of these together and adjust the weights by showing the network examples, and it learns. Networks like this can learn to recognise patterns that are very hard to write rules for, like the electrical signals in an arm's muscles that say which way its owner wants to move a hand.",
    why: 'One neuron, drawn, is enough to make "weights" and "activation" concrete.',
    svg: () => hd('One artificial neuron') + [0, 1, 2].map(i => C_(120, 170 + i * 100, 24, 'a', 0.25) + t(120, 177 + i * 100, `x${'₁₂₃'[i]}`, { a: 'middle', s: 18, w: 700, m: 1 })).join('') +
      frag(1, [[3.5, 'w₁'], [1.5, 'w₂'], [5, 'w₃']].map(([sw, l], i) => line(146, 170 + i * 100, 380, 270, 'b', { sw }) + t(250, [196, 258, 352][i], l, { s: 16, c: 'b', w: 700, m: 1 })).join('')) +
      frag(2, C_(410, 270, 32, 'b', 0.25) + t(410, 278, 'Σ', { a: 'middle', s: 24, c: 'b', w: 800 }) + t(410, 330, 'Σ wᵢ xᵢ', { a: 'middle', s: 15, c: 'd', m: 1 }) + arr(444, 270, 520, 270, 'd', { sw: 2.5 }) +
        box(525, 225, 130, 90, 'b', { fo: 0.08 }) + pl(samp(u => [540 + u * 100, 300 - 60 / (1 + Math.exp(-12 * (u - 0.5)))], 0, 1, 30), 'b', { sw: 3 }) + t(590, 340, 'threshold', { a: 'middle', s: 13, c: 'd' })) +
      frag(3, arr(660, 270, 760, 270, 'g', { sw: 3 }) + t(780, 278, 'y', { s: 24, c: 'g', w: 800, it: 1 })) +
      frag(4, g([0, 1, 2, 3].map(i => [0, 1, 2].map(j => C_(840 + j * 45, 140 + i * 40, 9, 'b', 0.3)).join('')).join(''), { op: 0.6 }) +
        t(500, 470, 'learning = adjusting the weights', { a: 'middle', s: 19, c: 'g', w: 700 }) + t(500, 500, 'networks like this can learn to read muscle signals', { a: 'middle', s: 15, c: 'd' })) });

  /* ============ S7 · Outro ============ */
  add({ s: 7, d: 36, ti: 'Recap', b: 'recap',
    tech: 'Four cards build: (1) lilac: the held-out link with "2.94 N·m": dynamics says what it costs; (2) blue: the feedback loop, small; (3) green: the PID curve settling on 90°; (4) blue: three stacked layers. Step 5: the green takeaway banner.',
    mo: ['In short.', 'Dynamics: what it costs to move.', 'Feedback: measure, compare, correct.', 'PID: present, past, future.', 'Layers: slow thinking, fast reflexes.', 'The takeaway.'],
    vo: "So. {s1} Dynamics tells you what moving costs: even holding one small arm out takes real torque. {s2} Feedback measures where the robot is, compares it with where it should be, and corrects. {s3} PID does that with three terms: the present error, its past total, and how fast it's changing. {s4} And a robot's whole mind is layers of loops, from fast reflexes up to slow plans. {s5} Control is the loop that turns where I am and where I want to be into what to do next, again and again.",
    why: 'Four pictures from the video, then the sentence to keep.',
    svg: () => {
      const R = rplot(530, 150, 190, 150);
      return t(60, 65, 'In short', { s: 24, w: 800 }) +
        frag(1, box(30, 100, 225, 300, 'v', { fo: 0.04 }) + joint(70, 200, 120, 90) + t(142, 290, '2.94 N·m', { a: 'middle', s: 20, c: 'g', w: 700, m: 1 }) + t(142, 340, 'dynamics:', { a: 'middle', s: 15, w: 700 }) + t(142, 362, 'what moving costs', { a: 'middle', s: 15, w: 700 })) +
        frag(2, box(270, 100, 225, 300, 'b', { fo: 0.04 }) + PA('M382 160 A60 60 0 1 1 330 250', 'b', { sw: 3 }) + arr(336, 256, 326, 244, 'b', { sw: 0.1, h: 12 }) + t(382, 150, 'measure', { a: 'middle', s: 13, c: 'a', w: 700 }) + t(382, 225, 'compare', { a: 'middle', s: 13, c: 'r', w: 700 }) + t(300, 290, 'correct', { s: 13, c: 'b', w: 700 }) + t(382, 340, 'feedback:', { a: 'middle', s: 15, w: 700 }) + t(382, 362, 'measure, compare, correct', { a: 'middle', s: 15, w: 700 })) +
        frag(3, box(510, 100, 225, 300, 'g', { fo: 0.04 }) + g(R.curve('pid', 'g'), {}) + pl([R.M(0, 90), R.M(2, 90)], 'g', { sw: 1.4, dash: 1 }) + t(622, 340, 'PID:', { a: 'middle', s: 15, w: 700 }) + t(622, 362, 'present, past, future', { a: 'middle', s: 15, w: 700 })) +
        frag(4, box(750, 100, 220, 300, 'b', { fo: 0.04 }) + [0, 1, 2].map(i => R_(775, 150 + i * 50, 170, 36, 'b', 0.08 + i * 0.06, { rx: 6 })).join('') + t(860, 340, 'layers:', { a: 'middle', s: 15, w: 700 }) + t(860, 362, 'slow plans, fast reflexes', { a: 'middle', s: 15, w: 700 })) +
        frag(5, banner('Control turns “where I am” and “where I want to be” into “what to do next”, again and again.', { label: 'In short', y: 440 }));
    } });

  add({ s: 7, d: 3, ti: 'Title card', b: 'end',
    tech: 'The PID response curve, faint, across the frame. Step 1: the title in large type.',
    mo: ['The curve settles.', 'Closing the Loop.'],
    vo: "Measure, compare, {s1} correct. And again.",
    why: 'Closes on the curve the video built.',
    svg: () => { const R = rplot(150, 120, 700, 230); return g(R.curve('pid', 'g', { sw: 4 }), { op: 0.3 }) + frag(1, t(500, 450, 'Closing the Loop', { a: 'middle', s: 58, w: 800 })); } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
