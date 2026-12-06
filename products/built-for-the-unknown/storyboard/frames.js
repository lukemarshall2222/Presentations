/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, frag, fragOut, stamp, card, result, check, cross, ring, banner, pl, samp,
    rover, car, drone, auv, sat, arm, vacuum, walker, immobot, person, pswitch, doc, cloud, dots, col } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What verification is', fam: 'vf' },
    { id: 'S2', name: 'What counts as autonomous', fam: 'au' },
    { id: 'S3', name: 'Why the usual recipe breaks', fam: 'br' },
    { id: 'S4', name: 'Who needs it', fam: 'wh' },
    { id: 'S5', name: 'Governments as users', fam: 'wh' },
    { id: 'S6', name: 'Every domain fails differently', fam: 'dm' },
    { id: 'S7', name: 'People in the loop', fam: 'pe' },
    { id: 'S8', name: 'The chess robot', fam: 'pe' },
    { id: 'S9', name: 'What verification buys: trust', fam: 'tr' },
    { id: 'S10', name: 'The goal, and no single recipe', fam: 'vf' },
    { id: 'S11', name: 'Who asks what', fam: 'wh' },
    { id: 'S12', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const pause = (f, cue = 'Your turn.', x = 930, y = 62, cx = 500, cy = 470) => frag(f, ring(x, y, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(c)}" stroke-width="${o.sw}"` : ''}/>`;
  const circle = (x, y, r, c, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.fill === false ? 'none' : col(o.fill || c)}" fill-opacity="${o.fo != null ? o.fo : 1}" stroke="${col(c)}" stroke-width="${o.sw || 0}"${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  const blank = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#16181d"/>`;
  // a tank (outline) with water up to a level, 0..1
  const tank = (x, y, w, h, lvl, o = {}) => (lvl > 0 ? rect(x + 3, y + h - (h - 6) * lvl - 3, w - 6, (h - 6) * lvl, o.wc || 'a', 0.32) : '') + box(x, y, w, h, 's', { fo: 0.03, rx: 6 });
  // a jet, side view
  const jet = (x, y, k = 1, c = 'b') => `<g transform="translate(${x} ${y}) scale(${k})">` + path('M-60 0 Q-58 -12 -40 -12 H44 Q60 -12 62 0 Q60 10 44 10 H-40 Q-58 10 -60 0 Z', c, { fill: c, fo: 0.18 }) +
    path('M-6 -2 L-30 34 H-14 L18 -2 Z', c, { fill: c, fo: 0.3, sw: 2 }) + path('M-52 -10 L-62 -32 H-50 L-36 -10', c, { fill: c, fo: 0.3, sw: 2 }) +
    [-28, -16, -4, 8, 20, 32].map(px => `<circle cx="${px}" cy="-3" r="2.6" fill="${col(c)}"/>`).join('') + '</g>';
  // a wrench
  const wrench = (x, y, c = 'p') => `<g transform="rotate(-35 ${x} ${y})">` + rect(x - 10, y, 20, 110, c, 0.35, { rx: 8, sw: 2.5 }) +
    circle(x, y - 6, 26, c, { fo: 0.35, sw: 2.5 }) + rect(x - 9, y - 40, 18, 34, '#16181d', 1) + '</g>';
  // a government building
  const building = (x, y, c = 'p') => path(`M${x - 70} ${y - 50} L${x} ${y - 95} L${x + 70} ${y - 50} Z`, c, { fill: c, fo: 0.2 }) +
    [-50, -25, 0, 25, 50].map(dx => rect(x + dx - 6, y - 44, 12, 80, c, 0.3)).join('') + rect(x - 78, y + 36, 156, 12, c, 0.35, { rx: 3 });
  // an arc of a circle from a1 to a2 degrees (clockwise, SVG angles), with an arrowhead at a2
  const P2 = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const arcA = (cx, cy, r, a1, a2, c, o = {}) => {
    const [x1, y1] = P2(cx, cy, r, a1), [x2, y2] = P2(cx, cy, r, a2), [x0, y0] = P2(cx, cy, r, a2 - 4);
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${col(c)}" stroke-width="${o.sw || 6}" stroke-linecap="round"/>` + arr(x0, y0, x2 + (x2 - x0) * 0.6, y2 + (y2 - y0) * 0.6, c, { sw: 0.1, h: o.h || 16 });
  };
  // a chessboard of n x m cells
  const board = (x, y, n, m, s = 30) => { let o = ''; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) o += rect(x + i * s, y + j * s, s, s, (i + j) % 2 ? 's' : 'p', (i + j) % 2 ? 0.12 : 0.3); return o + box(x, y, n * s, m * s, 's', { fo: 0, rx: 2, sw: 1.5 }); };
  // a little growth crust on a seabed vehicle
  const crust = (x, y) => [[-30, -8], [-18, -12], [-4, -13], [10, -12], [24, -9], [-24, 6], [2, 10], [18, 8]].map(([dx, dy]) => circle(x + dx, y + dy, 4, 'd', { fo: 0.8 })).join('');

  /* ============ S0 · Cold open ============ */
  add({ s: 0, d: 27, ti: 'The apprentice', b: 'S0.1',
    tech: 'A small blue rover beside an empty tank, a hose from its mast to the tank, a lilac instruction card "Fill the tank." on the left. Step 1: amber water rises to the brim. Step 2: the water spills over both rims in red and pools on the floor; "…and still filling" in red. Step 3: the line "the sorcerer’s apprentice problem" settles at the bottom, credited to the writer Brian Christian.',
    mo: ['A robot, a tank, and one instruction: fill the tank.', 'It fills the tank, exactly as asked.', 'And keeps filling: the water overflows.', '“The sorcerer’s apprentice problem.”'],
    vo: "Give a machine a set of instructions, and let it loose. {s1} It does exactly what you asked. {s2} Then you realize the instructions were incomplete, and you scramble to stop it before it gets, in some clever and horrible way, precisely what you asked for. {s3} The writer Brian Christian calls this the sorcerer's apprentice problem.",
    why: 'Opens on the core difficulty in one picture: a system that follows an incomplete specification perfectly.',
    svg: () => doc(60, 110, 230, 110, 'Instructions', ['Fill the tank.'], { bs: 19 }) + line(40, 430, 960, 430, 'k') +
      rover(330, 395, { k: 1.4 }) + path('M352 336 Q430 140 600 180', 'b', { sw: 3 }) + tank(560, 190, 200, 240, 0) +
      frag(1, tank(560, 190, 200, 240, 0.94) + t(780, 220, 'full', { s: 15, c: 'a', w: 700 })) +
      frag(2, path('M562 190 Q540 260 548 430', 'r', { sw: 6 }) + path('M758 190 Q790 260 776 430', 'r', { sw: 6 }) +
        `<ellipse cx="660" cy="432" rx="230" ry="12" fill="${col('r')}" fill-opacity=".35"/>` + t(780, 150, '…and still filling', { s: 20, c: 'r', w: 700 })) +
      frag(3, t(500, 492, 'the sorcerer’s apprentice problem', { a: 'middle', s: 28, w: 700 }) + t(500, 522, 'after the writer Brian Christian', { a: 'middle', s: 14, c: 'd' })) });

  const FIELDS = [['robotics', 70], ['computer\nscience', 160], ['electrical\nengineering', 250], ['mechanical\nengineering', 340], ['verification', 430], ['mathematics', 520], ['translator', 610]];
  add({ s: 0, d: 37, ti: 'Twenty-seven open problems', b: 'S0.2',
    tech: '"2014" in large type, a row of seven people labelled with their fields (robotics, computer science, electrical and mechanical engineering, verification, mathematics, a translator). Step 1: an arrow to a dashed lilac box, "a mathematical space that tames the complexity?". Step 2: the box gets a red ✗, and a big amber "27 open research challenges" appears. Step 3: four bins: models, abstraction, testing, tools. Step 4: the topic line.',
    mo: ['2014: a working group from many fields.', 'The hope: the mathematicians find a space that tames the complexity.', 'Instead: 27 open research challenges.', 'In four categories: models, abstraction, testing, tools.', 'Today: what verification is, why autonomy breaks it, why we need it anyway.'],
    vo: "In 2014, a working group met with a simple hope: roboticists, computer scientists, engineers, verification specialists, and at least one translator. {s1} They would explain their problem to the mathematicians, who would find a mathematical space to tame its complexity, or prove that none could exist. {s2} That's not what happened. What came out was a list of twenty-seven open research challenges, {s3} in four categories: models, abstraction, testing, and tools. {s4} So today: what verification is, why autonomy breaks it, and why we need it anyway.",
    why: 'Sets the stakes honestly: this is an unsolved problem, and the video is a map of why.',
    svg: () => t(60, 82, '2014', { s: 44, w: 800 }) +
      FIELDS.map(([l, x]) => person(x + 20, 200, { k: 0.9, l, ls: 12, lc: l === 'mathematics' ? 'v' : 'd' })).join('') +
      frag(1, arr(650, 200, 700, 200, 'v') + box(706, 140, 260, 120, 'v', { dash: 1, fo: 0.04 }) + t(836, 192, 'a mathematical space', { a: 'middle', s: 16, c: 'v' }) + t(836, 216, 'that tames the complexity?', { a: 'middle', s: 16, c: 'v' })) +
      frag(2, cross(940, 160, 'r', 30) + t(60, 395, '27', { s: 80, w: 800, c: 'a' }) + t(175, 385, 'open research challenges', { s: 26, w: 700 })) +
      frag(3, [['models', 175], ['abstraction', 290], ['testing', 432], ['tools', 540]].map(([l, x]) => pill(x, 404, l, 'a', { s: 15 })).join('')) +
      frag(4, t(60, 500, 'Today: what verification is · why autonomy breaks it · why we need it anyway', { s: 19, c: 'c', w: 600 })) });

  /* ============ S1 · What verification is ============ */
  const vvCard = (x, title, a, b, la, lb, hi) => box(x, 130, 280, 240, hi ? 'c' : 's', { fo: hi ? 0.1 : 0.04, sw: hi ? 3 : 2 }) + t(x + 140, 172, title, { a: 'middle', s: 24, w: 800, c: hi ? 'c' : 'i' }) +
    a + b + t(x + 140, 272, '⇄', { a: 'middle', s: 30, c: 'd' }) + t(x + 62, 345, la, { a: 'middle', s: 14, c: 'd', w: 600 }) + t(x + 218, 345, lb, { a: 'middle', s: 14, c: 'd', w: 600 });
  add({ s: 1, d: 31, ti: 'Three checks', b: 'S1.1',
    tech: 'Three cards build left to right, each with two icons and a ⇄ between them. Card 1 "Validate": a person (what it’s for) ⇄ a lilac requirements sheet. Card 2 "Verify": the requirements sheet ⇄ a blue design sheet. Card 3 "Validate": a blue rover (the finished system) ⇄ a person (users’ needs). Step 4: the middle card lights teal; caption "verification: the middle step".',
    mo: ['Three checks.', 'Validate: requirements against purpose.', 'Verify: the design against the requirements.', 'Validate: the finished system against users’ needs.', 'Verification is the middle step.'],
    vo: "Building anything that matters involves three checks. {s1} First, validate: does the list of requirements match what the system is for? {s2} Second, verify: once it's designed, does the design, or a model of it, meet those requirements? {s3} Third, validate again: does the finished system meet its users' real needs? {s4} Verification is the middle step, and it's the one this story is about.",
    why: 'Places verification precisely before saying why it is hard.',
    svg: () => hd('Three checks') +
      frag(1, vvCard(30, 'Validate', person(92, 280, { k: 1.2 }), doc(212, 235, 72, 90, null), 'what it’s for', 'requirements')) +
      frag(2, vvCard(360, 'Verify', doc(386, 235, 72, 90, null), doc(542, 235, 72, 90, null, null, { c: 'b' }), 'requirements', 'design')) +
      frag(3, vvCard(690, 'Validate', rover(752, 285), person(908, 280, { k: 1.2 }), 'the system', 'users’ needs')) +
      frag(4, box(360, 130, 280, 240, 'c', { fo: 0.08, sw: 4 }) + t(500, 420, 'verification: the middle step', { a: 'middle', s: 22, c: 'c', w: 700 })) });

  add({ s: 1, d: 28, ti: 'What comes out', b: 'S1.2',
    tech: 'A definition card across the top. Step 1: three teal pills, safety, security, ethics. Step 2: teal evidence sheets fan in and stack into a folder labelled "assurance case". Step 3: two lines contrasting validation ("the right thing") with verification ("the thing right", teal).',
    mo: ['Verification: gaining confidence that a design is correct, or has certain properties.', 'Usually properties about safety, security, ethics.', 'The evidence becomes an assurance case.', 'Validation: the right thing. Verification: the thing right.'],
    vo: "Verification is the process of gaining confidence that a design is correct, or that it has certain properties. {s1} Usually properties about safety, security, or ethics. {s2} The evidence piles up into an assurance case: the argument that the system really has those properties. {s3} A handy way to keep the two apart: validation asks whether we're building the right thing. Verification asks whether we're building the thing right.",
    why: 'A definition, immediately made concrete by what it produces.',
    svg: () => result(60, 80, 880, 'Verification: gaining confidence that a design is correct,\nor that it has certain properties.', { label: 'definition', s: 21 }) +
      frag(1, pill(60, 200, 'safety', 'c', { s: 16 }) + pill(170, 200, 'security', 'c', { s: 16 }) + pill(300, 200, 'ethics', 'c', { s: 16 })) +
      frag(2, [0, 1, 2, 3].map(i => doc(640 + i * 14, 190 + i * 12, 120, 140, null, null, { c: 'c', fo: 0.12 })).join('') + t(745, 380, 'assurance case', { a: 'middle', s: 17, c: 'c', w: 700 })) +
      frag(3, t(60, 430, '{i|Validation:} are we building the right thing?', { s: 23, c: 'd' }) + t(60, 475, '{c|Verification:} are we building the thing right?', { s: 23, c: 'd' })) });

  /* ============ S2 · What counts as autonomous ============ */
  add({ s: 2, d: 42, ti: 'Two conditions', b: 'S2.1',
    tech: 'Heading "An autonomous system" in blue. Step 1: clause ① types in. Step 2: clause ② types in with "intractably complex" in amber. Step 3: robots that move (rover, drone, AUV). Step 4: immobots that stay put (a box with a screen giving off waves, a fixed arm). Step 5: a small team (rover, drone, person) joined by dashed links.',
    mo: ['An autonomous system…', '① makes decisions from local information about its environment', '② and has an intractably complex interaction with it.', 'Robots: they move through their world.', 'Immobots: they stay put and change their surroundings.', 'Teams, humans included, with one brain or many.'],
    vo: "What counts as an autonomous system? Two conditions. {s1} It makes decisions based on local information about its environment, {s2} and its interaction with that environment is intractably complex. That second clause is the point: it picks out exactly the systems where verification gets hard. {s3} Some move through their world: robots. {s4} Some stay put, but change their surroundings, like a factory cell. Those are called immobots. {s5} And they come in teams, sometimes with humans in them, with the decisions made in one place, or spread across them all.",
    why: 'The definition that decides which systems the rest of the video is about.',
    svg: () => t(60, 70, 'An autonomous system', { s: 26, w: 800, c: 'b' }) +
      frag(1, t(60, 112, '① makes decisions from local information about its environment', { s: 20 })) +
      frag(2, t(60, 146, '② and has an {a|intractably complex} interaction with it', { s: 20 })) +
      frag(3, rover(120, 290) + drone(270, 270) + auv(430, 290) + t(275, 360, 'robots: move through their world', { a: 'middle', s: 15, c: 'b', w: 600 })) +
      frag(4, immobot(640, 280) + arm(800, 285, { k: 0.85 }) + t(720, 360, 'immobots: stay put, change their surroundings', { a: 'middle', s: 15, c: 'b', w: 600 })) +
      frag(5, line(170, 452, 270, 440, 'c', { dash: 1 }) + line(270, 440, 370, 452, 'c', { dash: 1 }) + line(170, 452, 370, 452, 'c', { dash: 1 }) +
        rover(170, 455, { k: 0.65 }) + drone(270, 440, { k: 0.65 }) + person(370, 458, { k: 0.8 }) +
        t(440, 458, 'teams, humans included: one brain, or many', { s: 15, c: 'b', w: 600 })) });

  add({ s: 2, d: 39, ti: 'Where does the system end?', b: 'S2.2',
    tech: 'A blue robot arm inside a dashed blue system boundary; the list of what a system includes on the right. A cup on a table just outside the gripper; a spare gripper on a rack at the far left. Step 1: the two questions. Step 2: pause beat. Step 3: the cup is labelled "environment" (amber); the boundary redraws to take in the rack, "system, attached or not"; "no" and "yes" answer the questions.',
    mo: ['The system: hardware, software, perception, actuation, communications, decision-making.', 'Is the cup part of the system? Is the spare gripper?', 'Your turn. The ring counts 4, 3, 2, 1.', 'Cup: environment. Gripper: system, attached or not.'],
    vo: "So where does the system end? It's the hardware, software, perception, actuation, communications and decision-making, treated as one unit that acts in the world. {s1} A robot picks up a cup. Is the cup part of the system? And its tool changer keeps a spare gripper on a rack. Is that? {s2} Your turn. <gap 4> {s3} The cup is environment. The spare gripper is part of the system, whether or not it's attached.",
    why: 'A quick check that the definition of "system" is understood; boundaries decide what must be verified.',
    pause: PAUSE,
    svg: () => box(200, 170, 200, 230, 'b', { dash: 1, fo: 0.03 }) + arm(300, 320, { k: 1.6 }) +
      line(392, 300, 540, 300, 's') + path('M424 300 L428 270 H452 L456 300 Z', 'a', { fill: 'a', fo: 0.3 }) + path('M454 278 Q468 285 453 292', 'a', { sw: 2 }) + cap(440, 325, 'cup', { a: 'middle', s: 13 }) +
      line(60, 300, 170, 300, 's') + rect(104, 284, 22, 14, 'b', 0.3, { sw: 2 }) + path('M108 284 L100 266 M122 284 L130 266', 'b', { sw: 3 }) + cap(115, 325, 'spare gripper', { a: 'middle', s: 13 }) +
      t(600, 140, 'The system', { s: 19, c: 'b', w: 700 }) + t(600, 172, 'hardware · software · perception', { s: 16 }) + t(600, 198, 'actuation · communications', { s: 16 }) + t(600, 224, 'decision-making', { s: 16 }) +
      frag(1, t(600, 300, 'Is the cup part of the system?', { s: 18 }) + t(600, 336, 'Is the spare gripper?', { s: 18 })) +
      pause(2, 'Your turn.', 930, 62, 760, 430) +
      frag(3, box(50, 160, 360, 250, 'b', { dash: 1, fo: 0.02, sw: 2.6 }) + t(230, 434, 'system, attached or not', { a: 'middle', s: 14, c: 'b', w: 700 }) +
        t(472, 347, 'environment', { a: 'middle', s: 14, c: 'a', w: 700 }) + t(885, 300, 'no', { s: 18, c: 'a', w: 800 }) + t(805, 336, 'yes', { s: 18, c: 'b', w: 800 })) });

  add({ s: 2, d: 37, ti: 'Users, operators, behavior', b: 'S2.3',
    tech: 'Two columns, "People" and "Behavior". Step 1: a user and an operator, with one-line descriptions. Step 2: a teal arrow from user down to operator: a user who invents a new task becomes an operator for it. Step 3: a rover tracing a dashed path, "behavior it exhibits". Step 4: a lilac rule sheet, "designed behavior". Step 5: an amber cloud at the bottom: unstructured world, right action uncertain.',
    mo: ['People and behavior.', 'User: controls it without knowing how it works. Operator: understands it and uses that.', 'A user who invents a new task becomes an operator for it.', 'Behavior it exhibits: the actions it chooses.', 'Designed behavior: the algorithm that picks actions.', 'For autonomy: an unstructured world, and an uncertain right action.'],
    vo: "Two more distinctions. {s1} A user controls the system without understanding the technology inside it. An operator understands that complexity, and uses it. {s2} And a user who gives the system a task its designers never imagined becomes an operator, for that task. {s3} The behavior a system exhibits is the actions it chooses in the world. {s4} The designed behavior is the algorithm that says which action to take in which situation. {s5} For autonomy, those situations are unstructured, and the right action is genuinely uncertain.",
    why: 'Vocabulary that the domain and trust sections lean on.',
    svg: () => t(60, 70, 'People', { s: 24, w: 800 }) + t(540, 70, 'Behavior', { s: 24, w: 800 }) +
      frag(1, person(110, 160) + t(160, 155, 'user', { s: 20, w: 700 }) + cap(160, 180, 'controls it, without knowing how it works', { s: 14 }) +
        person(110, 300) + t(160, 295, 'operator', { s: 20, w: 700 }) + cap(160, 320, 'understands the complexity, and uses it', { s: 14 })) +
      frag(2, arr(70, 195, 70, 262, 'c') + t(60, 385, 'a user who invents a new task', { s: 15, c: 'c' }) + t(60, 405, 'becomes an operator for that task', { s: 15, c: 'c' })) +
      frag(3, rover(590, 165, { k: 0.8 }) + path('M640 170 Q690 120 740 165 T840 160 T930 150', 'b', { dash: 1 }) + t(560, 225, 'behavior it exhibits: the actions it chooses', { s: 15 })) +
      frag(4, doc(560, 260, 120, 100, 'if … then …', null, { ts: 13 }) + t(700, 300, 'designed behavior:', { s: 15, w: 700 }) + t(700, 322, 'the algorithm that picks actions', { s: 15 })) +
      frag(5, cloud(700, 455, 240, 42) + t(700, 461, 'unstructured world · right action uncertain', { a: 'middle', s: 16, c: 'a', w: 600 })) });

  /* ============ S3 · Why the usual recipe breaks ============ */
  const PIL = [[360, ['an adequate', 'specification', 'exists']], [500, ['results', 'generalize', 'to the field']], [640, ['the work fits', 'a budget of', 'time and cost']]];
  const crack = x => path(`M${x - 8} 165 L${x + 10} 215 L${x - 10} 265 L${x + 8} 320 L${x - 6} 375`, 'r', { sw: 3.5 }) + cross(x, 155, 'r', 28);
  add({ s: 3, d: 37, ti: 'Three assumptions', b: 'S3.1',
    tech: 'A teal "Verify the design against the requirements" slab resting on three slate pillars, each labelled with an assumption underneath. Steps 1–3: each pillar cracks with a red zigzag and a ✗, and a red note appears on the right.',
    mo: ['Verification rests on three assumptions.', 'Autonomous systems are usually underspecified.', 'No theory says which behavior must be checked, so results don’t obviously generalize.', 'So there’s no way to bound how much testing is enough.'],
    vo: "Verification rests on three assumptions. There's an adequate specification to check against. What you learn in evaluation carries over to real operation. And the evaluation fits a limited budget of time and cost, while still cutting the risk enough. {s1} Autonomous systems are usually poorly specified, or underspecified. {s2} And we lack the theory to say which part of their behavior must be evaluated, so results don't obviously generalize. {s3} Which means there's no way to bound how much evaluation is enough.",
    why: 'The structural reason in three beats, each one a broken assumption.',
    svg: () => box(290, 90, 420, 58, 'c', { l: 'Verify the design against the requirements', ls: 17, fo: 0.1 }) + line(260, 380, 740, 380, 'd') +
      PIL.map(([x, ls]) => rect(x - 36, 150, 72, 228, 's', 0.16, { rx: 4, sw: 2 }) + ls.map((l, i) => t(x, 410 + i * 20, l, { a: 'middle', s: 14, c: 'd' })).join('')).join('') +
      frag(1, crack(360) + t(760, 200, 'usually underspecified', { s: 16, c: 'r', w: 700 })) +
      frag(2, crack(500) + t(760, 260, 'no theory to bound', { s: 16, c: 'r', w: 700 }) + t(760, 282, 'what must be tested', { s: 16, c: 'r', w: 700 })) +
      frag(3, crack(640) + t(760, 340, 'no way to know', { s: 16, c: 'r', w: 700 }) + t(760, 362, 'when it’s enough', { s: 16, c: 'r', w: 700 })) });

  add({ s: 3, d: 33, ti: 'Underspecified by design', b: 'S3.2',
    tech: 'The Spec and the World: a small lilac spec sheet at the left, a vast amber cloud labelled "every situation it might face". Step 1: a blue rover inside the cloud, "built to act here". Step 2: a dashed lilac arrow "checked against" from the spec, and a handful of teal test dots in one corner of the cloud, "what we tested". Step 3: the banner.',
    mo: ['The spec, and the world.', 'The system is built to act in the world.', 'But it can only be checked against the spec, at a few points.', 'Autonomy exists for the cases nobody wrote down.'],
    vo: "Here's the deeper reason. {s1} An autonomous system exists to choose a sensible action in circumstances nobody could list in advance. Its designers, by definition, don't know the details of what it will face. {s2} So a complete specification can't exist; if we could write one, we wouldn't need autonomy. And the situations we do test are a scatter of points, in a space we can't even bound. {s3} The challenge lies beyond the reach of today's tools.",
    why: 'The thesis of the video: the difficulty is built into what autonomy is for.',
    svg: () => doc(70, 175, 160, 120, 'the spec', null) + cloud(640, 270, 300, 175) + t(640, 420, 'every situation it might face', { a: 'middle', s: 16, c: 'a', w: 600 }) +
      frag(1, rover(660, 255, { k: 1.2 }) + t(660, 325, 'built to act here', { a: 'middle', s: 15, c: 'b', w: 700 })) +
      frag(2, arr(240, 235, 340, 235, 'v', { dash: 1 }) + t(242, 218, 'checked against', { s: 13, c: 'v' }) + dots(450, 205, 55, 38, 9, 'c', { seed: 11 }) + t(450, 268, 'what we tested', { a: 'middle', s: 14, c: 'c', w: 700 })) +
      frag(3, banner('Autonomy exists for the cases nobody wrote down.')) });

  /* ============ S4 · Who needs it ============ */
  add({ s: 4, d: 35, ti: 'Industry', b: 'S4.1',
    tech: 'Step 1: maker → blue product box → customer, with green ticks "meets expectations" and "no lawsuits". Step 2: three products: a robot vacuum (3.9 million shipped, Jan–Sep 2021), a milking robot, an industrial arm. Step 3: an amber coin and a short chain: investment needs a return, a return needs reduced risk, reduced risk needs verification.',
    mo: ['Industry.', 'Verification: the product meets expectations, without lawsuits.', 'Autonomy already pays: vacuums, milking robots, arms.', 'Investment needs a return; a return needs reduced risk.'],
    vo: "So who needs autonomous systems verified? Start with industry. {s1} Verification is how a company knows its product meets customers' expectations, and won't trigger lawsuits. {s2} And autonomy already pays. One brand of robot vacuum shipped three point nine million units in the first nine months of 2021, alongside milking robots and industrial arms. {s3} Venture capital keeps pouring in, and it wants a return. That return only comes when the risk of using the system is reduced, through verification and validation.",
    why: 'The economic motive, with real numbers.',
    svg: () => hd('Industry') +
      frag(1, person(110, 175, { l: 'maker' }) + arr(140, 175, 290, 175, 'd') + box(296, 135, 140, 80, 'b', { l: 'product', ls: 17 }) + arr(442, 175, 590, 175, 'd') + person(620, 175, { l: 'customer' }) +
        t(296, 260, '✓ meets expectations    ✓ no lawsuits', { s: 15, c: 'g', w: 700 })) +
      frag(2, vacuum(150, 370, { l: 'robot vacuum' }) + t(150, 446, '3.9 million shipped,', { a: 'middle', s: 13, c: 'a' }) + t(150, 464, 'Jan–Sep 2021', { a: 'middle', s: 13, c: 'a' }) +
        arm(320, 375, { k: 0.8, l: 'milking robot' }) + arm(470, 375, { k: 0.8, l: 'industrial arm' })) +
      frag(3, circle(740, 320, 30, 'a', { fo: 0.25, sw: 2.5 }) + t(740, 330, '$', { a: 'middle', s: 28, c: 'a', w: 800 }) +
        t(690, 395, 'investment → needs a return', { s: 16 }) + t(690, 425, 'a return → needs reduced risk', { s: 16 }) + t(690, 455, 'reduced risk → verification', { s: 16, c: 'c', w: 700 })) });

  add({ s: 4, d: 26, ti: 'Science', b: 'S4.2',
    tech: 'Two panels. Step 1 (left): one teal dot on an empty stage, "one impressive demo". Step 2 (right): a grid of twelve small contexts, each with its own cluster of dots, "reproducible, across many contexts". Step 3: a result card.',
    mo: ['Science.', 'One impressive demo is an anecdote.', 'Reproducible, and general across many contexts.', 'Verification makes robotics more scientific.'],
    vo: "Science needs it too. {s1} A single impressive demo is an anecdote. {s2} To show a system meets its requirements, its performance must be reproducible, and it must generalize to a broad range of contexts. That's what any science demands. {s3} So verification forces researchers to look at their own work with a critical eye.",
    why: 'The scientific motive, as a picture of evidence.',
    svg: () => hd('Science') +
      frag(1, box(60, 100, 400, 300, 's', { fo: 0.04 }) + circle(260, 240, 9, 'c') + t(260, 360, 'one impressive demo', { a: 'middle', s: 16, w: 600 }) + cap(260, 382, 'an anecdote', { a: 'middle', s: 14 })) +
      frag(2, box(540, 100, 400, 300, 's', { fo: 0.04 }) + [0, 1, 2, 3].map(i => [0, 1, 2].map(j => box(566 + i * 92, 120 + j * 72, 80, 62, 'k', { fo: 0.05, rx: 6 }) + dots(606 + i * 92, 151 + j * 72, 26, 18, 5, 'c', { r: 3.5, seed: 3 + i * 7 + j })).join('')).join('') +
        t(740, 360, 'reproducible, across many contexts', { a: 'middle', s: 16, w: 600 })) +
      frag(3, result(60, 430, 880, 'Verification makes robotics more scientific.', { label: 'so', c: 'c' })) });

  const PUB = [['design (where industry doesn’t)', 150, 1], ['test, verify, certify', 205, 1], ['deploy', 260, 2], ['regulate', 315, 2], ['set policy: which uses are acceptable', 370, 3]];
  add({ s: 4, d: 31, ti: 'The public interest', b: 'S4.3',
    tech: 'A government building on the left with lilac arrows fanning out to five roles: design, test/verify/certify (step 1), deploy, regulate (step 2), set policy (step 3). Step 4: a result card.',
    mo: ['The public interest.', 'Governments design, test, verify and certify.', 'They deploy and regulate.', 'They set policy.', 'How far we can verify is how far we can deploy and regulate.'],
    vo: "And then there's the public interest. Governments and other public bodies {s1} design autonomous systems where industry doesn't, and test, verify and certify them. {s2} They deploy them, and regulate them across every use. {s3} And they make the policy that says which uses are acceptable at all. {s4} So the degree to which these systems can be verified effectively sets the degree to which they can be deployed and regulated.",
    why: 'The strongest single claim about why the problem matters beyond industry.',
    svg: () => hd('The public interest') + building(180, 290) +
      [1, 2, 3].map(f => frag(f, PUB.filter(p => p[2] === f).map(([l, y]) => arr(265, 270, 410, y - 6, 'v') + t(420, y, l, { s: 18 })).join(''))).join('') +
      frag(4, result(60, 430, 880, 'How far we can verify these systems is how far we can deploy and regulate them.', { c: 'c', label: 'so' })) });

  /* ============ S5 · Governments as users ============ */
  const OODA = [['Observe', -135, -45], ['Orient', -45, 45], ['Decide', 45, 135], ['Act', 135, 225]];
  const LAYERS = [['Rules of Engagement', 'vary by nation'], ['Doctrine', 'varies by alliance'], ['Regulations (COLREGs)', 'if a nation observes them']];
  add({ s: 5, d: 41, ti: 'The OODA loop', b: 'S5.1',
    tech: 'A four-arc wheel, clockwise: Observe, Orient, Decide, Act, "OODA" at the centre. Step 1: Observe and Orient thicken in blue; Decide gets a dashed blue edge; caption. Step 2: three lilac layers stack on the right: Rules of Engagement, Doctrine, Regulations such as COLREGs, each with what it varies by. Step 3: "each layer: more requirements to verify".',
    mo: ['Observe, orient, decide, act.', 'Autonomy helps most with observe and orient; sometimes decide.', 'On top: rules of engagement, doctrine, regulations.', 'Each layer: more requirements to verify.'],
    vo: "Military users have a pressing need. They often think in terms of the OODA loop: observe, orient, decide, act. Close your loop faster than an adversary, and you have the advantage. {s1} Autonomy helps most with observing and orienting, and sometimes it can make the decision too. {s2} But on top of the technical loop sit rules of engagement, which vary by nation; doctrine, which varies by alliance; and regulations like the COLREGs, the collision rules at sea. {s3} Each one is another layer of requirements, and each makes verification more complex.",
    why: 'Shows how requirements pile up from outside the engineering.',
    svg: () => OODA.map(([l, a1, a2]) => { const [lx, ly] = P2(250, 290, 172, (a1 + a2) / 2); return arcA(250, 290, 125, a1 + 7, a2 - 7, 's') + t(lx, ly + 7, l, { a: 'middle', s: 19, w: 700 }); }).join('') +
      t(250, 300, 'OODA', { a: 'middle', s: 30, w: 800, c: 'd' }) +
      frag(1, arcA(250, 290, 125, -128, -52, 'b', { sw: 10 }) + arcA(250, 290, 125, -38, 38, 'b', { sw: 10 }) + `<path d="M${P2(250, 290, 125, 52).map(v => v.toFixed(1)).join(' ')} A125 125 0 0 1 ${P2(250, 290, 125, 128).map(v => v.toFixed(1)).join(' ')}" fill="none" stroke="${col('b')}" stroke-width="4" stroke-dasharray="6 8"/>` +
        t(250, 505, 'autonomy helps most here; sometimes it decides too', { a: 'middle', s: 14, c: 'b', w: 600 })) +
      frag(2, LAYERS.map(([a, b], i) => box(530, 120 + i * 78, 420, 60, 'v', { fo: 0.12 }) + t(548, 156 + i * 78, a, { s: 17, w: 700 }) + t(932, 156 + i * 78, b, { a: 'end', s: 14, c: 'd' })).join('')) +
      frag(3, t(530, 400, 'each layer: more requirements to verify', { s: 19, c: 'v', w: 700 })) });

  add({ s: 5, d: 37, ti: 'A thinking adversary', b: 'S5.2',
    tech: 'An amber environment cloud with a blue rover and a red figure, "adversary: intent unknown". Step 1: an uncertainty meter fills past a red threshold: "autonomy taken offline: defer to the operator". Step 2: an operator joins the rover inside a dashed blue boundary: "the operator becomes part of the autonomy". Step 3: a panel for other agencies (dams, power plants, reactors): hostile environment, not an intelligent one.',
    mo: ['An adversary whose intent must be guessed.', 'Past a threshold of uncertainty, the autonomy defers to the operator.', 'The operator becomes part of the system to verify.', 'Other agencies: a hostile environment, but not an intelligent one.'],
    vo: "Military systems also face an adversary, whose intent has to be guessed. {s1} When uncertainty climbs past a threshold, the autonomy may be taken offline, deferring to the operator's broader experience and judgment. {s2} At that point the operator is part of the autonomy, and the thing to verify is a hybrid of robot and human, where mistakes are very costly. {s3} Other agencies send robots to inspect dams, power plants and nuclear reactors. Those environments are hostile and hard to work around, but they aren't deliberately trying to win.",
    why: 'Two kinds of hostile environment, and the human folded into the system.',
    svg: () => hd('A thinking adversary') + cloud(250, 300, 210, 150) + rover(210, 330, { k: 0.9 }) + person(372, 230, { c: 'r', l: 'adversary', lc: 'r', ls: 13 }) + t(372, 292, 'intent unknown', { a: 'middle', s: 13, c: 'r' }) +
      frag(1, box(520, 110, 40, 220, 's', { fo: 0.04, rx: 6 }) + rect(523, 140, 34, 187, 'a', 0.4) + line(505, 175, 575, 175, 'r', { sw: 3 }) + t(582, 180, 'threshold', { s: 13, c: 'r', w: 700 }) +
        cap(540, 352, 'uncertainty', { a: 'middle', s: 13 }) + t(610, 240, 'autonomy taken offline:', { s: 16, w: 700 }) + t(610, 262, 'defer to the operator', { s: 16 })) +
      frag(2, box(70, 160, 210, 230, 'b', { dash: 1, fo: 0.03 }) + person(120, 220, { k: 0.9 }) + t(610, 310, 'the operator becomes', { s: 16, c: 'b', w: 700 }) + t(610, 332, 'part of the autonomy', { s: 16, c: 'b', w: 700 })) +
      frag(3, box(520, 395, 430, 95, 's', { fo: 0.05 }) + t(540, 428, 'Other agencies: dams, power plants, reactors', { s: 16, w: 700 }) + t(540, 458, 'a hostile environment, but not an intelligent one', { s: 15, c: 'a' })) });

  add({ s: 5, d: 43, ti: 'Consumers, the public good, standards', b: 'S5.3',
    tech: 'A row of regulated machines (two cars, a convoy, an arm) and a note on regulation and standards bodies such as NIST. Step 1: a pill for the public good: ethics verified too. Steps 2–4: three question cards: a crowd of vacuums around a person, a low battery, a row of falling dominoes.',
    mo: ['Regulated: cars, transit, ships, convoys, factory arms; standards bodies such as NIST.', 'Serving the public good: ethics and morals verified too.', 'Each robot avoids people. Is a crowd of them safe?', 'Is it safe in low-power mode?', 'Could it set off a cascade?'],
    vo: "Governments also regulate what consumers and companies use: self-driving cars and transit, cargo ships and truck convoys, robot arms on factory floors. Standards bodies, like NIST in the US, are working out how to verify autonomy. {s1} When a system serves the public good, its ethical and moral implications have to be verified too. {s2} And public safety raises subtler questions. Each robot avoids people; is a crowd of them still safe? {s3} Is it safe in low-power mode? {s4} Could its interaction with the world set off a cascade of events that ends somewhere unsafe?",
    why: 'Turns regulation into concrete questions that a specification would have to answer.',
    svg: () => hd('Consumers, standards, the public good') + car(100, 155, { k: 0.8 }) + car(205, 155, { k: 0.65 }) + car(280, 155, { k: 0.65 }) + arm(390, 150, { k: 0.7 }) +
      t(480, 140, 'regulated for safety and function;', { s: 16 }) + t(480, 166, 'standards bodies such as NIST', { s: 16, c: 'v', w: 700 }) +
      frag(1, pill(60, 210, 'serving the public good: ethics and morals are verified too', 'v', { s: 15 })) +
      frag(2, box(60, 280, 280, 200, 's', { fo: 0.04 }) + t(80, 310, 'Each one avoids people.', { s: 15 }) + t(80, 332, 'Is a crowd of them safe?', { s: 15, w: 700 }) +
        [[130, 400], [200, 380], [260, 420], [150, 450], [240, 460], [105, 440]].map(([x, y]) => vacuum(x, y, { k: 0.38 })).join('') + person(190, 430, { k: 0.7 })) +
      frag(3, box(360, 280, 280, 200, 's', { fo: 0.04 }) + t(380, 310, 'Is it safe in', { s: 15 }) + t(380, 332, 'low-power mode?', { s: 15, w: 700 }) +
        box(440, 380, 110, 50, 'd', { fo: 0.04, rx: 6 }) + rect(553, 395, 8, 20, 'd', 0.6) + rect(446, 386, 20, 38, 'r', 0.6)) +
      frag(4, box(660, 280, 280, 200, 's', { fo: 0.04 }) + t(680, 310, 'Could it set off', { s: 15 }) + t(680, 332, 'a cascade?', { s: 15, w: 700 }) +
        [0, 1, 2, 3, 4].map(i => `<rect x="${700 + i * 42}" y="380" width="14" height="70" rx="2" fill="${col('r')}" fill-opacity=".35" stroke="${col('r')}" stroke-width="2" transform="rotate(${i * 14} ${714 + i * 42} 450)"/>`).join('')) });

  /* ============ S6 · Every domain fails differently ============ */
  const MACH = [[140, 'ground', x => rover(x, 200, { k: 1.2 })], [380, 'air', x => drone(x, 195, { k: 1.25 })], [620, 'sea', x => auv(x, 200, { k: 1.1 })], [860, 'space', x => sat(x, 200, { k: 1.05 })]];
  add({ s: 6, d: 37, ti: 'The Off Switch', b: 'S6.1',
    tech: 'The Off Switch: four machines in a row (ground rover, quadcopter, AUV, satellite), each labelled and with a green ON switch. Step 1: the question. Step 2: pause beat. Step 3: every switch flips OFF; outcomes: the rover "stops ✓", the drone drops along a red arrow, "falls ✗", the AUV rises along a green arrow, "surfaces ✓" with "help may be weeks away", the satellite drifts along a red dashed curve, "drifts on ✗".',
    mo: ['Four machines, all running.', 'Cut the power. Which ones end up safe?', 'Your turn. The ring counts 4, 3, 2, 1.', 'Ground: stops ✓. Air: falls ✗. Sea: surfaces ✓. Space: drifts on ✗.'],
    vo: "Each domain brings its own risks. Here's a quick test. {s1} Cut the power to each of these. Which ones end up safe? {s2} Your turn. <gap 4> {s3} The ground robot stops, and that's usually safe. The drone falls out of the sky. The underwater vehicle can float to the surface, which is safe enough, though help may be weeks away. And the satellite just keeps going, on a path nobody can predict.",
    why: 'One test that sorts the domains by their safe state, before each is explored.',
    pause: PAUSE,
    svg: () => MACH.map(([x, l, f]) => f(x) + t(x, 268, l, { a: 'middle', s: 17, c: 'd', w: 700 }) + pswitch(x - 10, 310, true)).join('') +
      frag(1, t(500, 440, 'Cut the power. Which ones end up safe?', { a: 'middle', s: 25, w: 700 })) +
      pause(2, 'Your turn.', 930, 62, 500, 490) +
      frag(3, MACH.map(([x]) => blank(x - 40, 294, 110, 34) + pswitch(x - 10, 310, false)).join('') +
        t(140, 370, 'stops ✓', { a: 'middle', s: 19, c: 'g', w: 800 }) +
        arr(450, 175, 450, 250, 'r', { sw: 3 }) + t(380, 370, 'falls ✗', { a: 'middle', s: 19, c: 'r', w: 800 }) +
        arr(690, 240, 690, 150, 'g', { sw: 3 }) + t(620, 370, 'surfaces ✓', { a: 'middle', s: 19, c: 'g', w: 800 }) + cap(620, 392, 'help may be weeks away', { a: 'middle', s: 13 }) +
        path('M915 200 Q972 212 990 262', 'r', { dash: 1, sw: 3 }) + t(860, 370, 'drifts on ✗', { a: 'middle', s: 19, c: 'r', w: 800 })) });

  add({ s: 6, d: 42, ti: 'Ground', b: 'S6.2',
    tech: 'Step 1: three safe stops, each with a ✓: a car at the roadside, a vacuum stalled mid-floor beside a red toy brick, a security rover upside down in an amber fountain. Step 2: two unsafe stops with ✗: a car dead in a fast lane (lane dashes, traffic arrows), a walking robot frozen mid-stride. Step 3: ground robots among people. Step 4: the trade-off as a result card.',
    mo: ['Ground: switching off is usually safe.', 'Roadside, mid-floor, face down in a fountain: fine.', 'Dead in the fast lane, or mid-stride: not fine.', 'Ground robots share our space.', 'Stopping is less often wrong; hurting someone is more likely.'],
    vo: "On the ground, removing power usually leaves a safe, stopped robot. {s1} A self-driving car parked at the roadside. A robot vacuum stalled mid-floor, far easier to spot than a stray Lego brick. A security robot face down in a mall fountain: more tourist attraction than danger. {s2} But a car that shuts down in the fast lane isn't safe, and a walking robot can't just stop mid-stride. {s3} Ground robots also share our space: nursing robots, delivery robots, surgical robots, vacuums. {s4} Stopping is less often the wrong answer here. But hurting a person is more likely.",
    why: 'Shows that even the easy domain has exceptions, and introduces people as the main ground risk.',
    svg: () => hd('Ground: switching off is usually safe') +
      frag(1, line(70, 200, 200, 200, 's') + car(130, 182, { k: 0.85 }) + check(130, 238) + cap(130, 262, 'parked at the roadside', { a: 'middle', s: 13 }) +
        vacuum(310, 180, { k: 0.8 }) + rect(352, 186, 16, 12, 'r', 0.8, { rx: 2 }) + check(310, 238) + cap(310, 262, 'stalled mid-floor', { a: 'middle', s: 13 }) +
        `<ellipse cx="490" cy="198" rx="72" ry="17" fill="${col('a')}" fill-opacity=".15" stroke="${col('a')}" stroke-width="2"/>` + `<g transform="rotate(160 490 182)">${rover(490, 182, { k: 0.75 })}</g>` + check(490, 238) + cap(490, 262, 'face down in a fountain', { a: 'middle', s: 13 })) +
      frag(2, line(640, 160, 960, 160, 'd', { dash: 1 }) + line(640, 210, 960, 210, 'd', { dash: 1 }) + arr(650, 172, 700, 172, 'r', { sw: 2 }) + arr(650, 198, 690, 198, 'r', { sw: 2 }) + car(760, 192, { k: 0.75 }) + cross(760, 238) + cap(760, 262, 'dead in the fast lane', { a: 'middle', s: 13 }) +
        walker(900, 175, { k: 0.85, stride: 1 }) + cross(900, 238) + cap(900, 262, 'stopped mid-stride', { a: 'middle', s: 13 })) +
      frag(3, person(100, 350) + vacuum(185, 360, { k: 0.6 }) + rover(270, 355, { k: 0.7 }) + person(355, 350) + arm(440, 350, { k: 0.6 }) +
        t(500, 358, 'nursing, delivery, surgery, cleaning: in our spaces', { s: 16, w: 600 })) +
      frag(4, result(60, 425, 880, 'Stopping is less often the wrong answer here; hurting someone is more likely.', { c: 'a', label: 'the trade' })) });

  const ORB = 'M40 330 Q480 -20 980 230';
  add({ s: 6, d: 37, ti: 'Space', b: 'S6.3',
    tech: 'Earth as a large slate arc at the bottom left, a dashed orbit, a satellite on it. Step 1: arrows down to Earth: "navigation · phone service", and a red dashed re-entry path. Step 2: a ground station with two teal lines up to the orbit (a contact window) and the fault-management note. Step 3: a cluster of small satellites further along the orbit, with their note.',
    mo: ['Space: no retrieval, no repair.', 'Far from everyone, but a failure can reach everyone.', 'Fault management: keep contact in each window, behave predictably out of contact.', 'Small satellites: cheaper, riskier; still debris, still a nuisance to astronomers.'],
    vo: "Space is the opposite. Once deployed, a spacecraft can't be retrieved or repaired, and even a dead one can do damage just by drifting. {s1} It may be far from everyone, yet a failure can knock out navigation or phone service, or come crashing back to Earth. {s2} So fault management matters: stay in contact during every available window, and behave predictably while out of contact. {s3} Small satellites are cheaper and riskier, but even they bother astronomers, and threaten bigger missions with debris.",
    why: 'The remote, unrepairable extreme: a contrast with ground.',
    svg: () => hd('Space: no retrieval, no repair') + `<circle cx="300" cy="930" r="470" fill="${col('s')}" fill-opacity=".08" stroke="${col('s')}" stroke-width="2"/>` +
      path(ORB, 'd', { dash: 1, sw: 1.6 }) + sat(685, 134) +
      frag(1, arr(660, 165, 470, 445, 'b', { sw: 2 }) + t(330, 500, 'navigation · phone service', { a: 'middle', s: 17, w: 600 }) +
        path('M700 165 Q690 330 560 470', 'r', { dash: 1, sw: 3 }) + t(590, 500, 're-entry', { s: 16, c: 'r', w: 700 })) +
      frag(2, path('M318 470 L330 452 L342 470 Z', 'c', { fill: 'c', fo: 0.4, sw: 2 }) + line(330, 452, 430, 125, 'c', { dash: 1 }) + line(330, 452, 565, 122, 'c', { dash: 1 }) +
        t(745, 260, 'fault management:', { s: 16, c: 'c', w: 700 }) + t(745, 284, 'keep contact in every window,', { s: 15 }) + t(745, 306, 'behave predictably out of it', { s: 15 })) +
      frag(3, sat(250, 178, { k: 0.35 }) + sat(285, 196, { k: 0.3 }) + sat(220, 205, { k: 0.3 }) + t(100, 260, 'small satellites: cheaper, riskier;', { s: 15 }) + t(100, 282, 'still debris, still trouble for astronomers', { s: 15 })) });

  add({ s: 6, d: 43, ti: 'Sea', b: 'S6.4',
    tech: 'A slate ice slab on a wavy surface, an operator on the ice, a blue AUV below, a bumpy seabed. Step 1: a dashed teal link from operator to AUV, broken by a red ✗; card 1. Step 2: a fuzzy grey contact with an amber "?"; card 2. Step 3: a second AUV resting on the seabed, crusted with growth, storm arrows above it; card 3. Step 4: the teal takeaway.',
    mo: ['Sea: underwater autonomy.', 'Almost no communication: it has to figure things out itself.', 'Poor sensing, yet high-stakes decisions.', 'Persistence: weeks to years on the seabed.', 'Verify it for day one, and for the day after the storm.'],
    vo: "At sea, three things make underwater autonomy special. {s1} Communication: under ice, the operator can barely reach the vehicle, so when something goes wrong, it has to figure it out itself. {s2} Sensing: the signal-to-noise ratio is poor, yet a high-stakes decision, like whether a contact is friendly, may rest on it. {s3} And persistence: some vehicles sit on the seabed for months or years, crusted with growth, shoved around by storms, their landmarks gone. {s4} So it isn't enough to verify it on day one. It has to work after the storm.",
    why: 'Three concrete properties that break short-term verification.',
    svg: () => hd('Sea: underwater autonomy') + path('M40 120 Q80 110 120 120 T200 120 T280 120 T360 120 T440 120 T520 120 T600 120', 's', { sw: 2 }) +
      rect(80, 112, 300, 26, 's', 0.25, { rx: 4, sw: 2 }) + person(200, 92, { k: 0.6 }) + auv(300, 262, { k: 1.2 }) +
      path('M40 480 Q120 455 200 478 T360 470 T520 482 T600 470', 'd', { sw: 2 }) +
      frag(1, line(205, 115, 290, 235, 'c', { dash: 1 }) + cross(250, 180, 'r', 22) + card(640, 80, 320, 95, '1 · Almost no communication', ['under ice, it must figure it out itself'], 'b', { sans: 1, bs: 15 })) +
      frag(2, dots(490, 330, 42, 26, 16, 'd', { r: 3.5, seed: 5 }) + t(490, 340, '?', { a: 'middle', s: 30, c: 'a', w: 800 }) + card(640, 190, 320, 95, '2 · Poor sensing', ['low signal-to-noise: is that contact friendly?'], 'b', { sans: 1, bs: 14 })) +
      frag(3, auv(190, 452, { k: 0.7 }) + crust(190, 452) + arr(120, 405, 165, 425, 'a') + arr(270, 400, 240, 425, 'a') + card(640, 300, 320, 95, '3 · Persistence', ['days, weeks, even years on the seabed'], 'b', { sans: 1, bs: 15 })) +
      frag(4, t(640, 445, 'Verify it for day one, and for', { s: 18, c: 'c', w: 700 }) + t(640, 470, 'the day after the storm.', { s: 18, c: 'c', w: 700 })) });

  add({ s: 6, d: 33, ti: 'Air', b: 'S6.5',
    tech: 'A drone with a dashed descent path to a landing pad, "when? where? how?" along the path. Step 1: "…even with no air traffic control, and a major failure on board". Step 2: a crop-sprayer drone over field rows vs a jet with a row of passenger windows. Step 3: the amber note on rare emergencies.',
    mo: ['Air: safe means landing.', '…even with no air traffic control and a major failure.', 'A crop sprayer over empty fields is not a jet full of passengers.', 'The hardest cases: rare emergencies left to a pilot’s judgment.'],
    vo: "In the air, the safe state isn't off. It's down. {s1} And a safe landing needs decisions about when, where, and how, even with no air traffic control, and a major failure on board. {s2} A crop sprayer over empty fields faces very different rules from a jet full of passengers. {s3} The hardest cases are the rare emergencies we've always left to a pilot's judgment. Deciding whether a machine will make the right call there is extraordinarily difficult.",
    why: 'The domain where the safe state is itself a complex maneuver.',
    svg: () => hd('Air: safe means landing') + drone(170, 150, { k: 1.1 }) + path('M200 180 Q330 210 380 380', 'b', { dash: 1 }) +
      `<ellipse cx="390" cy="410" rx="60" ry="14" fill="${col('g')}" fill-opacity=".15" stroke="${col('g')}" stroke-width="2"/>` + t(390, 416, 'H', { a: 'middle', s: 16, c: 'g', w: 800 }) +
      t(290, 205, 'when?', { s: 15, c: 'a', w: 700 }) + t(345, 265, 'where?', { s: 15, c: 'a', w: 700 }) + t(375, 325, 'how?', { s: 15, c: 'a', w: 700 }) +
      frag(1, t(540, 130, '…even with no air traffic control,', { s: 17 }) + t(540, 154, 'and a major failure on board', { s: 17 })) +
      frag(2, drone(610, 250, { k: 0.8 }) + [0, 1, 2, 3].map(i => line(550, 300 + i * 10, 680, 300 + i * 10, 'a', { sw: 1.5, op: 0.5 })).join('') + cap(615, 362, 'over empty fields', { a: 'middle', s: 14 }) +
        jet(840, 270, 1.05) + cap(840, 362, 'a jet full of passengers', { a: 'middle', s: 14 })) +
      frag(3, t(540, 430, 'The hardest cases: rare emergencies', { s: 18, c: 'a', w: 700 }) + t(540, 455, 'always left to a pilot’s judgment', { s: 18, c: 'a', w: 700 })) });

  /* ============ S7 · People in the loop ============ */
  add({ s: 7, d: 21, ti: 'Keep them apart', b: 'S7.1',
    tech: 'Step 1: a robot arm inside a dashed fence with posts, a person outside; caption. Step 2: a big robot vacuum with "slow" and "rounded edges" annotations; caption.',
    mo: ['People.', 'Factories: separation. No entry while the robot runs.', 'Where separation is impossible: make it harmless.'],
    vo: "Then there are people. {s1} Factories solve the problem by separation: robots work in areas humans may not enter while they're running. {s2} Where separation isn't possible, robots are built to be harmless. A robot vacuum is too slow to injure anyone, and it's all rounded edges.",
    why: 'The two classic strategies, before the cases where neither applies.',
    svg: () => hd('People in the loop') +
      frag(1, box(70, 110, 360, 280, 'd', { dash: 1, fo: 0.02, rx: 4 }) + [70, 190, 310, 430].map(x => rect(x - 4, 102, 8, 20, 'd', 0.6)).join('') + arm(250, 285, { k: 1.4 }) + person(520, 300) +
        t(70, 440, 'factories: no entry while it runs', { s: 18, w: 600 })) +
      frag(2, vacuum(780, 250, { k: 1.7 }) + arr(700, 330, 740, 300, 'd') + t(640, 350, 'slow', { s: 17, c: 'g', w: 700 }) + arr(890, 330, 845, 290, 'd') + t(860, 350, 'rounded edges', { s: 17, c: 'g', w: 700 }) +
        t(620, 440, 'can’t separate? build it harmless', { s: 18, w: 600 })) });

  add({ s: 7, d: 43, ti: 'Harm isn’t only injury', b: 'S7.2',
    tech: 'Three panels. Step 1: a convoy (car) behind a scout rover on a bumpy road; an operator’s screen showing a jagged feed; red "operators made sick". Step 2: three red interface cards: wrong information; right information, wrong way; right information, wrong time. Step 3: a spacecraft closing on an amber asteroid, "control handed over… never handed back".',
    mo: ['Harm isn’t only injury.', 'A shaky feed watched in a shaking vehicle: sick operators.', 'Interfaces: wrong information, wrong way, wrong time.', 'DART: control handed over, never handed back.'],
    vo: "But safety isn't only about not getting hurt. {s1} One robot scouted ahead of a convoy on rough roads, while an operator in the convoy watched its video. The bouncing feed, seen from a bouncing vehicle, left the operators extremely nauseous. {s2} Interfaces matter: they can undermine trust by showing the wrong information, the right information the wrong way, or the right information at the wrong time. {s3} And sometimes control is handed over for good. On the DART mission's final approach, the spacecraft took control, and the only way it ended was impact.",
    why: 'Widens "safety" to the human experience of using the system.',
    svg: () => hd('Harm isn’t only injury') +
      frag(1, path('M40 260 Q70 250 100 262 T160 258 T220 264 T280 256 T330 262', 's', { sw: 2 }) + car(100, 240, { k: 0.6 }) + rover(270, 235, { k: 0.6 }) +
        box(60, 100, 170, 95, 'p', { fo: 0.05, rx: 6 }) + path('M75 160 L95 130 L110 170 L130 120 L150 165 L170 125 L190 160 L215 135', 'b', { sw: 2 }) + line(145, 195, 145, 212, 'p') +
        t(60, 305, 'operators made sick', { s: 16, c: 'r', w: 700 }) + cap(60, 330, 'a convoy scout', { s: 14 })) +
      frag(2, ['wrong information', 'right information, wrong way', 'right information, wrong time'].map((l, i) => box(370, 100 + i * 66, 270, 50, 'r', { l, ls: 15, fo: 0.08 })).join('') + cap(370, 330, 'interfaces', { s: 14 })) +
      frag(3, circle(905, 210, 36, 'a', { fo: 0.25, sw: 2 }) + sat(745, 150, { k: 0.65 }) + arr(790, 165, 860, 195, 'b', { dash: 1 }) +
        t(690, 300, 'control handed over…', { s: 16, w: 600 }) + t(690, 322, 'never handed back', { s: 16, c: 'r', w: 700 }) + cap(690, 348, 'DART’s final approach', { s: 14 })) });

  add({ s: 7, d: 35, ti: 'Bystanders and stages', b: 'S7.3',
    tech: 'Three panels. Step 1: a small robot between strangers: "carried along by kind strangers" (green) "…then destroyed by others" (red). Step 2: a stage with a spotlight, a robot on it, audience heads; "project the right emotion": how do you specify it? and a red note on the stage edge. Step 3: a delivery rover carrying an amber box, with five requirements listed.',
    mo: ['Bystanders and stages.', 'A hitchhiking robot: helped, then destroyed.', 'A robot actor: specify “the right emotion”? Mind the stage edge.', 'A delivery robot: laws, drunk patrons, predictability, theft, harm.'],
    vo: "Bystanders interact with robots too. {s1} A robot hitchhiking around the world was carried along by kind strangers, then destroyed by malicious ones. {s2} On stage, how do you specify projecting the right emotion? And who keeps the crew, the cast and the audience safe if the robot misjudges the edge of the stage? {s3} A delivery robot has to obey traffic laws, steer around drunk patrons, act predictably, protect itself from theft, and harm no one.",
    why: 'Shows tasks that resist specification, and people nobody designed for.',
    svg: () => hd('Bystanders and stages') +
      frag(1, person(90, 200) + rover(185, 205, { k: 0.8 }) + person(280, 200) + t(60, 290, '{g|carried along by kind strangers…}', { s: 15, w: 600 }) + t(60, 314, '{r|…then destroyed by others}', { s: 15, w: 600 })) +
      frag(2, path('M500 100 L440 260 H560 Z', 'a', { fill: 'a', fo: 0.08, sw: 0.5 }) + line(380, 262, 620, 262, 's', { sw: 3 }) + walker(500, 225, { k: 0.75 }) +
        [400, 440, 480, 520, 560, 600].map(x => circle(x, 300, 9, 'p', { fo: 0.6 })).join('') +
        t(380, 345, '“project the right emotion”:', { s: 15, w: 600 }) + t(380, 367, 'how do you specify that?', { s: 15 }) + t(380, 395, 'and the stage edge?', { s: 15, c: 'r', w: 700 })) +
      frag(3, rover(800, 215, { k: 0.9 }) + rect(785, 168, 34, 22, 'a', 0.5, { rx: 3, sw: 2 }) +
        ['obey traffic laws', 'steer around drunk patrons', 'act predictably', 'resist theft', 'harm no one'].map((l, i) => t(700, 290 + i * 25, '· ' + l, { s: 15 })).join('')) });

  /* ============ S8 · The chess robot ============ */
  add({ s: 8, d: 24, ti: 'The chess robot', b: 'S8.1',
    tech: 'A blue arm over a chessboard; a child (small person) whose arm reaches into the board; a red ring where the gripper closes on the finger. "2022" and a one-line description. Step 1: the question. Step 2: pause beat. Step 3: the first half of the answer in amber.',
    mo: ['2022: a chess robot breaks its seven-year-old opponent’s finger.', 'It did what it was built to do. Which assumption was wrong?', 'Your turn. The ring counts 4, 3, 2, 1.', 'It was designed and tested with factory assumptions.'],
    vo: "In 2022, a chess-playing robot arm grabbed its seven-year-old opponent's finger, and broke it. {s1} The robot did what it was built to do. So which assumption behind it was wrong? {s2} Your turn. <gap 4> {s3} It was designed and tested with factory assumptions.",
    why: 'A real incident turned into a reasoning exercise about specification.',
    pause: PAUSE,
    svg: () => t(60, 75, '2022', { s: 32, w: 800 }) + t(60, 110, 'a chess robot breaks its seven-year-old opponent’s finger', { s: 19, c: 'r', w: 600 }) +
      board(400, 300, 6, 3) + arm(300, 330, { k: 1.8 }) + person(720, 330, { k: 0.85 }) + line(700, 325, 380, 258, 'p', { sw: 7, op: 0.75 }) + circle(375, 254, 14, 'r', { fill: false, sw: 3 }) +
      frag(1, t(60, 450, 'It did what it was built to do. Which assumption was wrong?', { s: 21, w: 700 })) +
      pause(2, 'Your turn.', 930, 62, 820, 200) +
      frag(3, t(60, 495, 'It was designed and tested with factory assumptions.', { s: 20, c: 'a', w: 700 })) });

  add({ s: 8, d: 38, ti: 'Factory assumptions, living-room task', b: 'S8.2',
    tech: 'Two cards: "Factory" (people step away while it runs; precision required; safety from separation) and "Home care" (people keep interacting; few assumptions hold; needs extensive safety testing). Step 1: the arm under Factory, "designed and tested here" (blue). Step 2: a child and board under Home care, "but its task lived here" (red), with a red arrow across. Step 3: a green note on precision.',
    mo: ['Factory vs home care.', 'Designed and tested as a factory machine.', 'But its task lived in the home-care column.', 'A precise robot would use the minimum force: too little to break a finger.'],
    vo: "In a factory, people get out of the way while the robot works, and the robot must be precise. In the home, people keep interacting with it, and few assumptions hold. {s1} The chess robot was designed and tested like a factory machine, relying on separation. {s2} But its task required a child to keep reaching into its workspace, turn after turn. {s3} It was also imprecise. A precise robot would use only the force needed to lift a chess piece: too little to break a finger, even if it grabbed one by mistake.",
    why: 'The answer: the wrong environment assumptions, and a missing property (precision).',
    svg: () => box(60, 70, 400, 200, 's', { fo: 0.05 }) + t(80, 105, 'Factory', { s: 22, w: 800 }) + ['people step away while it runs', 'precision is required', 'safety comes from separation'].map((l, i) => t(80, 145 + i * 34, '· ' + l, { s: 16 })).join('') +
      box(540, 70, 400, 200, 's', { fo: 0.05 }) + t(560, 105, 'Home care', { s: 22, w: 800 }) + ['people keep interacting', 'few assumptions hold', 'needs extensive safety testing'].map((l, i) => t(560, 145 + i * 34, '· ' + l, { s: 16 })).join('') +
      frag(1, arm(260, 345, { k: 0.9 }) + t(260, 420, 'designed and tested here', { a: 'middle', s: 16, c: 'b', w: 700 })) +
      frag(2, board(680, 345, 4, 2, 22) + person(800, 345, { k: 0.75 }) + t(740, 420, 'but its task lived here', { a: 'middle', s: 16, c: 'r', w: 700 }) + arr(640, 355, 340, 355, 'r', { dash: 1 })) +
      frag(3, result(60, 445, 880, 'A precise robot uses the minimum force to lift a piece: too little to break a finger.', { c: 'g', label: 'and' })) });

  const PRIZE = [['Entertainment', ['—', 'd'], ['paramount', 'g']], ['Delivery (especially by air)', ['essential', 'g'], ['essential', 'g']], ['Military', ['critical', 'g'], ['depends on the situation', 'a']], ['Farms and factories', ['precision: essential', 'g'], ['managed by the environment', 'a']]];
  add({ s: 8, d: 30, ti: 'What each domain prizes', b: 'S8.3',
    tech: 'A grid with column headers "functionality" and "safety". Steps 1–4: a row per domain: entertainment, delivery, military, farms and factories, with green for essential and amber for conditional.',
    mo: ['Functionality vs safety, by domain.', 'Entertainment: safety is paramount.', 'Delivery: both are essential.', 'Military: function critical; safety depends on the situation.', 'Farms and factories: precision essential; safety managed through the environment.'],
    vo: "So each domain weighs things differently. {s1} In entertainment, safety is paramount. {s2} In delivery, especially by air, function and safety are both essential. {s3} In the military, function is critical, and how much safety matters depends on the situation. {s4} On farms and in factories, precision is essential, and safety is managed mostly by controlling the environment.",
    why: 'Collects the domain survey into one comparison.',
    svg: () => t(460, 90, 'functionality', { a: 'middle', s: 20, c: 'b', w: 800 }) + t(750, 90, 'safety', { a: 'middle', s: 20, c: 'r', w: 800 }) + line(60, 110, 940, 110, 'k') +
      PRIZE.map(([d, f, s], i) => frag(i + 1, t(60, 165 + i * 85, d, { s: 19, w: 700 }) + t(460, 165 + i * 85, f[0], { a: 'middle', s: 18, c: f[1], w: 700 }) + t(750, 165 + i * 85, s[0], { a: 'middle', s: 18, c: s[1], w: 700 }) +
        line(60, 195 + i * 85, 940, 195 + i * 85, 'k', { sw: 1 }))).join('') });

  /* ============ S9 · What verification buys: trust ============ */
  add({ s: 9, d: 33, ti: 'Trust grows from watching', b: 'S9.1',
    tech: 'A user watching a rover; a time arrow below. Step 1: teal observation dots appear along the time arrow. Step 2: two bars on the right: "jobs it does well" rises in green ("justified trust"), "jobs it does badly" stays short in red ("justified distrust"). Step 3: a green result card.',
    mo: ['Trust grows from watching.', 'Observations pile up, across circumstances.', 'Trust for what it does well; distrust for the rest.', 'It doesn’t need to be perfect. You need to know its imperfections.'],
    vo: "Underneath all of this is one thing: trust. {s1} Trust grows naturally. As users watch a system work, under different circumstances, they learn its strengths and its limits. {s2} They come to trust it for the jobs it has shown it can do, and to distrust it for the jobs it can't. {s3} The system doesn't need to be perfect. What matters is that the user understands its imperfections. That's justified trust, and justified distrust.",
    why: 'Defines the kind of trust verification is meant to produce.',
    svg: () => hd('Trust grows from watching') + person(100, 220, { l: 'user' }) + arr(140, 210, 230, 210, 'd', { dash: 1 }) + rover(300, 220) + arr(80, 340, 560, 340, 'd') + cap(560, 365, 'time', { a: 'end', s: 13 }) +
      frag(1, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => circle(110 + i * 36, 312 - (i % 3) * 8, 6, 'c')).join('')) +
      frag(2, line(640, 340, 920, 340, 'd') + rect(670, 120, 80, 220, 'g', 0.3, { rx: 4, sw: 2 }) + rect(810, 290, 80, 50, 'r', 0.3, { rx: 4, sw: 2 }) +
        t(710, 365, 'jobs it does well', { a: 'middle', s: 13, w: 600 }) + t(850, 365, 'jobs it does badly', { a: 'middle', s: 13, w: 600 }) +
        t(710, 108, 'justified trust', { a: 'middle', s: 14, c: 'g', w: 700 }) + t(850, 278, 'justified distrust', { a: 'middle', s: 14, c: 'r', w: 700 })) +
      frag(3, result(60, 425, 880, 'It doesn’t need to be perfect. The user needs to know its imperfections.', { c: 'g', label: 'the point' })) });

  const UX = [130, 310, 490, 670];
  add({ s: 9, d: 27, ti: 'The shortcut', b: 'S9.2',
    tech: 'Four users, each with their own small cluster of teal observations: everyone watches for themselves. Step 1: red note "slow, and repeated for every user". Step 2: a teal "verification" block below with a dense set of dots: one sufficient set, gathered once. Step 3: green arrows from the block up to every user; caption.',
    mo: ['Every user gathers their own observations.', 'Slow, and repeated for every user.', 'Verification gathers one sufficient set, once.', 'Every user inherits it: the system inherits trustworthiness.'],
    vo: "But that takes time, and every user would have to do it. {s1} It's slow, and it's repeated for every single user. {s2} Verification is the shortcut. It gathers one sufficient set of observations, once. {s3} The system inherits its trustworthiness from that evidence, so every user knows how, when, and when not to rely on it.",
    why: 'The central idea: verification as shared evidence.',
    svg: () => hd('The shortcut') + UX.map((x, i) => person(x, 150) + dots(x, 225, 34, 16, 5, 'c', { r: 3.5, seed: 21 + i })).join('') +
      frag(1, t(780, 150, 'slow, and repeated', { s: 17, c: 'r', w: 700 }) + t(780, 174, 'for every user', { s: 17, c: 'r', w: 700 })) +
      frag(2, box(310, 330, 360, 80, 'c', { fo: 0.1 }) + dots(490, 370, 160, 28, 40, 'c', { r: 3.5, seed: 4 }) + t(296, 377, 'verification', { a: 'end', s: 18, c: 'c', w: 800 }) +
        t(490, 440, 'one sufficient set of evidence, gathered once', { a: 'middle', s: 16, c: 'c', w: 600 })) +
      frag(3, UX.map(x => arr(490, 328, x, 252, 'g', { sw: 2.2 })).join('') + t(490, 480, 'the system inherits its trustworthiness', { a: 'middle', s: 19, c: 'g', w: 700 })) });

  // the Trust Map: 9 x 6 cells over (conditions, tasks); zone by a smooth score
  const zone = (i, j) => { const s = i / 8 * 0.6 + j / 5 * 0.4 + 0.06 * Math.sin(i * 1.3 + j * 0.9); return s < 0.36 ? 'g' : s > 0.62 ? 'r' : 'a'; };
  const cellsIn = z => { let o = ''; for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) if (zone(i, j) === z) o += rect(102 + i * 58, 412 - j * 58, 56, 56, z, 0.32, { rx: 4 }); return o; };
  add({ s: 9, d: 35, ti: 'The Trust Map', b: 'S9.3',
    tech: 'Axes "conditions" (across) and "tasks" (up) over an empty grid. Steps 1–3: cells paint green ("trust it"), red ("don’t"), amber ("depends on outside factors"). Step 4: a jet and a satellite with the lessons-learned note.',
    mo: ['Verification maps the space the system works in.', 'Where it can and should be trusted.', 'Where it is fundamentally untrustworthy.', 'Where it depends on outside factors, such as the user.', 'Airlines and space agencies: every flaw and incident folded back into design.'],
    vo: "Good verification does more than say yes or no. It maps out the space the system works in. {s1} Here, it can and should be trusted. {s2} Here, it's fundamentally untrustworthy. {s3} And here, it depends on something outside the system, like how willing the user is to trust it. {s4} Airlines and space agencies earned their trust exactly this way: every design flaw, every incident, every lesson learned, folded back into the next design.",
    why: 'Turns "trustworthy" from a yes/no into a map.',
    svg: () => hd('The Trust Map') + arr(100, 470, 640, 470, 'd') + arr(100, 470, 100, 100, 'd') + cap(640, 494, 'conditions', { a: 'end', s: 14 }) + cap(110, 100, 'tasks', { s: 14 }) +
      frag(1, cellsIn('g') + t(200, 420, 'trust it', { a: 'middle', s: 17, w: 800 })) +
      frag(2, cellsIn('r') + t(560, 160, 'don’t', { a: 'middle', s: 17, w: 800 })) +
      frag(3, cellsIn('a') + t(390, 300, 'depends', { a: 'middle', s: 17, w: 800 })) +
      frag(4, jet(760, 160, 0.8) + sat(880, 230, { k: 0.6 }) + t(690, 310, 'airlines and space agencies:', { s: 16, w: 700 }) + t(690, 334, 'every flaw and incident', { s: 16 }) + t(690, 358, 'folded back into design', { s: 16 })) });

  add({ s: 9, d: 25, ti: 'How much trust?', b: 'S9.4',
    tech: 'A green "trust needed" arrow across the bottom. Steps 1–3: a wrench, a word-processor page with a cursor, a delivery robot carrying a pizza box ("in 30 minutes or less"). Step 4: the note on proof vs trust.',
    mo: ['How much trust?', 'A wrench.', 'A word processor.', 'A robot delivering a pizza in 30 minutes or less.', 'Enough proof is set by how much trust is needed.'],
    vo: "And the level of trust needed varies enormously. {s1} A wrench. {s2} A word processor. {s3} A robot let loose in the world to deliver a pizza in thirty minutes or less. {s4} Verification is about proof, not trust itself. But what counts as enough proof is set by how much trust is needed, or allowed.",
    why: 'A light, memorable scale that motivates new tools.',
    svg: () => hd('How much trust?') + arr(80, 390, 930, 390, 'g', { sw: 3 }) + t(930, 415, 'trust needed', { a: 'end', s: 14, c: 'g', w: 700 }) +
      frag(1, wrench(190, 250) + cap(190, 360, 'a wrench', { a: 'middle', s: 15 })) +
      frag(2, doc(420, 190, 110, 130, null) + line(470, 280, 470, 300, 'i', { sw: 2.5 }) + cap(475, 360, 'a word processor', { a: 'middle', s: 15 })) +
      frag(3, rover(770, 280, { k: 1.3 }) + rect(745, 210, 50, 30, 'a', 0.5, { rx: 3, sw: 2 }) + cap(770, 350, 'a robot delivering a pizza', { a: 'middle', s: 15 }) + cap(770, 370, 'in 30 minutes or less', { a: 'middle', s: 15 })) +
      frag(4, result(60, 435, 880, 'Verification is about proof. How much proof is enough is set by how much trust is needed.', { c: 'c', label: 'but' })) });

  /* ============ S10 · The goal, and no single recipe ============ */
  const GOALS = [
    ['1 · Boundaries', ['bound how predictable', 'its behavior is, even when', 'the world picks its', 'exact actions']],
    ['2 · Implicit understanding', ['check it can work out', 'the unstated sub-goals', 'a bigger task needs']],
    ['3 · At run time', ['check, while it runs,', 'that it never acts', 'outside safe operation']]];
  const goalPic = [
    x => path(`M${x + 40} 420 Q${x + 90} 360 ${x + 140} 410 T${x + 240} 390`, 'b', { sw: 3 }) + path(`M${x + 30} 395 Q${x + 90} 320 ${x + 140} 380 T${x + 250} 360 M${x + 30} 445 Q${x + 90} 400 ${x + 140} 440 T${x + 250} 420`, 'c', { dash: 1, sw: 2 }),
    x => rover(x + 90, 420, { k: 0.7 }) + cloud(x + 200, 370, 55, 30, { c: 'p', fo: 0.06 }) + t(x + 200, 365, 'sub-goal ✓', { a: 'middle', s: 12, c: 'g', w: 700 }) + t(x + 200, 383, 'sub-goal ✓', { a: 'middle', s: 12, c: 'g', w: 700 }),
    x => rover(x + 80, 420, { k: 0.7 }) + line(x + 200, 370, x + 200, 460, 'r', { sw: 4 }) + box(x + 140, 395, 44, 34, 'c', { fo: 0.2, l: '✓', ls: 16 }) + arr(x + 115, 412, x + 135, 412, 'c')];
  add({ s: 10, d: 31, ti: 'Three ways to state the goal', b: 'S10.1',
    tech: 'Three cards build one by one, each with a short description and a small picture: (1) a blue path inside a dashed teal envelope; (2) a rover with a thought cloud ticking off sub-goals; (3) a rover stopped by a teal monitor before a red line.',
    mo: ['The goal, three ways.', 'Boundaries on predictable behavior.', 'Implicit understanding of unstated sub-goals.', 'Run-time checks against unsafe actions.'],
    vo: "So what's the goal? There are three ways to put it. {s1} One: express the boundaries on how predictable the system's behavior is, even when the environment decides its exact actions. {s2} Two: verify that the system has implicit understanding, that it can work out the unstated sub-goals a bigger task requires. {s3} Three: verify at run time that it won't take an action outside the bounds of safe operation.",
    why: 'States the target precisely, in three complementary forms.',
    svg: () => hd('Three ways to state the goal') + GOALS.map(([ti, ls], i) => { const x = 40 + i * 320; return frag(i + 1, box(x, 90, 290, 400, 'c', { fo: 0.05 }) + t(x + 18, 128, ti, { s: 19, c: 'c', w: 800 }) +
      ls.map((l, k) => t(x + 18, 170 + k * 26, l, { s: 17 })).join('') + goalPic[i](x)); }).join('') });

  add({ s: 10, d: 41, ti: 'A toolbox, not a pipeline', b: 'S10.2',
    tech: 'Step 1: three pills, the practical constraints. Step 2: two teal team cards: Team A (digital twin, little hardware) and Team B (many testbeds, little simulation). Step 3: two lilac cards: formal analysis to bound scenarios, or to prove failures absent. Step 4: the banner.',
    mo: ['No single recipe.', 'Constraints: not years; no design rules just for verification; as much as needed, no more.', 'Different teams, different tools.', 'Formal analysis used two different ways.', 'Only a set of tools, put together as needed.'],
    vo: "And there's no single process for reaching it. {s1} Verification can't take years. Developers won't adopt design rules that exist only to make verification easier. They'll verify as much as necessary, and no further. {s2} And teams have different tools. One has a digital twin and little hardware time; another has racks of hardware testbeds, and little simulation. {s3} Some use formal analysis to bound which scenarios must be tested; others use it to show that specific failures can't happen. {s4} So there's no one recipe, only a toolbox, put together as each job needs.",
    why: 'Sets realistic expectations: this is a field of tools, not a standard procedure.',
    svg: () => hd('No single recipe') +
      frag(1, pill(60, 85, 'can’t take years', 'a', { s: 15 }) + pill(240, 85, 'no design rules just for verification', 'a', { s: 15 }) + pill(590, 85, 'as much as needed, no further', 'a', { s: 15 })) +
      frag(2, card(60, 150, 420, 105, 'Team A', ['a digital twin: many tests in software', 'little hardware testing'], 'c', { sans: 1, bs: 16, lh: 24 }) +
        card(520, 150, 420, 105, 'Team B', ['many hardware testbeds', 'little simulation'], 'c', { sans: 1, bs: 16, lh: 24 })) +
      frag(3, card(60, 280, 420, 105, 'Formal analysis, used to…', ['bound which scenarios must be tested'], 'v', { sans: 1, bs: 16 }) +
        card(520, 280, 420, 105, '…or used to', ['show specific failures can’t happen'], 'v', { sans: 1, bs: 16 })) +
      frag(4, banner('There’s no single process: only a set of tools, put together as needed.')) });

  /* ============ S11 · Who asks what ============ */
  const SH = [['consumers,\nend users', 400, [1, 2, 3]], ['regulators,\ncertifiers', 560, [0, 2, 3]], ['developers', 720, [0, 1, 2]], ['researchers', 880, [0, 1, 3]]];
  const GOALS4 = ['Understanding', 'Use', 'Commercialization', 'Public Interest'];
  const gy = r => 240 + r * 70;
  add({ s: 11, d: 41, ti: 'Who asks what', b: 'S11.1',
    tech: 'The Stakeholder Grid: four people across the top (consumers/end users, regulators/certifiers, developers, researchers), four goals down the side (Understanding, Use, Commercialization, Public Interest), every cell an empty ring. Steps 1–4: one column at a time, its cells fill and join with a vertical line (an UpSet-style matrix).',
    mo: ['Four kinds of people, four goals.', 'Consumers and end users: use, commercialization, public interest.', 'Regulators and certifiers: understanding, commercialization, public interest.', 'Developers: understanding, use, commercialization.', 'Researchers: understanding, use, public interest.'],
    vo: "Different people come to verification with different goals. {s1} Consumers and end users care whether it does the job, safely and securely; industrial buyers care about commercial reliability, and public bodies about the public interest. {s2} Regulators and certifiers need to understand the technology well enough to regulate it, while serving both commercial and public customers. {s3} Developers need to understand it, how it will be used, and what it takes to produce and certify it. {s4} And researchers want to understand it, its use, and its impact on the public.",
    why: 'Shows the overlapping interests that a single verification effort must serve.',
    svg: () => SH.map(([l, x]) => person(x, 105, { k: 0.85, l, ls: 13 })).join('') + GOALS4.map((g, r) => t(60, gy(r) + 6, g, { s: 18, w: 700 }) + line(60, gy(r) + 35, 940, gy(r) + 35, 'k', { sw: 1 })).join('') +
      SH.map(([, x]) => GOALS4.map((_, r) => circle(x, gy(r), 11, 'k', { fill: false, sw: 2 })).join('')).join('') +
      SH.map(([, x, rows], i) => frag(i + 1, line(x, gy(Math.min(...rows)), x, gy(Math.max(...rows)), 'i', { sw: 4 }) + rows.map(r => circle(x, gy(r), 11, 'i')).join(''))).join('') });

  add({ s: 11, d: 43, ti: 'The questions', b: 'S11.2',
    tech: 'Two teal root questions at the top. Steps 1–3: three cards of questions: Commercialization (amber), Use (blue), Public Interest (lilac). Step 4: a green result card on what matters most for autonomy.',
    mo: ['Two root questions: why verify, and what to verify?', 'Commercialization: certifiable, reliable, priced right, capabilities and limits known?', 'Use: useful, safe, secure, effective, trusted?', 'Public interest: legally, ethically, morally acceptable?', 'For autonomy: safety and functionality are critical.'],
    vo: "Every one of those goals comes back to two questions: why do people verify, and what needs to be verified? {s1} A company asks: is it certifiable, reliable, at the right price, with known capabilities and limitations? {s2} A user asks: is it useful, safe, secure, effective? Can it be trusted? {s3} The public asks: is it legally, ethically, and morally acceptable? {s4} For autonomous systems, security often matters, but safety and functionality are critical. Their capabilities must be known for them to be useful, and their limitations known, so that liability is understood.",
    why: 'Ends the practical part with the questions a viewer can carry into their own work.',
    svg: () => pill(250, 70, 'Why do people verify?', 'c', { s: 18 }) + pill(520, 70, 'What needs verifying?', 'c', { s: 18 }) +
      frag(1, card(40, 140, 440, 110, 'Commercialization', ['certifiable? reliable? the right price?', 'capabilities and limitations known?'], 'a', { sans: 1, bs: 16, lh: 25 })) +
      frag(2, card(520, 140, 440, 110, 'Use', ['useful? safe? secure? effective?', 'trusted, and trustworthy?'], 'b', { sans: 1, bs: 16, lh: 25 })) +
      frag(3, card(40, 275, 440, 110, 'Public Interest', ['legally, ethically and', 'morally acceptable?'], 'v', { sans: 1, bs: 16, lh: 25 })) +
      frag(4, result(60, 415, 880, 'For autonomy: safety and functionality are critical; security often matters.\nCapabilities known: useful.   Limitations known: liability understood.', { c: 'g', s: 17, label: 'what matters most' })) });

  /* ============ S12 · Outro ============ */
  add({ s: 12, d: 31, ti: 'Recap', b: 'S12.1',
    tech: 'Three recap cards build: (1) a spec sheet beside an amber cloud, "underspecified by design"; (2) four tiny OFF switches and a falling arrow, "every domain fails differently"; (3) a mini trust map, "verification: the shortcut to trust". Step 4: the apprentice returns with the tank filled to a green "stop" line and a ✓; "27 open challenges: models · abstraction · testing · tools".',
    mo: ['In short.', 'Underspecified by design.', 'Every domain fails differently.', 'Verification: the shortcut to trust.', 'Twenty-seven open challenges remain.'],
    vo: "So, in short. {s1} Autonomous systems are underspecified by design: they exist for the cases nobody wrote down. {s2} Every domain fails in its own way, and people change everything. {s3} Verification is the shortcut to trust: a map of where to rely on the system, and where not to. {s4} And there are twenty-seven open challenges, in models, abstraction, testing and tools. That's where the work is.",
    why: 'Three takeaways, and the apprentice made safe.',
    svg: () => t(60, 65, 'In short', { s: 24, w: 800 }) +
      frag(1, box(40, 90, 290, 240, 'v', { fo: 0.05 }) + doc(62, 120, 70, 90, null) + cloud(240, 170, 70, 55) + t(185, 280, 'underspecified', { a: 'middle', s: 18, w: 700 }) + t(185, 304, 'by design', { a: 'middle', s: 18, w: 700 })) +
      frag(2, box(355, 90, 290, 240, 'a', { fo: 0.05 }) + [0, 1, 2, 3].map(i => pswitch(400 + i * 62, 150, false, { l: false })).join('') + drone(500, 210, { k: 0.6 }) + arr(560, 190, 560, 240, 'r') +
        t(500, 280, 'every domain', { a: 'middle', s: 18, w: 700 }) + t(500, 304, 'fails differently', { a: 'middle', s: 18, w: 700 })) +
      frag(3, box(670, 90, 290, 240, 'g', { fo: 0.05 }) + [0, 1, 2, 3, 4].map(i => [0, 1, 2].map(j => rect(735 + i * 32, 120 + j * 32, 30, 30, zone(i * 2, j * 2), 0.35, { rx: 3 })).join('')).join('') +
        t(815, 280, 'verification: the', { a: 'middle', s: 18, w: 700 }) + t(815, 304, 'shortcut to trust', { a: 'middle', s: 18, w: 700 })) +
      frag(4, rover(120, 455, { k: 0.8 }) + tank(200, 380, 90, 110, 0.75) + line(196, 405, 294, 405, 'g', { dash: 1, sw: 2.5 }) + check(318, 412) +
        t(370, 450, '27 open challenges: models · abstraction · testing · tools', { s: 19, w: 700 })) });

  add({ s: 12, d: 9, ti: 'Title card', b: 'S12.2',
    tech: 'A faint amber cloud with a blue rover at its centre; step 1: the title.',
    mo: ['The unknown.', 'Built for the Unknown.'],
    vo: "Autonomous systems are built for the unknown. {s1} Verifying them means learning exactly when to trust them.",
    why: 'Closes on the title.',
    svg: () => cloud(500, 230, 320, 150, { fo: 0.06 }) + rover(500, 240, { k: 1.4 }) +
      frag(1, t(500, 460, 'Built for the Unknown', { a: 'middle', s: 58, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
