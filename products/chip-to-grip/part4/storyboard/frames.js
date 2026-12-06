/* Storyboard data for "Where Is the Hand?" (From Chip to Grip, video 4 of 6): one entry per frame.
   s: section index · d: seconds on screen · b: outline beat ids (OUTLINE.md parts 5 and 6)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there)
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text, and stands alone.
   Worked numbers (checked): two-link arm, l1 = l2 = 1: (0°, 90°) → tip (1, 1); target (1, 1) → (0°, 90°) and (90°, −90°);
   J(0°, 90°) = [[−1, −1], [1, 0]], det J = l1 l2 sin θ2 = 1; Rz(90°) then shift (2, 0, 1) takes (1, 0, 0) to (2, 1, 1). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, fm, box, pill, arr, line, g, frag, fragOut, stamp, card, check, cross, banner, pl, samp, col,
    plane, grid, vec, dot, seg, arc, rmark, iso, axes3, vec3, poly3, seg3, mat, cells, curve,
    R_, C_, PA, rad, chip, arm2, frame2, hand } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Frames: rulers glued to things', fam: 'ge' },
    { id: 'S2', name: 'Rotations and the 4 × 4 trick', fam: 'ge' },
    { id: 'S3', name: 'Four numbers per joint', fam: 'ge' },
    { id: 'S4', name: 'Forward and inverse', fam: 'ac' },
    { id: 'S5', name: 'How fast: the Jacobian', fam: 'ac' },
    { id: 'S6', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const DEG = Math.PI / 180;

  /* ---- small 3-D kit: rotate and draw a book (cover teal, spine amber) ---- */
  const VIEW = [1, 0.48, 0.3];
  const mv = (R, v) => [0, 1, 2].map(i => R[i][0] * v[0] + R[i][1] * v[1] + R[i][2] * v[2]);
  const mm = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
  const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], RX = [[1, 0, 0], [0, 0, -1], [0, 1, 0]], RZ = [[0, -1, 0], [1, 0, 0], [0, 0, 1]];
  const book = (M, R, h = [0.7, 1, 0.16]) => {
    let s = '';
    for (const ax of [0, 1, 2]) for (const sg of [1, -1]) {
      const nr = [0, 0, 0]; nr[ax] = sg;
      const n = mv(R, nr);
      if (n[0] * VIEW[0] + n[1] * VIEW[1] + n[2] * VIEW[2] <= 1e-6) continue;
      const o = [(ax + 1) % 3, (ax + 2) % 3];
      const pts = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, b]) => { const p = [0, 0, 0]; p[ax] = sg * h[ax]; p[o[0]] = a * h[o[0]]; p[o[1]] = b * h[o[1]]; return mv(R, p); });
      const cl = ax === 2 && sg === 1 ? 'c' : ax === 0 && sg === 1 ? 'a' : 'p';
      s += poly3(M, pts, cl, { fo: cl === 'p' ? 0.12 : 0.55 });
    }
    return s;
  };
  // a curved arrow around an axis (0 x, 1 y, 2 z) at offset h along it, radius r, in an iso frame
  const spin = (M, ax, h, r, c = 'c') => {
    const P = a => { const p = [0, 0, 0]; p[ax] = h; p[(ax + 1) % 3] = r * Math.cos(a); p[(ax + 2) % 3] = r * Math.sin(a); return p; };
    const pts = samp(P, 0.2, 1.65 * Math.PI, 40);
    const [x1, y1] = M(...pts[pts.length - 3]), [x2, y2] = M(...pts[pts.length - 1]);
    return curve(M, pts, c, { sw: 2.5 }) + arr(x1, y1, x2 + (x2 - x1) * 0.6, y2 + (y2 - y1) * 0.6, c, { sw: 0.1, h: 11 });
  };

  /* ============ S0 · Cold open ============ */
  // side view, 500 px per metre; numbers of the cup in three frames
  const CUP = [560, 355], PXM = 500;
  const rel = (o, ang) => { const dx = (CUP[0] - o[0]) / PXM, dy = -(CUP[1] - o[1]) / PXM, a = ang * DEG; return [dx * Math.cos(a) + dy * Math.sin(a), -dx * Math.sin(a) + dy * Math.cos(a)]; };
  const fmt = p => `(${p.map(v => v.toFixed(2).replace('-', '−')).join(', ')})`;
  const TIP = arm2.pts(300, 380, 130, 110, 75, -70).t;
  add({ s: 0, d: 33, ti: 'Pick up the cup', b: '5.hook',
    tech: 'Side view: a grey table, a cup on it, a lilac two-link arm standing on the table, a camera on a pole looking down. Step 1: a teal frame at the camera (x pointing down, y right) and a pill with the cup\'s numbers in it. Step 2: a teal frame at the table corner, another pill. Step 3: a teal frame at the gripper, a third pill. Step 4: caption: one cup, three sets of numbers.',
    mo: ['"Pick up the cup."', 'From the camera: one set of numbers.', 'From the table corner: another.', 'From the gripper: a third.', 'One cup, three sets of numbers.'],
    vo: "Tell a robot: pick up the cup. Simple. But where is the cup? {s1} The camera sees it at one set of coordinates, measured from the camera, along the camera's own axes. {s2} Measured from the corner of the table, it's somewhere else entirely. {s3} And from the robot's gripper, it's somewhere else again. {s4} It's one cup, with three different sets of numbers. Before a robot can reach for anything, it needs a way to translate between them. That's what this video is about.",
    why: 'Starts from a task anyone can picture; the problem of "from where?" motivates every frame and matrix that follows.',
    svg: () => R_(60, 380, 760, 16, 'p', 0.2, { rx: 4 }) + R_(80, 396, 20, 120, 'p', 0.15) + R_(780, 396, 20, 120, 'p', 0.15) +
      R_(540, 325, 40, 55, 'p', 0.25, { rx: 6 }) + PA('M580 338 q18 0 18 14 t-18 14', 'p', { sw: 3 }) +
      arm2(300, 380, 130, 110, 75, -70, { sw: 11 }) + line(860, 380, 860, 100, 'p', { sw: 4 }) + line(860, 100, 740, 100, 'p', { sw: 4 }) +
      R_(690, 88, 50, 34, 'p', 0.25, { rx: 6 }) + R_(706, 122, 18, 10, 'p', 0.4, { rx: 2 }) +
      frag(1, frame2(715, 140, -90, 50, { c: 'c' }) + pill(520, 150, fmt(rel([715, 140], -90)), 'c', { s: 15 }) + t(530, 200, 'from the camera', { s: 13, c: 'c' })) +
      frag(2, frame2(70, 380, 0, 50, { c: 'c' }) + pill(112, 425, fmt(rel([70, 380], 0)), 'c', { s: 15 }) + t(122, 475, 'from the table corner', { s: 13, c: 'c' })) +
      frag(3, frame2(TIP[0], TIP[1], 0, 44, { c: 'c' }) + pill(330, 130, fmt(rel(TIP, 0)), 'c', { s: 15 }) + t(340, 180, 'from the gripper', { s: 13, c: 'c' })) +
      frag(4, t(500, 50, 'one cup, three sets of numbers', { a: 'middle', s: 24, c: 'g', w: 700 })) });

  add({ s: 0, d: 27, ti: 'Title and road map', b: '5.hook',
    tech: 'Title "Where Is the Hand?" large, centred, subtitle. Steps 1–4: four numbered rows: 1 frames and the 4 × 4 matrix (teal), 2 four numbers per joint (teal), 3 forward and inverse: where the hand goes (lilac), 4 the Jacobian: how fast (lilac).',
    mo: ['Where Is the Hand?', 'Frames, and the matrices between them.', 'Four numbers per joint.', 'Forward and inverse.', 'How fast the hand moves.'],
    vo: "Here's the road. {s1} First, frames: coordinate systems glued to things, and the matrices that translate between them. {s2} Then a recipe that describes any robot arm with four numbers per joint. {s3} Then the two big questions: given the joint angles, where is the hand? And given where you want the hand, what should the joints be? {s4} And finally, how fast the hand moves when the joints do.",
    why: 'Four stops, from the general tool to the two-link arm the rest of the video works on.',
    svg: () => t(500, 140, 'Where Is the Hand?', { a: 'middle', s: 60, w: 800 }) + t(500, 182, 'frames, transforms and arm geometry', { a: 'middle', s: 20, c: 'd' }) +
      [['Frames, and the matrices between them', 'c'], ['Four numbers per joint', 'c'], ['Forward and inverse', 'v'], ['How fast: the Jacobian', 'v']].map(([l, c], i) =>
        frag(i + 1, box(230, 215 + i * 68, 540, 52, c, { fo: 0.08 }) + t(262, 249 + i * 68, String(i + 1), { s: 22, c, w: 800 }) + t(300, 249 + i * 68, l, { s: 21, w: 600 }))).join('') });

  /* ============ S1 · Frames ============ */
  const blockAt = (x, y, ang, o = {}) => `<g transform="rotate(${-ang} ${x} ${y})"${o.op != null ? ` opacity="${o.op}"` : ''}>` + R_(x, y - 90, 130, 90, 'v', 0.12, { rx: 6 }) + '</g>' +
    frame2(x, y, ang, 62, { c: 'c', n: ['u', 'v'] });
  add({ s: 1, d: 40, ti: 'Rulers glued to things', b: '5.1.1',
    tech: 'Top view. A big teal frame painted on the floor at bottom left, "floor frame: fixed". A lilac block with its own small teal frame (u, v) glued to its corner. Step 1: the block slides; a ghost stays behind; a teal arrow from the old corner to the new, "slide: add a vector". Step 2: the block turns 35° about its corner; its frame turns with it; an arc marks the angle, "turn: the glued frame turns too". Step 3: caption: the block\'s pose = where its frame is, and which way it points, measured in the floor\'s frame.',
    mo: ['A frame on the floor; a frame glued to a block.', 'Slide the block: add a vector.', 'Turn it: its frame turns too.', 'Its pose: its frame, seen from the floor.'],
    vo: "The fix is to think of coordinate systems as rulers glued to things. Paint one on the floor: that's the fixed frame. Glue another to a block: that's a moving frame, and it goes wherever the block goes. {s1} Slide the block, and its frame slides with it. That's a translation: you just add a vector. {s2} Turn the block, and its frame turns too. That's a rotation. {s3} So to say where the block is, and which way it faces, you give the position and the direction of its frame, measured in the floor's frame. Together, those are called its pose.",
    why: 'Makes "frame" a physical thing, and separates translation from rotation before any matrices appear.',
    svg: () => hd('Rulers glued to things') + frame2(90, 470, 0, 200, { c: 'c', sw: 3, s: 18 }) + t(110, 500, 'floor frame: fixed', { s: 15, c: 'c', w: 700 }) +
      fragOut(1, blockAt(200, 330, 0)) +
      frag(1, blockAt(200, 330, 0, { op: 0.25 }) + arr(200, 330, 520, 270, 'c', { sw: 3 }) + t(345, 352, 'slide: add a vector', { s: 15, c: 'c', w: 700 }) + fragOut(2, blockAt(520, 270, 0))) +
      frag(2, blockAt(520, 270, 35) + PA(`M${520 + 90} 270 A90 90 0 0 0 ${520 + 90 * Math.cos(35 * DEG)} ${270 - 90 * Math.sin(35 * DEG)}`, 'c', { sw: 2.5 }) +
        t(632, 248, '35°', { s: 15, c: 'c', w: 700 }) + t(700, 330, 'turn: the glued frame turns too', { s: 15, c: 'c', w: 700 })) +
      frag(3, t(500, 540, 'pose = where the block’s frame is, and which way it points, seen from the floor', { a: 'middle', s: 17, w: 600 })) });

  const P3 = [1.5, 2.2, 2.4];
  const sphArcs = M => {
    const L = Math.hypot(...P3), u = P3.map(v => v / L), r = 0.9;
    const th = samp(k => { const v = [u[0] * k, u[1] * k, (1 - k) + u[2] * k], n = Math.hypot(...v); return v.map(q => q / n * r); }, 0, 1, 30);
    const ph = samp(a => [0.8 * Math.cos(a), 0.8 * Math.sin(a), 0], 0, Math.atan2(P3[1], P3[0]), 30);
    return curve(M, th, 'a', { sw: 2.5 }) + curve(M, ph, 'a', { sw: 2.5 });
  };
  add({ s: 1, d: 31, ti: 'Two ways to give a point', b: '5.1',
    tech: 'Two 3-D frames side by side, the same point P in each. Step 1, left, "Cartesian": dashed drop lines from P to the floor and to the x and y axes; P = (x, y, z). Step 2, right, "spherical": a teal line from the origin to P, "ρ"; an amber arc from the z axis down to the line, "θ"; an amber arc on the floor from the x axis round to the shadow of P, "φ"; P = (ρ, θ, φ): distance, angle down from vertical, angle around.',
    mo: ['One point.', 'Cartesian: how far along each axis.', 'Spherical: how far, how far down from vertical, how far around.'],
    vo: "Within one frame, there are two common ways to give a point. {s1} Cartesian coordinates say how far to go along each of three perpendicular axes: x, then y, then z. {s2} Spherical coordinates say how far away the point is, rho; how far it tips down from straight up, theta; and how far round it is from the x axis, phi. Same point, different numbers. Robots mostly use Cartesian, because those are easy to add.",
    why: 'Names both systems on one point; the 3-D "polar" system is called by its usual name, spherical.',
    svg: () => {
      const M1 = iso(170, 420, 62), M2 = iso(640, 420, 62);
      return hd('Two ways to give a point') + axes3(M1, [3, 3.4, 3.2]) + axes3(M2, [3, 3.4, 3.2]) + dot(M1, P3, 'g', { l: 'P', r: 6 }) + dot(M2, P3, 'g', { l: 'P', r: 6 }) +
        frag(1, t(260, 105, 'Cartesian', { a: 'middle', s: 20, c: 'c', w: 700 }) + seg3(M1, P3, [P3[0], P3[1], 0], 'c', { dash: 1 }) + seg3(M1, [P3[0], P3[1], 0], [P3[0], 0, 0], 'c', { dash: 1 }) +
          seg3(M1, [P3[0], P3[1], 0], [0, P3[1], 0], 'c', { dash: 1 }) + t(260, 500, 'P = (x, y, z)', { a: 'middle', s: 20, m: 1 })) +
        frag(2, t(730, 105, 'spherical', { a: 'middle', s: 20, c: 'c', w: 700 }) + vec3(M2, [0, 0, 0], P3, 'c', { l: 'ρ', lo: [-30, 30] }) + seg3(M2, P3, [P3[0], P3[1], 0], 'd', { dash: 1 }) +
          seg3(M2, [0, 0, 0], [P3[0], P3[1], 0], 'd', { dash: 1 }) + sphArcs(M2) + t(M2(0, 0, 1.25)[0] + 22, M2(0, 0, 1.25)[1], 'θ', { s: 18, c: 'a', w: 700 }) +
          t(M2(0.75, 0.5, 0)[0] - 4, M2(0.75, 0.5, 0)[1] + 22, 'φ', { s: 18, c: 'a', w: 700 }) + t(730, 500, 'P = (ρ, θ, φ)', { a: 'middle', s: 20, m: 1 }) +
          t(730, 528, 'how far · down from vertical · around', { a: 'middle', s: 14, c: 'd' }));
    } });

  const pen = (x, y, clip) => `<g transform="rotate(-30 ${x} ${y})">` + R_(x - 150, y - 14, 300, 28, 'v', 0.18, { rx: 14 }) + PA(`M${x + 150} ${y - 14} l30 14 l-30 14`, 'v', { fill: 'v', fo: 0.3 }) +
    (clip === 'top' ? R_(x - 130, y - 22, 90, 10, 'a', 0.8, { rx: 3 }) : R_(x - 130, y - 4, 90, 8, 'a', 0.35, { rx: 3, dash: 1 })) + '</g>';
  add({ s: 1, d: 41, ti: 'A pose takes six numbers', b: '5.1',
    tech: 'Left: two cards, "where: x, y, z" and "which way: ?". Step 1: a lilac pen, tilted, with an amber clip on top; dashed lines from it to three faint axes with angle marks, "angles to the axes". Step 2: the pen swaps to the same direction but the clip rolled round to the side (dashed), and a teal spin arrow round the pen\'s length: same angles, different orientation. Step 3: the "which way" card fills in: three independent numbers: roll, pitch, yaw, or a 3 × 3 rotation matrix.',
    mo: ['Where: three numbers. Which way: how many?', 'Angles to the axes?', 'Spin the pen about its length: the angles stay the same.', 'Three independent numbers, or a rotation matrix.'],
    vo: "A pose takes six numbers. Three are easy: where, x, y and z. But which way something faces is trickier. {s1} A tempting answer is the angles between the object and the three axes. {s2} But spin this pen about its own length. Its angles to the axes don't change at all, yet the clip has rolled round to the side, so it's clearly facing a different way. Those angles only fix a direction, and only two of them are even independent. {s3} A full orientation needs three independent numbers, like roll, pitch and yaw, or, better for calculation, a three-by-three rotation matrix.",
    why: 'Shows why "angles with the axes" cannot describe an orientation, which is the reason rotation matrices are needed.',
    svg: () => hd('A pose takes six numbers') + card(40, 100, 250, 110, 'where', ['x, y, z'], 'c', { ts: 20, bs: 20 }) + card(40, 240, 250, 170, 'which way', ['?'], 'c', { ts: 20, bs: 22 }) +
      g(line(420, 470, 920, 470, 'k') + line(420, 470, 420, 120, 'k'), { op: 0.6 }) +
      frag(1, fragOut(2, pen(660, 300, 'top')) + line(530, 375, 366, 470, 'a', { dash: 1, sw: 1.6 }) + PA('M416 470 A50 50 0 0 0 409.3 445', 'a', { sw: 2.5 }) + t(430, 458, 'angles to the axes', { s: 14, c: 'a' })) +
      frag(2, pen(660, 300, 'side') + PA('M790 180 a28 14 -30 1 1 40 10', 'c', { sw: 2.5 }) + arr(826, 196, 832, 186, 'c', { sw: 0.1, h: 11 }) +
        t(720, 440, 'same angles, different orientation', { a: 'middle', s: 17, c: 'r', w: 700 })) +
      frag(3, R_(46, 272, 238, 132, '#16181d', 1, { sw: 0, rx: 6 }) + t(60, 298, 'three independent numbers:', { s: 14 }) + t(60, 322, 'roll, pitch, yaw', { s: 16, c: 'c', w: 700 }) +
        t(60, 354, 'or a 3 × 3', { s: 14 }) + t(60, 378, 'rotation matrix', { s: 16, c: 'c', w: 700 })) });

  /* ============ S2 · Rotations and the 4 × 4 trick ============ */
  const th = 30 * DEG, MR = plane(290, 420, 200);
  add({ s: 2, d: 43, ti: 'Where the axes go', b: '5.2',
    tech: 'A plane with grey unit arrows x̂ = (1, 0) and ŷ = (0, 1). Step 1: x̂ rotates by θ = 30° to a teal arrow; dashed drops show its coordinates cos θ and sin θ. Step 2: ŷ rotates to a blue arrow at (−sin θ, cos θ), with its drops. Step 3: on the right, the matrix R(θ) with its first column teal (cos θ, sin θ) and its second blue (−sin θ, cos θ). Step 4: caption: the columns are where the axes go.',
    mo: ['The two unit arrows of a frame.', 'Turn the x arrow by θ: it lands at (cos θ, sin θ).', 'The y arrow lands at (−sin θ, cos θ).', 'Stack them as columns.', 'The columns are where the axes go.'],
    vo: "Rotation matrices aren't handed down from above. You can build one. Start with a frame's two unit arrows, one along x and one along y. {s1} Turn the x arrow by an angle theta. Its tip lands at cos theta across and sin theta up. {s2} Turn the y arrow by the same angle. It lands at minus sin theta across, and cos theta up. {s3} Now stack those two results side by side, as the columns of a matrix. That's the rotation matrix. {s4} The columns of a rotation matrix are simply where the axes go. Multiply any point by it, and the point turns with the frame.",
    why: 'Derives the 2-D rotation on screen in four moves, so the matrix is a consequence, not a formula to memorise.',
    svg: () => hd('Where the axes go') + grid(MR, -1.25, 1.25, -0.1, 1.25, { nogrid: 1 }) + vec(MR, [0, 0], [1, 0], 'd', { l: 'x̂', lo: [6, 22] }) + vec(MR, [0, 0], [0, 1], 'd', { l: 'ŷ', lo: [10, 4] }) +
      frag(1, vec(MR, [0, 0], [Math.cos(th), Math.sin(th)], 'c', { l: 'x̂′', lo: [10, -2] }) + seg(MR, [Math.cos(th), Math.sin(th)], [Math.cos(th), 0], 'c', { dash: 1 }) +
        arc(MR, [0, 0], 0, th, 70, 'c', { l: 'θ' }) + t(MR(Math.cos(th), 0)[0], MR(0, 0)[1] + 22, 'cos θ', { a: 'middle', s: 15, c: 'c', w: 700 }) +
        t(MR(Math.cos(th), 0)[0] + 8, MR(0, Math.sin(th) / 2)[1], 'sin θ', { s: 15, c: 'c', w: 700 })) +
      frag(2, vec(MR, [0, 0], [-Math.sin(th), Math.cos(th)], 'b', { l: 'ŷ′', lo: [-30, -4] }) + seg(MR, [-Math.sin(th), Math.cos(th)], [-Math.sin(th), 0], 'b', { dash: 1 }) +
        t(MR(-Math.sin(th), 0)[0], MR(0, 0)[1] + 22, '−sin θ', { a: 'middle', s: 15, c: 'b', w: 700 }) + t(MR(-Math.sin(th), 0)[0] - 8, MR(0, Math.cos(th) / 2)[1], 'cos θ', { a: 'end', s: 15, c: 'b', w: 700 })) +
      frag(3, fm(600, 230, 'R(θ) =', { s: 24 }) + mat(700, 190, [['cos θ', '−sin θ'], ['sin θ', 'cos θ']], { cw: 100, rh: 44, s: 20, colc: ['c', 'b'] }) +
        t(760, 320, 'x̂ goes here', { a: 'middle', s: 13, c: 'c' }) + t(860, 320, 'ŷ goes here', { a: 'middle', s: 13, c: 'b' })) +
      frag(4, t(780, 400, 'the columns are', { a: 'middle', s: 22, c: 'g', w: 700 }) + t(780, 430, 'where the axes go', { a: 'middle', s: 22, c: 'g', w: 700 })) });

  const mxs = { z: [['c', '−s', '0'], ['s', 'c', '0'], ['0', '0', '1']], x: [['1', '0', '0'], ['0', 'c', '−s'], ['0', 's', 'c']], y: [['c', '0', 's'], ['0', '1', '0'], ['−s', '0', 'c']] };
  add({ s: 2, d: 50, ti: 'Up to three dimensions', b: '5.2',
    tech: 'Legend at top: c = cos θ, s = sin θ. Three matrix cards in a row, one per step: (1) Rz(θ): the flat rotation in the top-left block, a 1 in the corner, "turning about z leaves z alone"; (2) Rx(θ): the block in the bottom-right, "y turns towards z"; (3) Ry(θ): c and s in the corners, the minus sign on the bottom row in red, "z turns towards x". Step 4: a cycle diagram x → y → z → x, and the line: for y, the pair runs z then x, so the minus sign moves.',
    mo: ['In 3-D: one rotation per axis.', 'About z: the flat rotation, z left alone.', 'About x: the same block, moved.', 'About y: the minus sign moves.', 'The axes go round in a cycle.'],
    vo: "In three dimensions, there's one basic rotation for each axis. Write c for cos theta and s for sin theta. {s1} Turning about z is the flat rotation again, with z left alone: a one in the corner. {s2} Turning about x uses the same block, moved down to where y and z live. y turns towards z. {s3} Turning about y looks almost the same, but the minus sign has moved to the bottom row. {s4} That's because the axes go round in a cycle: x to y, y to z, z to x. For y, the pair that turns is z then x, in that order, so the sign lands on the other side. Any orientation at all can be built by chaining these three.",
    why: 'The 3-D matrices fall out of the 2-D one; the odd sign in Ry gets a one-line reason instead of being a trap.',
    svg: () => hd('Up to three dimensions') + t(960, 50, 'c = cos θ,  s = sin θ', { a: 'end', s: 18, c: 'd', m: 1 }) +
      [['z', 'Rz(θ)', 'turning about z leaves z alone'], ['x', 'Rx(θ)', 'y turns towards z'], ['y', 'Ry(θ)', 'z turns towards x']].map(([k, n, l], i) => {
        const x = 40 + i * 315;
        return frag(i + 1, box(x, 100, 290, 270, 'c', { fo: 0.04 }) + t(x + 145, 135, n, { a: 'middle', s: 22, c: 'c', w: 700, m: 1 }) +
          mat(x + 65, 160, mxs[k], { cw: 50, rh: 40, s: 20, c: 'i' }) + (k === 'y' ? R_(x + 65 + 12, 160 + 5 + 80, 46, 40, 'r', 0.15, { rx: 6 }) : '') +
          t(x + 145, 335, l, { a: 'middle', s: 15, w: 600 }));
      }).join('') +
      frag(4, ['x', 'y', 'z'].map((n, i) => { const a = (90 + i * 120) * DEG; return t(240 + 55 * Math.cos(a), 450 - 55 * Math.sin(a) + 7, n, { a: 'middle', s: 22, c: 'c', w: 700, it: 1 }); }).join('') +
        PA('M255 397 A55 55 0 1 1 196 470', 'c', { sw: 2 }) + arr(204, 476, 194, 468, 'c', { sw: 0.1, h: 10 }) +
        t(340, 440, 'the axes cycle: x → y → z → x', { s: 18, w: 600 }) + t(340, 470, 'for y the pair is z then x, so the minus sign moves', { s: 16, c: 'd' })) });

  add({ s: 2, d: 37, ti: 'Order matters', b: '5.2.order',
    tech: 'Two rows of three books each (teal cover, amber spine), drawn in 3-D from the same start (lying flat, cover up, spine towards the viewer). Row 1: "90° about x, then 90° about z". Row 2: "90° about z, then 90° about x". Steps 1–2 build row 1\'s two turns; steps 3–4 build row 2\'s. Step 5: red caption: same two turns, different order, different result.',
    mo: ['Two identical books.', 'Book one: 90° about x.', '…then 90° about z.', 'Book two: 90° about z first.', '…then 90° about x.', 'Same turns, different order, different result.'],
    vo: "One warning: the order of rotations matters. Take two identical books, lying flat, cover up. {s1} Turn the first one 90 degrees about x. {s2} Then 90 degrees about z. The cover ends up facing you. {s3} Now do the same two turns to the second book in the other order. 90 degrees about z first, {s4} then about x. This time the spine is on top and the cover faces sideways. {s5} Same two turns, different order, different result. In matrix language, rotation matrices don't commute: A times B is not B times A.",
    why: 'Shows the non-commutativity physically; the order of matrix products later depends on it.',
    svg: () => {
      const rows = [[I3, RX, mm(RZ, RX)], [I3, RZ, mm(RX, RZ)]], labs = [['90° about x', '90° about z'], ['90° about z', '90° about x']];
      return hd('Order matters') + rows.map((r, ri) => {
        const y = 200 + ri * 180;
        return t(40, y - 70, ri ? 'book two' : 'book one', { s: 16, c: 'd', w: 700 }) + r.map((R, ci) => {
          const x = 220 + ci * 270, body = book(iso(x, y, 52), R) + (ci ? arr(x - 175, y, x - 95, y, 'c', { sw: 2.5 }) + t(x - 135, y - 14, labs[ri][ci - 1], { a: 'middle', s: 14, c: 'c', w: 700 }) : '');
          return ci ? frag(ri * 2 + ci, body) : body;
        }).join('');
      }).join('') + t(860, 108, 'teal: cover · amber: spine', { a: 'end', s: 13, c: 'd' }) +
        frag(5, t(500, 520, 'same two turns, different order, different result', { a: 'middle', s: 20, c: 'r', w: 700 }));
    } });

  const Hrows = [['r₁₁', 'r₁₂', 'r₁₃', 't₁'], ['r₂₁', 'r₂₂', 'r₂₃', 't₂'], ['r₃₁', 'r₃₂', 'r₃₃', 't₃'], ['0', '0', '0', '1']];
  add({ s: 2, d: 48, ti: 'The 4 × 4 trick', b: '5.3',
    tech: 'Two lines: "turn: multiply, p′ = R p" and "slide: add, p′ = p + t"; a red line: two moves, p″ = R₂(R₁p + t₁) + t₂, gets messy. Step 1: "add a 1": the point becomes [x, y, z, 1]. Step 2: the 4 × 4 matrix H, its top-left 3 × 3 block teal "R", its last column blue "t", its bottom row 0 0 0 1. Step 3: H times [p; 1] = [R p + t; 1]: one multiplication does both. Step 4: green: a chain of moves is one product, H = H₁ H₂ ⋯ Hₙ.',
    mo: ['Turning multiplies; sliding adds.', 'Add a fourth coordinate, always 1.', 'Put the turn and the slide in one 4 × 4 matrix.', 'One multiplication does both.', 'A chain of moves is one product.'],
    vo: "Here's an annoyance. Turning a point is a multiplication, but sliding it is an addition. Chain two moves and you get this: messy, and it gets worse with every joint. {s1} The fix is a small trick. Give every point a fourth coordinate that's always one. {s2} Then build a four-by-four matrix: the rotation in the top-left corner, the slide down the last column, and zero, zero, zero, one along the bottom. It's called a homogeneous transformation. {s3} Multiply it by the point, and out comes the point turned and slid, in one go. The one at the end is what picks up the slide. {s4} Now a whole chain of moves is just one product of four-by-four matrices, multiplied in order.",
    why: 'The homogeneous matrix is motivated by the problem it solves, not presented as notation.',
    svg: () => hd('The 4 × 4 trick') + t(40, 110, 'turn: multiply', { s: 17, c: 'c', w: 700 }) + fm(230, 110, 'p′ = R p', { s: 20 }) +
      t(40, 145, 'slide: add', { s: 17, c: 'c', w: 700 }) + fm(230, 145, 'p′ = p + t', { s: 20 }) + t(40, 180, 'two moves', { s: 17, c: 'r', w: 700 }) + fm(230, 180, 'p″ = R₂(R₁ p + t₁) + t₂', { s: 20, c: 'r' }) +
      frag(1, t(40, 245, 'add a 1', { s: 17, c: 'b', w: 700 }) + mat(150, 215, [['x'], ['y'], ['z'], ['1']], { cw: 40, rh: 30, s: 18, colc: ['i'] })) +
      frag(2, fm(330, 300, 'H =', { s: 22 }) + R_(400, 230, 188, 142, 'c', 0.1, { rx: 6, sw: 0 }) + R_(586, 230, 56, 142, 'b', 0.12, { rx: 6, sw: 0 }) +
        mat(392, 225, Hrows, { cw: 62, rh: 40, s: 18, colc: ['c', 'c', 'c', 'b'] }) + t(494, 212, 'R: the turn', { a: 'middle', s: 14, c: 'c', w: 700 }) + t(614, 212, 't: the slide', { a: 'middle', s: 14, c: 'b', w: 700 })) +
      frag(3, fm(700, 300, 'H', { s: 24 }) + mat(730, 250, [['p'], ['1']], { cw: 40, rh: 40, s: 20 }) + fm(800, 300, '=', { s: 24 }) + mat(825, 250, [['R p + t'], ['1']], { cw: 110, rh: 40, s: 20 })) +
      frag(4, t(500, 470, 'a chain of moves is one product:', { a: 'middle', s: 20, c: 'g', w: 700 }) + fm(500, 505, 'H = H₁ H₂ ⋯ Hₙ', { a: 'middle', s: 24, c: 'g', w: 700 })) });

  const HW = [['0', '−1', '0', '2'], ['1', '0', '0', '0'], ['0', '0', '1', '1'], ['0', '0', '0', '1']], ROWSUM = ['0·1 + (−1)·0 + 0·0 + 2·1 = 2', '1·1 + 0·0 + 0·0 + 0·1 = 1', '0·1 + 0·0 + 1·0 + 1·1 = 1'];
  const rowHi = r => R_(434, 105 + r * 40, 216, 40, 'a', 0.16, { rx: 6, sw: 1.5 }) + R_(668, 105 + r * 40, 48, 40, 'a', 0.16, { rx: 6, sw: 1.5 }) + R_(764, 105 + r * 40, 48, 40, 'a', 0.16, { rx: 6, sw: 1.5 });
  add({ s: 2, d: 43, ti: 'Worked: turn, then slide', b: '5.3',
    tech: 'Right: H for "turn 90° about z, then slide by (2, 0, 1)" = [[0, −1, 0, 2], [1, 0, 0, 0], [0, 0, 1, 1], [0, 0, 0, 1]] times [1, 0, 0, 1] = an empty column. Steps 1–3: one row at a time lights amber across H, the point and the answer; the row sum appears below in mono; the answer cell fills: 2, then 1, then 1. Left: a 3-D floor frame. Step 4: the block\'s frame appears at (2, 0, 1), turned 90° (its u axis along y), with the point at u = 1; a green dot at (2, 1, 1) with a dashed drop to the floor; caption: (1, 0, 0) in the block\'s frame is (2, 1, 1) on the floor.',
    mo: ['Turn 90° about z, then slide by (2, 0, 1).', 'Row 1: 2.', 'Row 2: 1.', 'Row 3: 1.', 'The point (1, 0, 0) on the block is (2, 1, 1) on the floor.'],
    vo: "Let's run one. A block's frame is turned 90 degrees about z, then slid by 2 along x and 1 up. Here's its matrix: the turn in the corner, the slide down the side. Where does the point one unit along the block's own x axis end up? Multiply. {s1} The first row gives 2. {s2} The second gives 1. {s3} The third gives 1. {s4} So the point at 1, 0, 0 on the block is at 2, 1, 1 on the floor. You can see why: the turn swings the block's x axis round to point along y, and the slide lifts it and carries it over by 2.",
    why: 'One fully worked homogeneous product, row by row, checked against the picture.',
    svg: () => {
      const M = iso(270, 390, 85);
      return hd('Worked: turn, then slide') + axes3(M, [1.8, 1.4, 2]) + t(190, 470, 'floor frame', { a: 'middle', s: 14, c: 'd' }) +
        t(440, 90, 'turn 90° about z, then slide by (2, 0, 1)', { s: 15, c: 'd' }) + mat(426, 100, HW, { cw: 50, rh: 40, s: 19 }) + mat(660, 100, [['1'], ['0'], ['0'], ['1']], { cw: 40, rh: 40, s: 19 }) +
        fm(728, 190, '=', { s: 24 }) + mat(756, 100, [[''], [''], [''], ['']], { cw: 40, rh: 40, s: 19 }) + fm(788, 252, '1', { a: 'middle', s: 19, w: 600 }) +
        [0, 1, 2].map(r => frag(r + 1, fragOut(r + 2, rowHi(r)) + fm(470, 330 + r * 30, ROWSUM[r], { s: 17, c: 'a' }) + fm(788, 132 + r * 40, ['2', '1', '1'][r], { a: 'middle', s: 19, c: 'g', w: 700 }))).join('') +
        frag(4, vec3(M, [2, 0, 1], [2, 1, 1], 'c', { l: 'u', lo: [6, -6] }) + vec3(M, [2, 0, 1], [1.1, 0, 1], 'c', { l: 'v', lo: [-16, 4] }) + vec3(M, [2, 0, 1], [2, 0, 1.8], 'c', { l: 'w', lo: [6, 0] }) +
          seg3(M, [0, 0, 0], [2, 0, 0], 'd', { dash: 1 }) + seg3(M, [2, 0, 0], [2, 0, 1], 'd', { dash: 1 }) + dot(M, [2, 1, 1], 'g', { r: 7 }) + seg3(M, [2, 1, 1], [2, 1, 0], 'g', { dash: 1 }) +
          t(500, 515, '(1, 0, 0) in the block’s frame  =  (2, 1, 1) on the floor', { a: 'middle', s: 20, c: 'g', w: 700 }));
    } });

  /* ============ S3 · Four numbers per joint ============ */
  const AP = arm2.pts(160, 430, 260, 200, 45, -55);
  add({ s: 3, d: 38, ti: 'A frame on every joint', b: '5.4',
    tech: 'A large lilac two-link arm. Step 1: a teal frame at the base, "frame 0". Step 2: a frame at the elbow, its x along link 1, "frame 1", and a curved teal hop arrow from frame 0 to frame 1 labelled T₁. Step 3: a frame at the hand, x along link 2, "frame 2", hop T₂. Step 4: on the right: base → hand = T₁ T₂.',
    mo: ['Put a frame on every joint.', 'The base frame.', 'A frame at the elbow: one hop, one matrix.', 'A frame at the hand: another hop.', 'Base to hand: multiply the hops.'],
    vo: "Now apply this to an arm. The idea is to glue a frame to every link. {s1} One at the base. {s2} One at the elbow, pointing along the first link. The hop from the base frame to this one is a single four-by-four matrix: call it T one. {s3} One at the hand, pointing along the second link. The hop from the elbow to the hand is T two. {s4} To get from the base to the hand, multiply the hops in order: T one times T two. With six joints, it's six matrices in a row.",
    why: 'Turns the arm into a chain of frames, so "multiply the matrices" has an obvious meaning.',
    svg: () => hd('A frame on every joint') + arm2(160, 430, 260, 200, 45, -55, { sw: 14, op: 0.7 }) +
      frag(1, frame2(160, 430, 0, 70, { c: 'c', n: ['x₀', 'y₀'] }) + t(150, 470, 'frame 0', { a: 'end', s: 14, c: 'c', w: 700 })) +
      frag(2, frame2(AP.e[0], AP.e[1], 45, 70, { c: 'c', n: ['x₁', 'y₁'] }) + PA(`M200 380 Q240 260 ${AP.e[0] - 20} ${AP.e[1] + 10}`, 'c', { sw: 2.5, dash: 1 }) + t(195, 300, 'T₁', { s: 20, c: 'c', w: 700, m: 1 })) +
      frag(3, frame2(AP.t[0], AP.t[1], -10, 70, { c: 'c', n: ['x₂', 'y₂'] }) + PA(`M${AP.e[0] + 20} ${AP.e[1] - 30} Q${AP.e[0] + 120} ${AP.e[1] - 90} ${AP.t[0] - 10} ${AP.t[1] - 20}`, 'c', { sw: 2.5, dash: 1 }) +
        t(AP.e[0] + 100, AP.e[1] - 85, 'T₂', { s: 20, c: 'c', w: 700, m: 1 })) +
      frag(4, t(780, 470, 'base → hand', { a: 'middle', s: 20, w: 700 }) + fm(780, 505, '= T₁ T₂', { a: 'middle', s: 26, c: 'g', w: 700 })) });

  const dhPanel = (i, name, sym, draw) => {
    const x = 30 + i * 240, M = iso(x + 95, 330, 52);
    return box(x, 100, 220, 300, 'c', { fo: 0.04 }) + t(x + 110, 130, `${i + 1}. ${name}`, { a: 'middle', s: 16, c: 'c', w: 700 }) + axes3(M, [1.6, 1.9, 2.2]) + draw(M) +
      t(x + 110, 390, sym, { a: 'middle', s: 16, w: 600 });
  };
  add({ s: 3, d: 38, ti: 'Four moves per hop', b: '5.4',
    tech: 'Four teal cards in a row, one per step, each with small 3-D axes and one move highlighted: (1) "turn about z": an amber spin arrow round z, "joint angle θ"; (2) "slide along z": an amber arrow up z, "joint offset b"; (3) "slide along the new x": an amber arrow along x, "link length a"; (4) "twist about x": an amber spin round x, "twist angle α". Step 5: caption: Denavit–Hartenberg, 1955: four numbers per joint, always in this order.',
    mo: ['Every hop is built from four moves.', 'Turn about z: the joint angle.', 'Slide along z: the joint offset.', 'Slide along the new x: the link length.', 'Twist about x: the twist angle.', 'Four numbers per joint, in this order.'],
    vo: "There's a standard recipe for these hops, and it needs just four numbers per joint. {s1} First, turn about the joint's z axis. That's the joint angle, theta. {s2} Second, slide along z. That's the joint offset, b. {s3} Third, slide along the new x axis. That's the link length, a. {s4} Fourth, twist about that x axis. That's the twist angle, alpha. {s5} Always these four, always in this order, because each move happens in the frame the previous one left behind. It's called the Denavit–Hartenberg convention, from 1955, and it describes almost every robot arm ever built.",
    why: 'Gives the four parameters a physical order (turn, slide, slide, twist), which is what makes them memorable.',
    svg: () => hd('Four moves per hop') +
      [['turn about z', 'joint angle θ', M => spin(M, 2, 1.4, 0.55, 'a')], ['slide along z', 'joint offset b', M => vec3(M, [0, 0, 0.2], [0, 0, 1.9], 'a', { sw: 4 })],
       ['slide along x', 'link length a', M => vec3(M, [0.2, 0, 0], [1.7, 0, 0], 'a', { sw: 4 })], ['twist about x', 'twist angle α', M => spin(M, 0, 1.2, 0.5, 'a')]]
        .map(([n, s, d], i) => frag(i + 1, dhPanel(i, n, s, d))).join('') +
      frag(5, t(500, 450, 'Denavit–Hartenberg (1955): four numbers per joint, always in this order', { a: 'middle', s: 18, c: 'g', w: 700 })) });

  const Ti = [['cos θᵢ', '−sin θᵢ', '0', 'aᵢ cos θᵢ'], ['sin θᵢ', 'cos θᵢ', '0', 'aᵢ sin θᵢ'], ['0', '0', '1', 'bᵢ'], ['0', '0', '0', '1']];
  add({ s: 3, d: 42, ti: 'The arm as a table', b: '5.4',
    tech: 'Step 1: a DH table for the flat two-link arm: columns joint · b · θ · a · α; row 1: 1 · 0 · θ₁ · l₁ · 0; row 2: 2 · 0 · θ₂ · l₂ · 0 (θ column amber, a column lilac). Step 2: the 4 × 4 matrix Tᵢ built from one row (with α = 0), its last column blue. Step 3: T₁ T₂\'s last column, green: x = l₁ cos θ₁ + l₂ cos(θ₁ + θ₂), y = l₁ sin θ₁ + l₂ sin(θ₁ + θ₂): where the hand is.',
    mo: ['The arm becomes a table.', 'One row per joint.', 'Each row makes one 4 × 4 matrix.', 'Multiply them: the hand\'s position.'],
    vo: "So the whole arm becomes a small table, {s1} one row per joint. For a flat two-link arm, the offsets and twists are all zero. All that's left is each joint's angle, and each link's length. {s2} Each row turns into one four-by-four matrix. With no twist, the turn sits in the corner, and the slide down the last column is the link length, pointed along the joint angle. {s3} Multiply the two, and the last column tells you exactly where the hand is: l one cos theta one, plus l two cos of theta one plus theta two, across; and the same with sines, up.",
    why: 'Takes the recipe all the way to a formula, using the corrected product (the angle in the second term is θ₁ + θ₂).',
    svg: () => hd('The arm as a table') +
      frag(1, cells(40, 110, ['joint', 'b', 'θ', 'a', 'α'], { w: 70, h: 40, s: 17, c: 's', fo: 0.05 }) + cells(40, 156, ['1', '0', 'θ₁', 'l₁', '0'], { w: 70, h: 40, s: 18, tc: { 2: 'a', 3: 'v' } }) +
        cells(40, 202, ['2', '0', 'θ₂', 'l₂', '0'], { w: 70, h: 40, s: 18, tc: { 2: 'a', 3: 'v' } })) +
      frag(2, fm(420, 180, 'Tᵢ =', { s: 22 }) + mat(490, 100, Ti, { cw: 110, rh: 40, s: 17, colc: ['i', 'i', 'i', 'b'] }) + t(700, 290, 'with α = 0', { a: 'middle', s: 13, c: 'd' })) +
      frag(3, t(40, 360, 'T₁ T₂, last column: where the hand is', { s: 18, c: 'g', w: 700 }) +
        fm(60, 405, 'x = l₁ cos θ₁ + l₂ cos(θ₁ + θ₂)', { s: 22, c: 'g' }) + fm(60, 445, 'y = l₁ sin θ₁ + l₂ sin(θ₁ + θ₂)', { s: 22, c: 'g' })) });

  /* ============ S4 · Forward and inverse ============ */
  const dial = (x, y, ang, l) => C_(x, y, 32, 'v', 0.08) + line(x, y, x + 26 * Math.cos(ang * DEG), y - 26 * Math.sin(ang * DEG), 'v', { sw: 4 }) + t(x, y + 54, l, { a: 'middle', s: 16, c: 'v', w: 700 });
  add({ s: 4, d: 34, ti: 'Two questions', b: '6.1',
    tech: 'Left: a lilac "joint space" card with two dials θ₁ and θ₂. Right: a teal "task space" card with a small x–y grid and a green hand dot. Step 1: a top arrow left → right, "forward kinematics: one answer". Step 2: a bottom arrow right → left, "inverse kinematics: two answers, one, or none".',
    mo: ['Joint angles on one side, the hand\'s position on the other.', 'Forward: set the joints, find the hand. One answer.', 'Inverse: choose the hand, find the joints. Maybe two, maybe none.'],
    vo: "That formula answers the first of two big questions. On one side are the joint angles, the numbers the motors control. On the other is where the hand is in the room. {s1} Going this way is forward kinematics: I set the joints, where is the hand? It's always easy, and there's always exactly one answer. {s2} Going back is inverse kinematics: I want the hand there, how do I set the joints? That's harder. There may be two answers, or one, or none at all.",
    why: 'Frames the rest of the video as two arrows between two spaces.',
    svg: () => hd('Two questions') + box(40, 170, 300, 220, 'v', { fo: 0.05 }) + t(190, 200, 'joint space', { a: 'middle', s: 19, c: 'v', w: 700 }) + dial(125, 275, 30, 'θ₁') + dial(255, 275, 110, 'θ₂') +
      box(660, 170, 300, 220, 'c', { fo: 0.05 }) + t(810, 200, 'task space', { a: 'middle', s: 19, c: 'c', w: 700 }) + grid(plane(720, 360, 50), 0, 4, 0, 2.6, {}) + C_(840, 260, 8, 'g', 1, { sw: 0 }) + t(852, 252, '(x, y)', { s: 15, c: 'g', m: 1 }) +
      frag(1, arr(350, 230, 650, 230, 'v', { sw: 3.5 }) + t(500, 215, 'forward kinematics', { a: 'middle', s: 17, w: 700 }) + t(500, 262, 'one answer', { a: 'middle', s: 15, c: 'g', w: 700 })) +
      frag(2, arr(650, 340, 350, 340, 'c', { sw: 3.5 }) + t(500, 325, 'inverse kinematics', { a: 'middle', s: 17, w: 700 }) + t(500, 372, 'two answers, one, or none', { a: 'middle', s: 15, c: 'r', w: 700 })) });

  const MF = plane(160, 440, 170), q1 = 35, q2 = 50, q3 = -60, L1 = 1.2, L2 = 1, L3 = 0.5;
  const E1 = [L1 * Math.cos(q1 * DEG), L1 * Math.sin(q1 * DEG)], E2 = [E1[0] + L2 * Math.cos((q1 + q2) * DEG), E1[1] + L2 * Math.sin((q1 + q2) * DEG)], E3 = [E2[0] + L3 * Math.cos((q1 + q2 + q3) * DEG), E2[1] + L3 * Math.sin((q1 + q2 + q3) * DEG)];
  add({ s: 4, d: 49, ti: 'Forward: add the arrows', b: '6.2',
    tech: 'A plane, base at the origin. Step 1: link 1 as a lilac arrow of length l₁ at angle θ₁ (arc at the base). Step 2: link 2 as an arrow from the elbow, its angle θ₂ marked against link 1\'s dashed extension, and its total angle θ₁ + θ₂ marked against a dashed horizontal: angles add along the chain. Step 3: the formula on the right: tip = l₁(cos θ₁, sin θ₁) + l₂(cos(θ₁+θ₂), sin(θ₁+θ₂)). Step 4: a short third link from the tip; the hand\'s heading = θ₁ + θ₂ + θ₃.',
    mo: ['Forward kinematics, flat arm.', 'Link 1: an arrow at θ₁.', 'Link 2: an arrow at θ₁ + θ₂. Angles add.', 'The tip is the sum of the arrows.', 'A third link adds a third arrow; the heading adds up too.'],
    vo: "For a flat arm, you can even see forward kinematics without matrices. {s1} Link one is an arrow of length l one, pointing at angle theta one. {s2} Link two is another arrow, starting at the elbow. Its joint angle, theta two, is measured from link one, so compared with the floor it points at theta one plus theta two. Angles add up along the chain. {s3} The hand is just the sum of the two arrows: l one times cos and sin of theta one, plus l two times cos and sin of theta one plus theta two. That's the same answer the matrices gave. {s4} A third link adds a third arrow, and the direction the hand faces is all three angles added together.",
    why: 'The vector-sum picture explains the formula from the table; "angles add" is the one idea to carry.',
    svg: () => hd('Forward: add the arrows') + grid(MF, -0.2, 2.2, -0.1, 2.2, { nogrid: 1 }) +
      frag(1, vec(MF, [0, 0], E1, 'v', { l: 'l₁', lo: [-20, -16], sw: 4 }) + arc(MF, [0, 0], 0, q1 * DEG, 50, 'a', { l: 'θ₁' })) +
      frag(2, vec(MF, E1, E2, 'v', { l: 'l₂', lo: [10, 20], sw: 4 }) + seg(MF, E1, [E1[0] + 0.5 * Math.cos(q1 * DEG), E1[1] + 0.5 * Math.sin(q1 * DEG)], 'd', { dash: 1 }) +
        seg(MF, E1, [E1[0] + 0.5, E1[1]], 'd', { dash: 1 }) + arc(MF, E1, q1 * DEG, (q1 + q2) * DEG, 40, 'a', { l: 'θ₂' }) + arc(MF, E1, 0, (q1 + q2) * DEG, 70, 'c', {}) +
        t(MF(E1[0] + 0.48, E1[1] + 0.25)[0], MF(E1[0] + 0.48, E1[1] + 0.25)[1], 'θ₁ + θ₂', { s: 15, c: 'c', w: 700 })) +
      frag(3, t(560, 150, 'the tip = the sum of the arrows', { s: 17, c: 'g', w: 700 }) + fm(560, 195, 'x = l₁ cos θ₁ + l₂ cos(θ₁ + θ₂)', { s: 18 }) + fm(560, 230, 'y = l₁ sin θ₁ + l₂ sin(θ₁ + θ₂)', { s: 18 })) +
      frag(4, vec(MF, E2, E3, 'v', { l: 'l₃', lo: [4, -10], sw: 4 }) + t(560, 320, 'a third link: a third arrow', { s: 17, w: 600 }) + fm(560, 360, 'heading φ = θ₁ + θ₂ + θ₃', { s: 18, c: 'g' })) });

  const MW = plane(260, 450, 200);
  add({ s: 4, d: 36, ti: 'Worked: forward', b: '6.2',
    tech: 'A plane with 1-unit ticks; a two-link arm with l₁ = l₂ = 1. Step 1: θ₁ = 0°: link 1 lies along x to (1, 0). Step 2: θ₂ = 90°: link 2 points straight up, the tip at (1, 1), a green dot. Step 3: on the right, the sum: (cos 0°, sin 0°) + (cos 90°, sin 90°) = (1, 0) + (0, 1) = (1, 1). Step 4: a line: in 3-D, the same chaining with 4 × 4 matrices, T = T₁ T₂ ⋯ Tₙ, the closure equation.',
    mo: ['Both links 1 long.', 'θ₁ = 0°.', 'θ₂ = 90°: the tip is at (1, 1).', 'Add the arrows.', 'In 3-D: multiply the matrices.'],
    vo: "Let's put numbers in. Both links are one unit long. {s1} Set the shoulder to zero degrees: link one lies flat along x, ending at one, zero. {s2} Set the elbow to 90 degrees: link two points straight up. {s3} Add the arrows: one, zero, plus zero, one, puts the hand at one, one. {s4} For a real arm in three dimensions, the chaining is the product of the four-by-four matrices, one per joint, and the result describes the hand's position and orientation together. That product is sometimes called the closure equation.",
    why: 'The pose used for every worked number from here on.',
    svg: () => hd('Worked: forward') + grid(MW, -0.3, 1.5, -0.1, 1.4, { ticks: 1 }) +
      frag(1, arm2(260, 450, 200, 0.01, 0, 0, { sw: 12, nogrip: 1 }) + t(360, 480, 'θ₁ = 0°', { a: 'middle', s: 17, c: 'a', w: 700 })) +
      frag(2, arm2(260, 450, 200, 200, 0, 90, { sw: 12 }) + dot(MW, [1, 1], 'g', { r: 8, l: '(1, 1)', lo: [14, -6] }) + t(475, 350, 'θ₂ = 90°', { s: 17, c: 'a', w: 700 })) +
      frag(3, fm(560, 150, '(cos 0°, sin 0°)', { s: 19 }) + fm(560, 185, '+ (cos 90°, sin 90°)', { s: 19 }) + fm(560, 225, '= (1, 0) + (0, 1)', { s: 19 }) + fm(560, 265, '= (1, 1)', { s: 22, c: 'g', w: 700 })) +
      frag(4, t(560, 350, 'in 3-D: the same chaining', { s: 17, w: 600 }) + fm(560, 390, 'T = T₁ T₂ ⋯ Tₙ', { s: 22, c: 'c', w: 700 }) + t(560, 420, 'the closure equation', { s: 14, c: 'd' })) });

  const MI = plane(160, 440, 170), TG = [1.4, 1.0], EU = [0.408, 1.128], ED = [1.2, 0.02];
  add({ s: 4, d: 47, ti: 'Inverse: find the triangle', b: '6.3',
    tech: 'A plane with the base at the origin and a green target. Step 1: a dashed line r from the base to the target. Step 2: the triangle base–elbow–target in lilac, sides l₁, l₂, r; the law of cosines on the right: r² = l₁² + l₂² + 2 l₁ l₂ cos θ₂, so cos θ₂ = (r² − l₁² − l₂²) / (2 l₁ l₂). Step 3: the triangle flipped across r, a ghost arm: "elbow up" and "elbow down". Step 4: θ₁ = atan2(py, px) − atan2(l₂ sin θ₂, l₁ + l₂ cos θ₂).',
    mo: ['A target for the hand.', 'Its distance from the shoulder: r.', 'Shoulder, elbow, target: a triangle. The law of cosines gives the elbow angle.', 'The triangle can flip: elbow up, or elbow down.', 'Then the shoulder angle follows.'],
    vo: "Now the hard direction. Here's a target for the hand. {s1} Draw a line from the shoulder to it, of length r. {s2} The shoulder, the elbow and the target make a triangle, with sides l one, l two, and r. All three lengths are known, so the law of cosines gives the angle at the elbow: cos theta two is r squared minus l one squared minus l two squared, over twice l one l two. {s3} But a triangle on a given base can flip over. So there are two answers: elbow up, and elbow down. {s4} Once you've picked one, the shoulder angle follows: the direction to the target, minus the angle the triangle makes at the shoulder.",
    why: 'The real geometric route (law of cosines on the triangle), with θ₁ in the single correct form, not as a ± that produces false solutions.',
    svg: () => hd('Inverse: find the triangle') + grid(MI, -0.2, 2, -0.1, 1.8, { nogrid: 1 }) + dot(MI, TG, 'g', { r: 8, l: 'target', lo: [12, -8] }) +
      frag(1, seg(MI, [0, 0], TG, 'd', { dash: 1, sw: 2 }) + t(MI(0.75, 0.42)[0] + 6, MI(0.75, 0.42)[1] + 18, 'r', { s: 18, c: 'd', w: 700, it: 1 })) +
      frag(2, arm2(160, 440, 204, 170, 70.11, -77.49, { sw: 10, nogrip: 1 }) + t(MI(0.15, 0.7)[0] - 10, MI(0.15, 0.7)[1], 'l₁', { a: 'end', s: 17, c: 'v', w: 700 }) +
        t(MI(0.95, 1.2)[0], MI(0.95, 1.2)[1], 'l₂', { s: 17, c: 'v', w: 700 }) + t(MI(EU[0], EU[1])[0] - 10, MI(EU[0], EU[1])[1] - 18, 'elbow up', { a: 'end', s: 14, c: 'v', w: 700 }) +
        fm(520, 150, 'r² = l₁² + l₂² + 2 l₁ l₂ cos θ₂', { s: 18 }) + fm(520, 195, 'cos θ₂ = (r² − l₁² − l₂²) / (2 l₁ l₂)', { s: 18, c: 'a' })) +
      frag(3, arm2(160, 440, 204, 170, 0.97, 77.49, { sw: 10, nogrip: 1, ghost: 1 }) + t(MI(ED[0], ED[1])[0] + 10, MI(ED[0], ED[1])[1] + 24, 'elbow down', { s: 14, c: 'v', w: 700 }) +
        t(520, 260, 'the triangle can flip: two answers', { s: 17, c: 'r', w: 700 })) +
      frag(4, t(520, 330, 'then the shoulder:', { s: 16, c: 'd' }) + fm(520, 365, 'θ₁ = atan2(py, px)', { s: 18 }) + fm(520, 395, '     − atan2(l₂ sin θ₂, l₁ + l₂ cos θ₂)', { s: 18 })) });

  const RO = 1.9 * 110, RI = 0.5 * 110, CX = 300, CY = 300;
  add({ s: 4, d: 38, ti: 'Out of reach', b: '6.3',
    tech: 'A shaded teal annulus around the shoulder (outer radius l₁ + l₂, inner |l₁ − l₂|), "reachable workspace", with a small arm inside. Step 1: a red target beyond the outer ring; the arm stretched straight towards it, falling short, "too far: no triangle". Step 2: a red target inside the hole, "too close: no triangle". Step 3: the rule on the right: reachable when |l₁ − l₂| ≤ r ≤ l₁ + l₂.',
    mo: ['Where can the hand reach?', 'Too far: no triangle.', 'Too close: no triangle either.', 'The reachable workspace is a ring.'],
    vo: "Sometimes there's no answer at all. {s1} If the target is farther than the two links laid end to end, no triangle can reach it. The arm stretches out straight and still falls short. {s2} And if the links have different lengths, there's a hole in the middle: a target too close to the shoulder can't be reached either, because the elbow can't fold the hand in that far. {s3} So the places a flat two-link arm can reach form a ring. It's the arm's reachable workspace. Inverse kinematics has an answer only inside it.",
    why: 'Turns "no solution" into a shaded region that can be pointed at.',
    svg: () => hd('Out of reach') + `<path d="M${CX - RO} ${CY} a${RO} ${RO} 0 1 0 ${2 * RO} 0 a${RO} ${RO} 0 1 0 ${-2 * RO} 0 Z M${CX - RI} ${CY} a${RI} ${RI} 0 1 1 ${2 * RI} 0 a${RI} ${RI} 0 1 1 ${-2 * RI} 0 Z" fill="${col('c')}" fill-opacity=".12" stroke="${col('c')}" stroke-width="2" fill-rule="evenodd"/>` +
      t(CX, CY + RO + 26, 'reachable workspace', { a: 'middle', s: 15, c: 'c', w: 700 }) + arm2(CX, CY, 132, 77, 60, -100, { sw: 8, nobase: 1 }) +
      frag(1, C_(CX + 240, CY - 120, 9, 'r', 1, { sw: 0 }) + arm2(CX, CY, 132, 77, -Math.atan2(-120, 240) / DEG, 0, { sw: 8, nobase: 1, ghost: 1 }) + t(CX + 250, CY - 140, 'too far', { s: 15, c: 'r', w: 700 })) +
      frag(2, C_(CX + 20, CY + 25, 7, 'r', 1, { sw: 0 }) + t(CX + 30, CY + 50, 'too close', { s: 15, c: 'r', w: 700 })) +
      frag(3, t(620, 250, 'reachable when', { s: 18, w: 600 }) + fm(620, 295, '|l₁ − l₂| ≤ r ≤ l₁ + l₂', { s: 22, c: 'g', w: 700 }) + t(620, 340, 'outside the ring: no triangle,', { s: 16, c: 'd' }) + t(620, 364, 'so no joint angles at all', { s: 16, c: 'd' })) });

  const MV = plane(220, 450, 200);
  add({ s: 4, d: 42, ti: 'Worked: inverse', b: '6.3',
    tech: 'A plane with 1-unit ticks and a green target at (1, 1); l₁ = l₂ = 1. Step 1: right side: r² = 1² + 1² = 2; cos θ₂ = (2 − 1 − 1) / 2 = 0; θ₂ = ±90°. Step 2: θ₁ = 45° − atan2(±1, 1) = 45° ∓ 45°. Step 3: arm one, (0°, 90°), elbow at (1, 0). Step 4: arm two, (90°, −90°), elbow at (0, 1), both tips on the target; captions with each pair.',
    mo: ['Target: (1, 1). Both links 1 long.', 'The elbow: ±90°.', 'The shoulder: 0° or 90°.', 'Answer one: (0°, 90°).', 'Answer two: (90°, −90°).'],
    vo: "Same arm, both links one unit, and the target is the point one, one. {s1} r squared is one plus one, so two. Then cos theta two is two minus one minus one, over two: zero. So the elbow is at plus or minus 90 degrees. {s2} The direction to the target is 45 degrees, and the triangle's angle at the shoulder is another 45. So the shoulder is at either zero or 90 degrees. {s3} Answer one: shoulder at zero, elbow at 90. That's exactly the arm from the forward example. {s4} Answer two: shoulder at 90, elbow at minus 90. Two different arms, one hand position.",
    why: 'Runs the inverse on the exact pose the forward example produced, and finds that pose plus its mirror twin.',
    svg: () => hd('Worked: inverse') + grid(MV, -0.3, 1.5, -0.1, 1.4, { ticks: 1 }) + dot(MV, [1, 1], 'g', { r: 8, l: '(1, 1)', lo: [14, -10] }) +
      frag(1, fm(560, 140, 'r² = 1² + 1² = 2', { s: 19 }) + fm(560, 175, 'cos θ₂ = (2 − 1 − 1) / 2 = 0', { s: 19 }) + fm(560, 210, 'θ₂ = ±90°', { s: 20, c: 'a', w: 700 })) +
      frag(2, fm(560, 265, 'θ₁ = 45° − atan2(±1, 1)', { s: 19 }) + fm(560, 300, '   = 45° ∓ 45°', { s: 19 }) + fm(560, 335, 'θ₁ = 0° or 90°', { s: 20, c: 'a', w: 700 })) +
      frag(3, arm2(220, 450, 200, 200, 0, 90, { sw: 11 }) + t(560, 400, 'answer one: (0°, 90°)', { s: 18, c: 'v', w: 700 })) +
      frag(4, arm2(220, 450, 200, 200, 90, -90, { sw: 11, ghost: 1 }) + t(560, 435, 'answer two: (90°, −90°)', { s: 18, c: 'v', w: 700 }) + t(560, 470, 'two arms, one hand position', { s: 16, c: 'g', w: 700 })) });

  add({ s: 4, d: 47, ti: 'Bigger arms', b: '6.3.2',
    tech: 'Left card "peel the matrices": T₁ T₂ T₃ T₄ T₅ T₆ = target in mono; step 1 strikes T₁ off the left by multiplying both sides by T₁⁻¹: T₂ ⋯ T₆ = T₁⁻¹ · target; caption: solve for θ₁, then repeat. Step 2, right card "search numerically": a small arm with a dotted path of tip positions spiralling into a green target, "nudge the joints, measure the miss, repeat". Step 3: caption: six joints can give up to sixteen answers.',
    mo: ['Six joints: no simple triangle.', 'Peel the matrices off one joint at a time.', 'Or search: nudge, measure, repeat.', 'And the answers multiply.'],
    vo: "For a full six-joint arm, there's no single triangle to draw. Two approaches are used. {s1} The first peels the matrices off one at a time. Multiply both sides by the inverse of the first joint's matrix, and the left side no longer depends on theta one, so you can solve for it. Then repeat for theta two, and so on down the chain. {s2} The second is a numerical search. Guess some joint angles, see how far the hand misses, nudge the joints to shrink the miss, and repeat until it's close enough. {s3} Either way, more joints mean more answers. A general six-joint arm can have up to sixteen ways to put its hand in the same place.",
    why: 'Names both real methods in a sentence each, without the long algebra.',
    svg: () => hd('Bigger arms') + box(40, 100, 440, 300, 'c', { fo: 0.04 }) + t(60, 132, 'peel the matrices', { s: 19, c: 'c', w: 700 }) + fm(60, 190, 'T₁ T₂ T₃ T₄ T₅ T₆ = target', { s: 19 }) +
      frag(1, fm(60, 245, 'T₂ T₃ T₄ T₅ T₆ = T₁⁻¹ · target', { s: 19, c: 'a' }) + t(60, 300, 'the left side no longer has θ₁:', { s: 15 }) + t(60, 324, 'solve for it, then repeat', { s: 15 })) +
      frag(2, box(520, 100, 440, 300, 'c', { fo: 0.04 }) + t(540, 132, 'search numerically', { s: 19, c: 'c', w: 700 }) + arm2(600, 360, 110, 90, 60, -40, { sw: 8 }) + C_(860, 200, 9, 'g', 1, { sw: 0 }) +
        pl(samp(k => { const e = Math.exp(-3 * k), a = 5 * k, dx = -120.4, dy = 33.9; return [860 + e * (dx * Math.cos(a) - dy * Math.sin(a)), 200 + e * (dx * Math.sin(a) + dy * Math.cos(a))]; }, 0, 1, 40), 'v', { sw: 2, dash: 1 }) +
        t(540, 160, 'nudge the joints, measure the miss, repeat', { s: 14, c: 'd' })) +
      frag(3, t(500, 460, 'six joints: up to sixteen answers for one hand position', { a: 'middle', s: 19, c: 'r', w: 700 })) });

  /* ============ S5 · How fast: the Jacobian ============ */
  const MJ = plane(260, 450, 180);
  add({ s: 5, d: 48, ti: 'Wiggle one joint', b: '6.4',
    tech: 'The arm at (0°, 90°), l₁ = l₂ = 1, on a plane. Step 1: the elbow frozen; a dashed arc about the shoulder through the tip; a teal velocity arrow at the tip, (−1, 1), perpendicular to the dashed shoulder–tip line (right-angle mark), "turn the shoulder: column 1". Step 2: a dashed arc about the elbow; a blue arrow (−1, 0), perpendicular to elbow–tip, "turn the elbow: column 2". Step 3: on the right, J with the two columns in those colours: [[−1, −1], [1, 0]].',
    mo: ['How fast does the hand move?', 'Turn only the shoulder: the tip moves at right angles to shoulder–tip.', 'Turn only the elbow: at right angles to elbow–tip.', 'Those two velocities are the columns of the Jacobian.'],
    vo: "The last question: when the joints move, how fast does the hand move, and which way? Take the arm at zero and 90 degrees. {s1} Freeze the elbow and turn only the shoulder, at one radian per second. The whole arm swings round the shoulder, so the tip moves at right angles to the line from the shoulder to the tip. Here, that's minus one, one. {s2} Now freeze the shoulder and turn only the elbow. The tip swings round the elbow instead, at right angles to the second link: minus one, zero. {s3} Put those two velocities side by side as columns, and you have the Jacobian matrix. One column per joint: what that joint, alone, does to the hand.",
    why: 'Builds the Jacobian column by column from motion the viewer can see, at the pose already worked.',
    svg: () => hd('Wiggle one joint') + grid(MJ, -1.4, 1.5, -0.1, 1.6, { nogrid: 1 }) + arm2(260, 450, 180, 180, 0, 90, { sw: 11 }) +
      frag(1, seg(MJ, [0, 0], [1, 1], 'c', { dash: 1 }) + curve(MJ, samp(a => [Math.SQRT2 * Math.cos(a), Math.SQRT2 * Math.sin(a)], 25 * DEG, 70 * DEG), 'c', { sw: 1.5, dash: 1 }) +
        vec(MJ, [1, 1], [0.45, 1.55], 'c', { l: '(−1, 1)', lo: [-70, -6], sw: 4 }) + rmark(MJ, [1, 1], [-1, -1], [-1, 1], 12, 'c') +
        t(560, 160, 'turn only the shoulder', { s: 17, c: 'c', w: 700 }) + t(560, 184, 'column 1: (−1, 1)', { s: 16, m: 1 })) +
      frag(2, curve(MJ, samp(a => [1 + Math.cos(a), Math.sin(a)], 70 * DEG, 110 * DEG), 'b', { sw: 1.5, dash: 1 }) + vec(MJ, [1, 1], [0.45, 1], 'b', { l: '(−1, 0)', lo: [-74, 22], sw: 4 }) +
        rmark(MJ, [1, 1], [0, -1], [-1, 0], 12, 'b') + t(560, 240, 'turn only the elbow', { s: 17, c: 'b', w: 700 }) + t(560, 264, 'column 2: (−1, 0)', { s: 16, m: 1 })) +
      frag(3, fm(560, 375, 'J =', { s: 24 }) + mat(620, 325, [['−1', '−1'], ['1', '0']], { cw: 60, rh: 44, s: 22, colc: ['c', 'b'] })) });

  add({ s: 5, d: 52, ti: 'Joint speeds in, hand speed out', b: '6.4',
    tech: 'Step 1: the general Jacobian of the flat two-link arm, mono: J = [[−l₁ sin θ₁ − l₂ sin(θ₁+θ₂), −l₂ sin(θ₁+θ₂)], [l₁ cos θ₁ + l₂ cos(θ₁+θ₂), l₂ cos(θ₁+θ₂)]], and "v = J θ̇". Step 2: at (0°, 90°), l = 1: J = [[−1, −1], [1, 0]]. Step 3: J × (1, 0) = (−1, 1): shoulder only. Step 4: J × (1, −1) = (0, 1), with a small arm and a green up arrow at the tip: shoulder forward, elbow back, the hand moves straight up. Step 5: a note: in 3-D, J has six rows: three for how fast the hand moves, three for how fast it turns.',
    mo: ['The Jacobian, in general.', 'At (0°, 90°).', 'Shoulder only: (−1, 1).', 'Shoulder forward, elbow back: straight up.', 'In 3-D: six rows.'],
    vo: "Written out for any pose, the Jacobian looks like this. Each entry is how fast the hand's x or y changes as one joint turns. And the rule is simple: hand velocity equals the Jacobian times the joint speeds. {s1} At our pose, it's just minus one, minus one; one, zero. {s2} Turn only the shoulder, and the hand moves at minus one, one, as before. {s3} Now turn the shoulder forward and the elbow back at the same rate. Multiply, and you get zero, one: the hand moves straight up. That's how a controller plans a straight-line move: pick the hand velocity you want, and solve for the joint speeds. {s4} In three dimensions, the Jacobian has six rows: three for how fast the hand moves, and three for how fast it turns.",
    why: 'The correct planar Jacobian, then two products the viewer can check by eye.',
    svg: () => hd('Joint speeds in, hand speed out') +
      fm(40, 120, 'J =', { s: 22 }) + mat(90, 85, [['−l₁ sin θ₁ − l₂ sin(θ₁+θ₂)', '−l₂ sin(θ₁+θ₂)'], ['l₁ cos θ₁ + l₂ cos(θ₁+θ₂)', 'l₂ cos(θ₁+θ₂)']], { cw: 300, rh: 40, s: 16 }) +
      fm(770, 125, 'v = J θ̇', { s: 26, c: 'c', w: 700 }) +
      frag(1, t(40, 215, 'at (0°, 90°), l = 1:', { s: 16, c: 'd' }) + mat(200, 190, [['−1', '−1'], ['1', '0']], { cw: 50, rh: 36, s: 19 })) +
      frag(2, mat(40, 285, [['−1', '−1'], ['1', '0']], { cw: 50, rh: 36, s: 19 }) + mat(170, 285, [['1'], ['0']], { cw: 40, rh: 36, s: 19 }) + fm(240, 330, '=', { s: 22 }) +
        mat(270, 285, [['−1'], ['1']], { cw: 46, rh: 36, s: 19, c: 'c' }) + t(350, 330, 'shoulder only', { s: 15, c: 'd' })) +
      frag(3, mat(40, 385, [['−1', '−1'], ['1', '0']], { cw: 50, rh: 36, s: 19 }) + mat(170, 385, [['1'], ['−1']], { cw: 46, rh: 36, s: 19 }) + fm(246, 430, '=', { s: 22 }) +
        mat(276, 385, [['0'], ['1']], { cw: 40, rh: 36, s: 19, c: 'g' }) + t(350, 430, 'shoulder forward, elbow back: straight up', { s: 15, c: 'g', w: 700 }) +
        arm2(780, 470, 120, 120, 0, 90, { sw: 9 }) + arr(900, 350, 900, 280, 'g', { sw: 4 })) +
      frag(4, t(500, 530, 'in 3-D, J has six rows: three for how fast the hand moves, three for how fast it turns', { a: 'middle', s: 16, c: 'd' })) });

  const MS = plane(200, 330, 170);
  add({ s: 5, d: 43, ti: 'Singularity', b: '6.4',
    tech: 'The arm stretched straight along x (θ₂ = 0), l = 1. Step 1: both column arrows at the tip point straight up (teal from the shoulder, blue from the elbow), parallel. Step 2: right side: det J = l₁ l₂ sin θ₂; at θ₂ = 0 it is 0 (red); at θ₂ = 90° it was 1. Step 3: a red arrow pointing outward along the arm from the tip, crossed out: "no joint speeds can move the hand this way". Step 4: caption: near a singularity, small hand moves need huge joint speeds; controllers steer clear.',
    mo: ['Straighten the arm.', 'Both columns point the same way.', 'The determinant is zero: a singularity.', 'The hand cannot move outward at all.', 'Controllers keep away from it.'],
    vo: "Now straighten the arm out completely. {s1} Turning the shoulder moves the tip up. Turning the elbow also moves the tip up, just more slowly. Both columns point the same way. {s2} The Jacobian's determinant, which for this arm is l one times l two times the sine of the elbow angle, has dropped to zero. At our earlier pose it was one. {s3} That means there's a direction the hand simply can't move in, at any joint speed: straight out along the arm. This is called a singularity. {s4} Near one, even a small hand movement can demand enormous joint speeds, so robot controllers are built to steer well clear.",
    why: 'Singularity as the moment the two column arrows line up, with the determinant as the number that says so.',
    svg: () => hd('Singularity') + grid(MS, -0.2, 2.6, -0.6, 1.2, { nogrid: 1 }) + arm2(200, 330, 170, 170, 0, 0, { sw: 11 }) +
      frag(1, vec(MS, [2, 0], [2, 0.9], 'c', { sw: 4, l: 'column 1', lo: [10, 4] }) + vec(MS, [2.12, 0], [2.12, 0.45], 'b', { sw: 4, l: 'column 2', lo: [10, 14] })) +
      frag(2, fm(680, 150, 'det J = l₁ l₂ sin θ₂', { s: 20 }) + fm(680, 190, 'θ₂ = 0°:  det J = 0', { s: 20, c: 'r', w: 700 }) + fm(680, 225, 'θ₂ = 90°: det J = 1', { s: 18, c: 'd' })) +
      frag(3, vec(MS, [2.05, -0.25], [2.55, -0.25], 'r', { sw: 4 }) + cross(MS(2.3, -0.25)[0], MS(2.3, -0.25)[1] + 10, 'r', 30) +
        t(680, 300, 'the hand cannot move outward,', { s: 17, c: 'r', w: 700 }) + t(680, 325, 'at any joint speed', { s: 17, c: 'r', w: 700 })) +
      frag(4, t(500, 470, 'near a singularity, small hand moves need huge joint speeds: controllers steer clear', { a: 'middle', s: 17, w: 600 })) });

  /* ============ S6 · Outro ============ */
  add({ s: 6, d: 38, ti: 'Recap', b: 'recap',
    tech: 'Four small cards build: (1) teal: a frame and a 4 × 4 bracket, "a frame on every part; 4 × 4 matrices between them"; (2) lilac: an arm with two added arrows, "forward: add the arrows"; (3) lilac: the triangle and its flipped ghost, "inverse: the triangle; two answers, or none"; (4) teal: two column arrows, "the Jacobian: how fast". Step 5: the green takeaway banner.',
    mo: ['In short.', 'Frames and 4 × 4 matrices.', 'Forward kinematics.', 'Inverse kinematics.', 'The Jacobian.', 'The takeaway.'],
    vo: "So. {s1} Every part of a robot carries its own frame, and a four-by-four matrix gets you from one frame to the next. {s2} Multiply them along the arm, or just add the arrows, and you know where the hand is: forward kinematics. {s3} Work backwards from where you want the hand, and you find the joint angles: inverse kinematics, with two answers, or one, or none. {s4} And the Jacobian, one column per joint, says how fast the hand moves when the joints do. {s5} Kinematics says where the hand goes; the Jacobian says how fast.",
    why: 'Four pictures from the video, and one sentence to keep.',
    svg: () => t(60, 65, 'In short', { s: 24, w: 800 }) +
      frag(1, box(30, 100, 225, 300, 'c', { fo: 0.04 }) + frame2(70, 260, 20, 60, { c: 'c' }) + mat(150, 160, [['R', 't'], ['0', '1']], { cw: 36, rh: 34, s: 18 }) +
        t(142, 340, 'a frame on every part,', { a: 'middle', s: 15, w: 700 }) + t(142, 362, '4 × 4 between them', { a: 'middle', s: 15, w: 700 })) +
      frag(2, box(270, 100, 225, 300, 'v', { fo: 0.04 }) + arm2(310, 290, 90, 80, 30, 60, { sw: 8 }) + t(382, 340, 'forward:', { a: 'middle', s: 15, w: 700 }) + t(382, 362, 'add the arrows', { a: 'middle', s: 15, w: 700 })) +
      frag(3, box(510, 100, 225, 300, 'v', { fo: 0.04 }) + arm2(550, 290, 90, 75, 70, -77, { sw: 7, nogrip: 1 }) + arm2(550, 290, 90, 75, 1, 77, { sw: 7, nogrip: 1, ghost: 1 }) +
        t(622, 340, 'inverse: the triangle;', { a: 'middle', s: 15, w: 700 }) + t(622, 362, 'two answers, or none', { a: 'middle', s: 15, w: 700 })) +
      frag(4, box(750, 100, 220, 300, 'c', { fo: 0.04 }) + arm2(790, 290, 80, 80, 0, 90, { sw: 7 }) + arr(870, 210, 830, 170, 'c', { sw: 3 }) + arr(870, 210, 830, 210, 'b', { sw: 3 }) +
        t(860, 340, 'the Jacobian:', { a: 'middle', s: 15, w: 700 }) + t(860, 362, 'how fast', { a: 'middle', s: 15, w: 700 })) +
      frag(5, banner('Every part carries a frame; kinematics says where the hand goes, the Jacobian says how fast.', { label: 'In short', y: 440 })) });

  add({ s: 6, d: 4, ti: 'Title card', b: 'end',
    tech: 'The two-link arm and its frames, faint, centred. Step 1: the title in large type.',
    mo: ['The arm and its frames.', 'Where Is the Hand?'],
    vo: "Now you know {s1} where the hand is.",
    why: 'Closes on the title over the arm it answered.',
    svg: () => g(arm2(380, 330, 200, 160, 45, -55, { sw: 12 }) + frame2(380, 330, 0, 60, { c: 'c' }), { op: 0.3 }) + frag(1, t(500, 440, 'Where Is the Hand?', { a: 'middle', s: 58, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
