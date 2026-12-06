/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions its source text. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, strike, ring, rover, sat, arm, person, doc, cloud, dots, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Why it’s hard', fam: 'wh' },
    { id: 'S2', name: 'How it’s done today', fam: 'dm' },
    { id: 'S3', name: 'One description, two sides', fam: 'br' },
    { id: 'S4', name: 'The Capability Representation', fam: 'au' },
    { id: 'S5', name: 'Capability Analysis Tables', fam: 'vf' },
    { id: 'S6', name: 'Drawing the line', fam: 'tr' },
    { id: 'S7', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  // d defaults to an estimate from the narration: ~14.5 spoken characters a second, plus lead-in and pauses
  const add = f => {
    if (!f.d) {
      const words = f.vo.replace(/\{s\d+\}\s*/g, '').replace(/<gap [\d.]+>\s*/g, '');
      f.d = Math.round(words.length / 14.5 + 2.5 + 4 * (f.vo.match(/<gap /g) || []).length);
    }
    F.push(f);
  };
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13.2 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const pause = (f, cue = 'Your turn.', x = 930, y = 62, cx = 500, cy = 470) => frag(f, ring(x, y, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const circle = (x, y, r, c, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${o.fill === false ? 'none' : col(o.fill || c)}" fill-opacity="${o.fo != null ? o.fo : 1}" stroke="${col(c)}" stroke-width="${o.sw || 0}"${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  // a curve with an arrowhead at its end: d is the path, (hx, hy) a point just before the end (sets the head's direction)
  const curveA = (d, hx, hy, ex, ey, c, o = {}) => path(d, c, { sw: o.sw || 2.2, dash: o.dash }) + arr(hx, hy, ex, ey, c, { sw: 0.1, h: o.h || 10 });
  // a red burst (a defect)
  const burst = (x, y, r, c = 'r') => `<polygon points="${Array.from({ length: 16 }, (_, k) => { const a = k * Math.PI / 8, rr = k % 2 ? r * 0.45 : r; return `${n1(x + rr * Math.cos(a))},${n1(y + rr * Math.sin(a))}`; }).join(' ')}" fill="${col(c)}" fill-opacity=".35" stroke="${col(c)}" stroke-width="2" stroke-linejoin="round"/>`;
  // multi-line text centred on (cx, cy)
  const lab = (cx, cy, s, o = {}) => { const n = String(s).split('\n').length, sz = o.s || 14; return t(cx, n1(cy - (n - 1) * sz * 0.625 + sz * 0.36), s, { a: 'middle', s: sz, w: o.w || 600, c: o.c, m: o.m, it: o.it }); };
  const lbox = (x, y, w, h, c, s, o = {}) => box(x, y, w, h, c, { fo: o.fo != null ? o.fo : 0.14, rx: o.rx != null ? o.rx : 9, sw: o.sw || 2, dash: o.dash }) + lab(x + w / 2, y + h / 2, s, { s: o.s || 14, c: o.lc, w: o.w, m: o.m });

  /* ---------------- the motifs ---------------- */
  // the line between specification (lilac, left) and design (blue, right), labelled like an old map
  const theLine = (x, y1, y2, o = {}) => line(x, y1, x, y2, o.c || 'l', { sw: o.sw || 2.5, dash: 1 }) +
    t(x - 16, o.ly || y1 + 18, 'here be specification', { a: 'end', s: o.s || 15, c: 'v', it: 1, w: 600 }) +
    t(x + 16, o.ly || y1 + 18, 'here be design', { s: o.s || 15, c: 'b', it: 1, w: 600 });
  // a capability: a gold-rimmed coin, lilac half (the task) and blue half (the behavior)
  const coin = (cx, cy, r, label, o = {}) =>
    `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 0 ${cx} ${cy + r} Z" fill="${col('v')}" fill-opacity=".35"/>` +
    `<path d="M${cx} ${cy - r} A${r} ${r} 0 0 1 ${cx} ${cy + r} Z" fill="${col('b')}" fill-opacity=".35"/>` +
    circle(cx, cy, r, 'l', { fill: false, sw: 3 }) + line(cx, cy - r + 3, cx, cy + r - 3, 'l', { sw: 1.5, op: 0.6 }) +
    (o.halves ? t(cx - r * 0.5, cy + 5, 'task', { a: 'middle', s: 13, w: 700 }) + t(cx + r * 0.5, cy + 5, 'behavior', { a: 'middle', s: 12, w: 700 }) : '') +
    (label ? t(cx, cy + r + (o.ld || 22), label, { a: 'middle', s: o.ls || 15, c: o.lc || 'l', w: 700, m: o.m }) : '');
  // the four facets
  const FC = { T: 'v', A: 'b', P: 's', E: 'a' };
  const FN = { T: 'Context', A: 'Action', P: 'Platform', E: 'Environment' };
  const fchip = (cx, cy, L, r = 15) => circle(cx, cy, r, FC[L], { fo: 0.22, sw: 2 }) + t(cx, cy + r * 0.36, L, { a: 'middle', s: r * 1.05, c: FC[L], w: 800 });
  // a facet card: rows [[letter, text]] (text in mono when o.m)
  const facetCard = (x, y, w, rows, o = {}) => {
    const rh = o.rh || 44;
    let s = box(x, y, w, rows.length * rh + 12, 'l', { fo: 0.05, rx: 10, sw: 1.8 });
    rows.forEach(([L, txt], i) => {
      const cy = y + 6 + i * rh + rh / 2;
      s += fchip(x + 26, cy, L, o.r || 14) + t(x + 50, cy + 5, txt, { s: o.s || 14, m: o.m, c: o.tc || 'i', w: o.m ? 500 : 600 });
      if (i) s += line(x + 10, y + 6 + i * rh, x + w - 10, y + 6 + i * rh, 'k', { sw: 1 });
    });
    return s;
  };
  // a small Capability Analysis Table: cols [{w, h}] (header text), rows [[cell, …]] where a cell is a string or {s, c, f (fill colour)}
  const cat = (x, y, cols, rows, o = {}) => {
    const hh = o.hh || 34, rh = o.rh || 34, W = cols.reduce((a, c) => a + c.w, 0), H = hh + rows.length * rh, C = o.c || 'b';
    let s = rect(x, y, W, H, C, 0.05, { sw: 1.8, sc: C, rx: 4 }) + rect(x, y, W, hh, C, 0.22, { rx: 4 });
    let cx = x;
    cols.forEach((c, i) => {
      if (i) s += line(cx, y, cx, y + H, C, { sw: 1, op: 0.6 });
      s += lab(cx + c.w / 2, y + hh / 2, c.h, { s: o.hs || 12.5, w: 700 });
      rows.forEach((r, j) => {
        const cell = r[i]; if (cell == null || cell === '') return;
        const cc = typeof cell === 'string' ? { s: cell } : cell;
        if (cc.f) s += rect(cx + 3, y + hh + j * rh + 3, c.w - 6, rh - 6, cc.f, 0.28, { rx: 3 });
        s += lab(cx + c.w / 2, y + hh + j * rh + rh / 2, cc.s, { s: cc.z || o.s || 12.5, m: cc.m != null ? cc.m : (o.m && i > 0), c: cc.c, w: i === 0 ? 700 : 500 });
      });
      cx += c.w;
    });
    rows.forEach((r, j) => { s += line(x, y + hh + j * rh, x + W, y + hh + j * rh, C, { sw: 1, op: 0.6 }); });
    return s;
  };

  /* ---------------- small icons ---------------- */
  const drop = (x, y, c = 'c') => path(`M${x} ${y - 9} Q${x + 8} ${y + 2} ${x} ${y + 6} Q${x - 8} ${y + 2} ${x} ${y - 9} Z`, c, { fill: c, fo: 0.35, sw: 1.8 });
  const panel = (x, y, w, h) => rect(x, y, w, h, 's', 0.3, { sw: 2, sc: 's', rx: 2 }) + line(x + 3, y + h * 0.33, x + w - 3, y + h * 0.33, 's', { sw: 1, op: 0.5 }) + line(x + 3, y + h * 0.66, x + w - 3, y + h * 0.66, 's', { sw: 1, op: 0.5 });
  const cup = (x, y, k = 1, handle = false, c = 'p') => g(path('M-14 -16 L14 -16 L10 16 L-10 16 Z', c, { fill: c, fo: 0.25, sw: 2.2 }) + (handle ? path('M13 -8 Q26 -6 24 4 Q22 10 11 9', c, { sw: 2.2 }) : ''), { x, y, k });
  const sun = (x, y, r = 22) => circle(x, y, r, 'a', { fo: 0.35, sw: 2 }) + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return line(n1(x + (r + 6) * Math.cos(a)), n1(y + (r + 6) * Math.sin(a)), n1(x + (r + 15) * Math.cos(a)), n1(y + (r + 15) * Math.sin(a)), 'a', { sw: 2.5 }); }).join('');
  const tag = (x, y, s, c = 'c') => pill(x, y, s, c, { s: 13, h: 26 });
  // a scene for "avoid obstacles": ground, rover, a drywall panel, raindrops
  const scene = (ox) => line(ox, 372, ox + 400, 372, 'd', { sw: 2 }) + rover(ox + 70, 340, { k: 0.9 }) + panel(ox + 205, 262, 20, 110) +
    [[300, 210], [330, 250], [350, 200], [372, 238], [318, 292], [360, 300]].map(([dx, dy]) => drop(ox + dx, dy)).join('');

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Avoid obstacles', b: 'S0.1',
    tech: 'A lilac order card "avoid obstacles" at the top. Step 1: two identical scenes side by side (rover, a slate drywall panel, teal raindrops), each with a "?". Step 2: left scene labelled "don’t damage the robot": red rings round the drops, a blue path straight through the panel. Step 3: right scene "don’t damage the surroundings": a red ring round the panel, a path arcing over it and on through the rain. Step 4: caption.',
    mo: ['A rover, and an order: avoid obstacles.', 'What counts as an obstacle?', 'Goal: don’t damage the robot.', 'Goal: don’t damage the surroundings.', 'Two words, two opposite robots.'],
    vo: "Here's a simple order for a robot: avoid obstacles. {s1} Simple, until you ask what counts as an obstacle. {s2} If the real goal is to keep the robot from damaging itself, an obstacle is anything that could hurt it. So it dodges raindrops, and drives straight through a drywall panel. {s3} If the goal is to keep it from damaging its surroundings, it's the other way round: it steers around the drywall, and ignores the rain. {s4} The same two words describe two opposite robots. And which one you wanted has to be written down somewhere.",
    why: 'A two-word requirement that hides a design choice: the problem in one picture.',
    svg: () => hd('Avoid obstacles') +
      box(380, 76, 240, 44, 'v', { fo: 0.12, l: '“avoid obstacles”', ls: 18 }) +
      frag(1, scene(60) + scene(540) + t(275, 240, '?', { a: 'middle', s: 26, c: 'a', w: 800 }) + t(755, 240, '?', { a: 'middle', s: 26, c: 'a', w: 800 })) +
      frag(2, rect(56, 150, 408, 240, '#16181d', 1) + scene(60) + t(260, 175, 'goal: don’t damage the robot', { a: 'middle', s: 16, w: 700 }) +
        [[300, 210], [330, 250], [350, 200], [372, 238], [318, 292], [360, 300]].map(([dx, dy]) => circle(60 + dx, dy, 13, 'r', { fill: false, sw: 2 })).join('') +
        arr(175, 330, 300, 330, 'b', { sw: 3 }) + t(214, 318, 'drives through', { a: 'middle', s: 13, c: 'b', w: 600 })) +
      frag(3, rect(536, 150, 408, 240, '#16181d', 1) + scene(540) + t(740, 175, 'goal: don’t damage the surroundings', { a: 'middle', s: 16, w: 700 }) +
        circle(755, 317, 64, 'r', { fill: false, sw: 2, dash: 1 }) +
        curveA('M655 315 C690 210 800 210 840 300', 832, 286, 842, 304, 'b', { sw: 3 })) +
      frag(4, t(500, 450, 'Two words. Two opposite robots.', { a: 'middle', s: 22, w: 700 }) + cap(500, 480, 'which one you wanted has to be written down', { a: 'middle' })) });

  add({ s: 0, ti: 'No spec, no verification', b: 'S0.2',
    tech: 'Three boxes: specify (lilac), design (blue), verify (teal), joined by arrows. Step 1: a curved teal arrow from verify back to specify, "against". Step 2: a lilac spec sheet with a green ✓ "specific enough to check". Step 3: beside it a blue blueprint struck through: "not a design". Step 4: the dashed line motif drawn down the centre with "here be specification" / "here be design" and a gold "?" on it.',
    mo: ['Specify, design, verify.', 'Verify against the specification.', 'Specific enough to check…', '…but not a design.', 'Where does the specification end, and the design begin?'],
    vo: "On paper, engineering goes in three steps. {s1} Specify what's required, design something that meets it, then verify the design against the specification. Without a specification, there's nothing to verify against. {s2} So the specification has to be specific enough to check. {s3} But not so detailed that it dictates one particular design. {s4} For autonomous systems, striking that balance turns out to be the hardest part. So this video is about one question: where does the specification end, and the design begin?",
    why: 'Sets up the question the whole video answers, and introduces the line motif.',
    svg: () => hd('No spec, no verification') +
      lbox(90, 90, 200, 54, 'v', 'specify', { s: 19 }) + arr(298, 117, 392, 117, 'd') + lbox(400, 90, 200, 54, 'b', 'design', { s: 19 }) + arr(608, 117, 702, 117, 'd') + lbox(710, 90, 200, 54, 'c', 'verify', { s: 19 }) +
      frag(1, curveA('M810 146 C800 210 200 210 190 150', 192, 162, 190, 148, 'c', { sw: 2.5 }) + t(500, 214, 'against the specification', { a: 'middle', s: 15, c: 'c', w: 600 })) +
      frag(2, doc(120, 250, 150, 120, 'spec') + check(300, 320, 'g', 30) + cap(330, 318, 'specific enough to check', { c: 'i' })) +
      frag(3, box(600, 250, 150, 120, 'b', { fo: 0.1, rx: 6 }) + path('M620 340 L660 290 L700 320 L730 270', 'b', { sw: 2 }) + rect(640, 300, 40, 30, 'b', 0.15) +
        line(590, 380, 760, 240, 'r', { sw: 3.5 }) + cap(780, 318, 'but not a design', { c: 'i' })) +
      frag(4, rect(0, 232, 1000, 330, '#16181d', 1) + theLine(500, 240, 420, { ly: 330, s: 17 }) + t(500, 466, '?', { a: 'middle', s: 40, c: 'l', w: 800 }) +
        t(500, 512, 'Where does the specification end, and the design begin?', { a: 'middle', s: 18, w: 700 })) });

  /* ============ S1 · Why it’s hard ============ */
  add({ s: 1, ti: 'Same input, same output', b: 'S1.1',
    tech: 'Left: a key "k" → a document "k" → a screen "k", each with a green ✓. Step 2: right: two identical doorways, a rover at each; one turns left, one turns right. Step 3: an amber stamp "unpredictable by design".',
    mo: ['Ordinary software.', 'Type “k”: store “k”, show “k”.', 'Two situations that look the same; two different actions.', 'Unpredictable by design.'],
    vo: "Compare ordinary software. {s1} In a word processor, if you type a k, the document must store a k, and the screen must show a k. Never an m. Same input, same output, every time. That predictability is exactly what makes it checkable. {s2} An autonomous system is different. It may need to take different actions in situations that look the same on the surface, and sometimes even in situations that really are the same. {s3} It's unpredictable by design. That's the whole point of it, and it's the problem.",
    why: 'Contrasts the predictable input-output mapping verification relies on with autonomy.',
    svg: () => hd('Same input, same output') +
      frag(1, box(60, 150, 70, 70, 'p', { fo: 0.1, rx: 10, l: 'k', ls: 34 }) + cap(95, 245, 'typed', { a: 'middle' }) + arr(140, 185, 190, 185, 'd') +
        box(200, 140, 100, 80, 'v', { fo: 0.1, rx: 6 }) + t(250, 195, 'k', { a: 'middle', s: 34, w: 700 }) + cap(250, 245, 'stored', { a: 'middle' }) + arr(310, 185, 360, 185, 'd') +
        box(370, 140, 110, 80, 'p', { fo: 0.08, rx: 6 }) + t(425, 195, 'k', { a: 'middle', s: 34, w: 700 }) + cap(425, 245, 'shown', { a: 'middle' }) +
        check(95, 300, 'g', 26) + check(250, 300, 'g', 26) + check(425, 300, 'g', 26) + t(270, 350, 'same input, same output', { a: 'middle', s: 18, w: 700 })) +
      frag(2, line(560, 120, 560, 400, 'k', { sw: 1.5 }) +
        [610, 790].map(x => rect(x + 40, 140, 16, 80, 's', 0.4) + rect(x + 104, 140, 16, 80, 's', 0.4) + rect(x + 40, 132, 80, 10, 's', 0.4) + rover(x + 80, 300, { k: 0.8 })).join('') +
        curveA('M690 270 C690 240 670 240 640 240', 652, 240, 636, 240, 'b', { sw: 3 }) + curveA('M870 270 C870 240 890 240 920 240', 908, 240, 924, 240, 'b', { sw: 3 }) +
        cap(780, 360, 'look the same; act differently', { a: 'middle' })) +
      frag(3, stamp(780, 430, 'unpredictable by design', 'a', { s: 19 })) });

  add({ s: 1, ti: 'The lookup table you can’t write', b: 'S1.2',
    tech: 'A two-column lilac table "situation → action", rows filling with "?" in the action column; step 1 adds many rows that run off the bottom. Step 2: a red ✗ and "if you could fill it, you wouldn’t need autonomy". Step 3: right: a rover with teal arrows in ("inputs: what it senses") and blue arrows out ("outputs: how it can move"). Step 4: between them an amber box "which output, for which input?" "handed to the system".',
    mo: ['Write the right action for every situation.', 'The situations pile up.', 'You couldn’t finish it, and you wouldn’t need autonomy.', 'What you can state: inputs and outputs.', 'What you can’t: which output for which input.'],
    vo: "Suppose you tried to write down, in advance, the right action for every situation. A lookup table. {s1} Temperature, visibility, an earthquake, a torrential downpour, a bystander. Battery level, tire tread, a worn or blocked sensor. And every combination of them. {s2} You'd never finish. And if you could, you wouldn't need autonomy at all: the table would do. {s3} What you can state in advance is the inputs and outputs: what the system can sense, and how it can move. {s4} What you can't state is which output goes with which input. That choice is handed to the system, so it's unknown to whoever writes the specification.",
    why: 'The core reason autonomy resists specification: the input-to-action map is the thing delegated.',
    svg: () => {
      const S = ['temperature', 'visibility', 'earthquake', 'downpour', 'bystander', 'battery level', 'tire tread', 'worn sensor', 'blocked sensor'];
      const row = (i) => t(80, 152 + i * 34, S[i], { s: 15 }) + t(370, 152 + i * 34, '?', { a: 'middle', s: 16, c: 'a', w: 700 }) + line(60, 162 + i * 34, 460, 162 + i * 34, 'v', { sw: 1, op: 0.4 });
      return hd('The lookup table you can’t write') +
        rect(60, 90, 400, 36, 'v', 0.25, { rx: 4 }) + t(80, 114, 'situation', { s: 15, w: 700 }) + t(370, 114, 'action', { a: 'middle', s: 15, w: 700 }) + line(280, 90, 280, 480, 'v', { sw: 1, op: 0.5 }) +
        row(0) + row(1) +
        frag(1, [2, 3, 4, 5, 6, 7, 8].map(row).join('') + t(260, 470, '… and every combination', { a: 'middle', s: 15, c: 'd', it: 1 })) +
        frag(2, cross(260, 320, 'r', 120) + t(260, 520, 'if you could fill it, you wouldn’t need autonomy', { a: 'middle', s: 15, c: 'r', w: 600 })) +
        frag(3, rover(780, 300, { k: 1.3 }) + arr(580, 240, 700, 280, 'c', { sw: 3 }) + arr(580, 300, 700, 300, 'c', { sw: 3 }) + t(560, 220, 'inputs: what it senses', { s: 15, c: 'c', w: 600 }) +
          arr(860, 300, 960, 270, 'b', { sw: 3 }) + arr(860, 320, 960, 350, 'b', { sw: 3 }) + t(960, 390, 'outputs: how it moves', { a: 'end', s: 15, c: 'b', w: 600 })) +
        frag(4, box(620, 120, 330, 66, 'a', { fo: 0.12 }) + lab(785, 153, 'which output, for which input?\nhanded to the system', { s: 16 }));
    } });

  add({ s: 1, ti: 'Said in the negative', b: 'S1.3',
    tech: 'A lilac card with a mono shall statement. Step 1: a rover in the centre with four blue options (stop, left, right, back), each with an amber "?". Step 2: small labels: goals · its own state · the world · right now. Step 3: an amber dashed region round the options, labelled "defined, not decided".',
    mo: ['“The system shall not hit things.”', 'Then what should it do?', 'It depends on the moment.', 'Defined, not decided.'],
    vo: "So requirements for autonomy tend to be written in the negative. The system shall not hit things. {s1} Fine. But what should it do instead? Stop? Turn left? Turn right? Back up? {s2} It depends on its goals, on the state of the robot, and on the state of the world at that exact moment. Until you know the situation, you can't pick. {s3} So a good specification has to carry uncertainty and abstraction on purpose. It defines the room the robot has to decide in, without deciding for it.",
    why: 'Turns the problem into the requirement the approach must meet: specify the room to decide.',
    svg: () => hd('Said in the negative') +
      box(250, 80, 500, 50, 'v', { fo: 0.1 }) + t(500, 111, 'The system shall not hit things.', { a: 'middle', s: 18, m: 1 }) +
      frag(1, rover(500, 300, { k: 1.2 }) +
        rect(486, 200, 28, 28, 'b', 0.3, { sw: 2, sc: 'b', rx: 4 }) + cap(500, 190, 'stop', { a: 'middle', c: 'b' }) +
        arr(440, 300, 360, 300, 'b', { sw: 3 }) + cap(340, 280, 'left', { a: 'end', c: 'b' }) + arr(560, 300, 640, 300, 'b', { sw: 3 }) + cap(660, 280, 'right', { c: 'b' }) +
        arr(500, 350, 500, 410, 'b', { sw: 3 }) + cap(500, 432, 'back up', { a: 'middle', c: 'b' }) +
        [[530, 214], [345, 318], [655, 318], [530, 400]].map(([x, y]) => t(x, y, '?', { s: 20, c: 'a', w: 800 })).join('')) +
      frag(2, cap(90, 230, 'its goals', { c: 'i' }) + cap(90, 260, 'its own state', { c: 'i' }) + cap(90, 290, 'the world', { c: 'i' }) + cap(90, 320, 'right now', { c: 'a', w: 700 })) +
      frag(3, path('M300 200 Q300 160 500 160 Q700 160 700 200 L700 420 Q700 460 500 460 Q300 460 300 420 Z', 'a', { dash: 1, sw: 2 }) + t(720, 450, 'defined, not decided', { s: 18, c: 'a', w: 700 })) });

  add({ s: 1, ti: 'Half an inch', b: 'S1.4',
    tech: 'Top left: a bracket with a "+0.5 in" dimension; two outcomes: "structure: predictable" ✓ and "autonomy: ?". Step 2: top right: a lilac spec sheet invaded by a blue scripted action list, "weeks · months · years". Step 3: pause beat. Four statement cards 2 × 2: (a) The arm shall not damage the spacecraft. (b) When blocked, always turn left. (c) The motor shall reach the commanded angle within half a degree. (d) Run avoidance as the lowest layer of a subsumption architecture. Step 4: each card tagged "spec" (lilac) or "design" (blue). ' + PAUSE,
    mo: ['Change one measurement by half an inch.', 'Structure: predictable. Autonomy: not.', 'So specifications drift into design.', 'Spec, or design? Your turn.', 'Spec: (a) and (c). Design: (b) and (d).'],
    vo: "Here's why it's hard in practice. Change one measurement on a robot by half an inch. {s1} The effect on its structure is predictable; you can work it out. The effect on its autonomous behavior isn't, even for experts. {s2} And the systems engineers who write specifications are rarely trained in autonomy. So, wanting something testable, they slide into design, spending weeks, months, even years scripting the exact sequence of actions the robot should take. {s3} Try telling them apart. Four statements. Which say what the system must achieve, and which say how? <gap 4> {s4} The first and third are specification: a goal, and a measurable accuracy. The second and fourth are design: they choose how the robot behaves, and how it's built.",
    why: 'Pause beat 1: the viewer practises the distinction the whole approach depends on.',
    svg: () => {
      const C = [['(a)', 'The arm shall not damage the spacecraft.'], ['(b)', 'When blocked, always turn left.'], ['(c)', 'The motor shall reach the commanded angle within half a degree.'], ['(d)', 'Run avoidance as the lowest layer of a subsumption architecture.']];
      const XY = [[40, 280], [510, 280], [40, 352], [510, 352]];
      return hd('Half an inch') +
        rect(70, 110, 120, 24, 's', 0.3, { sw: 2, sc: 's', rx: 3 }) + rect(70, 134, 24, 70, 's', 0.3, { sw: 2, sc: 's', rx: 3 }) + arr(190, 100, 214, 100, 'a', { sw: 2, h: 8 }) + t(224, 105, '+0.5 in', { s: 15, c: 'a', w: 700 }) +
        frag(1, check(240, 158, 'g', 22) + t(258, 158, 'structure: predictable', { s: 15 }) + t(240, 196, '?', { a: 'middle', s: 22, c: 'a', w: 800 }) + t(258, 194, 'autonomy: not', { s: 15 })) +
        frag(2, doc(560, 86, 220, 160, 'spec', ['turn 30° left', 'forward 2 m', 'stop 1 s', 'turn 15° right …'], { bs: 13, lh: 22 }) +
          rect(570, 124, 200, 112, 'b', 0.12, { rx: 4 }) + t(800, 150, 'weeks', { s: 15, c: 'd' }) + t(800, 176, 'months', { s: 15, c: 'd' }) + t(800, 202, 'years', { s: 15, c: 'd' }) + cap(670, 266, 'the design, written into the spec', { a: 'middle', c: 'b' })) +
        frag(3, C.map(([k, s], i) => box(XY[i][0], XY[i][1], 450, 58, 'p', { fo: 0.06 }) + t(XY[i][0] + 14, XY[i][1] + 34, k, { s: 15, c: 'a', w: 700 }) + t(XY[i][0] + 46, XY[i][1] + 34, s, { s: i === 2 || i === 3 ? 13.5 : 15 })).join('')) +
        pause(3, 'Spec, or design?', 930, 62, 500, 455) +
        frag(4, ['v', 'b', 'v', 'b'].map((c, i) => box(XY[i][0], XY[i][1], 450, 58, c, { fo: 0.18, sw: 2.5 }) + t(XY[i][0] + 14, XY[i][1] + 34, C[i][0], { s: 15, c, w: 800 })).join('') +
          t(500, 505, '{v|spec}: (a), (c)  ·  {b|design}: (b), (d)', { a: 'middle', s: 20, w: 700 }));
    } });

  /* ============ S2 · How it’s done today ============ */
  add({ s: 2, ti: 'Formal specification', b: 'S2.1',
    tech: 'Lilac pills: set-based models · Event-B · FORMS · temporal logic. Step 1: a lilac model card lists "must be able to: stop · turn left · turn right · back up · move forward (if clear)". Step 2: a further line "must choose which, based on the obstacle" in blue. Step 3: the dashed line motif drawn wavy and blurred across the card; caption "spec = goal + design".',
    mo: ['Formal specification.', 'Must be able to: stop, turn left, turn right, back up, move forward.', '…and choose which, based on the obstacle.', 'The line blurs: the model is a design.'],
    vo: "How do people specify autonomy today? One family is formal: set-based models and temporal logics that describe the system mathematically. {s1} A formal model of avoidance might say: the system must be able to stop, turn left, turn right, back up, and move forward when nothing's in the way. {s2} And then: it must choose which motion to make based on the obstacle, with more rules for when to choose which. {s3} But look at what's happened. That isn't just the goal any more; it's a design. Only designs that fit the model are acceptable. Instead of marking where the specification ends, it blurs the line.",
    why: 'Shows how a formal spec of autonomy quietly becomes a design.',
    svg: () => hd('Formal specification') +
      pill(40, 80, 'set-based models', 'v') + pill(210, 80, 'Event-B', 'v') + pill(305, 80, 'FORMS', 'v') + pill(390, 80, 'temporal logic', 'v') +
      frag(1, doc(60, 140, 500, 230, 'model: avoid', ['must be able to stop', 'must be able to turn left', 'must be able to turn right', 'must be able to back up', 'must be able to move forward (if clear)'], { bs: 15, lh: 26 })) +
      frag(2, t(74, 336, 'must choose which motion, based on the obstacle', { s: 15, c: 'b', w: 700 }) + t(74, 358, '+ rules for when to choose which', { s: 14, c: 'b' })) +
      frag(3, path('M598 120 Q618 170 588 220 Q558 270 598 320 Q628 370 598 420', 'l', { dash: 1, sw: 3 }) + path('M613 120 Q633 170 603 220 Q573 270 613 320 Q643 370 613 420', 'l', { dash: 1, sw: 1.5 }) +
        t(660, 200, 'here be specification?', { s: 16, c: 'v', it: 1, w: 600 }) + t(660, 230, 'here be design?', { s: 16, c: 'b', it: 1, w: 600 }) +
        t(660, 300, 'spec = goal + design', { s: 20, w: 700 }) + cap(660, 330, 'only designs that fit the model pass') ) });

  add({ s: 2, ti: 'Proofs, and their blind spot', b: 'S2.2',
    tech: 'Left: a lilac "solver" card with ✓ coverage · ✓ consistency · ✓ no loops · missing requirements found. Step 2: centre: two stacked blue layers, "path planner" over "obstacle avoidance", a dashed arrow "assumes it’s safe". Step 3: right: an amber cloud (the world) with a red burst outside a small lilac "model of the system" box; caption "can’t be caught by the model".',
    mo: ['Solvers find contradictions.', 'Coverage, consistency, no loops.', 'But safety is often assumed from a layer below.', 'And some flaws live in the environment.'],
    vo: "Formal models do pay off. {s1} Solvers can comb a model for contradictions, turn up missing requirements, and, if the design matches the model, prove coverage and consistency, with no endless loops. {s2} But an autonomous behavior often assumes its safety comes from a layer below it: a path planner that counts on a separate obstacle-avoidance behavior underneath. {s3} And some flaws live in the environment itself, not in the system's assumptions about it. A model of the system can't catch those. At best it can flag when the world isn't behaving as assumed, and only if the sensors can tell. You can't even be sure the right tests were run.",
    why: 'Credits formal methods, then names the two gaps that motivate a different specification.',
    svg: () => hd('Proofs, and their blind spot') +
      frag(1, box(40, 100, 280, 210, 'v', { fo: 0.08 }) + t(60, 130, 'solver', { s: 16, c: 'v', w: 700 }) +
        ['coverage', 'consistency', 'no endless loops', 'missing requirements found'].map((s, i) => check(70, 172 + i * 36, 'g', 20) + t(90, 172 + i * 36, s, { s: 15 })).join('')) +
      frag(2, lbox(380, 120, 220, 56, 'b', 'path planner', { s: 16 }) + lbox(380, 250, 220, 56, 'b', 'obstacle avoidance', { s: 16 }) +
        arr(490, 180, 490, 244, 'a', { sw: 2.5, dash: 1 }) + t(500, 218, 'assumes it’s safe', { s: 14, c: 'a', w: 600 })) +
      frag(3, cloud(810, 250, 140, 110, { fo: 0.08 }) + lbox(730, 210, 130, 60, 'v', 'model of\nthe system', { s: 13 }) + burst(900, 320, 22) +
        t(810, 400, 'flaws in the world itself:', { a: 'middle', s: 15, c: 'r', w: 600 }) + t(810, 422, 'the model can’t catch them', { a: 'middle', s: 15, c: 'r', w: 600 }) +
        t(500, 480, 'and no way to know the right tests were run', { a: 'middle', s: 17, w: 600 })) });

  add({ s: 2, ti: 'Goals and policies', b: 'S2.3',
    tech: 'Three columns. Step 1: four stacked lilac levels: goals · how to compose them · adaptation mechanisms · what mechanisms exist. Step 2: policy cards, each with a small probability bar. Step 3: a spacecraft and a rover: "high-level planning | low-level control", "field testing". Step 4: a blue stamp across all three: "designing the autonomy, again".',
    mo: ['The other family starts from goals.', 'Goal-based: four levels.', 'Policy-based: rules with probabilities.', 'Space missions: planning and control specified apart.', 'Each one designs the behavior inside the requirements.'],
    vo: "The other family starts from goals. {s1} Goal-based requirements engineering stacks four levels: the goals, how to compose them, the adaptation mechanisms, and which mechanisms exist. {s2} Policy-based approaches attach rules to situations, with probabilities saying which rule fits where. {s3} And space missions, from the first autonomous spacecraft experiments to the Mars rovers, specify high-level planning and low-level control separately, and test the environment assumptions in the field. {s4} Each of these helps. But each one, sooner or later, spells out how the behaviors fit together inside the requirements. Which means it's designing the autonomy again.",
    why: 'Shows the goal-based family falls into the same trap.',
    svg: () => hd('Goals and policies') +
      frag(1, ['goals', 'how to compose them', 'adaptation mechanisms', 'which mechanisms exist'].map((s, i) => lbox(50, 100 + i * 62, 260, 50, 'v', `${i + 1} · ${s}`, { s: 14, fo: 0.08 + i * 0.04 })).join('') + cap(180, 370, 'goal-based', { a: 'middle', c: 'i' })) +
      frag(2, [0, 1, 2].map(i => box(370, 100 + i * 82, 240, 66, 'v', { fo: 0.08 }) + t(386, 128 + i * 82, `policy ${i + 1}: in situation ${'XYZ'[i]}…`, { s: 14 }) +
        rect(386, 140 + i * 82, 200, 10, 'k', 1, { rx: 5 }) + rect(386, 140 + i * 82, [150, 70, 110][i], 10, 'a', 0.8, { rx: 5 })).join('') + cap(490, 370, 'policy-based, with probabilities', { a: 'middle', c: 'i' })) +
      frag(3, sat(800, 140, { k: 0.9 }) + rover(800, 250, { k: 0.9 }) + box(680, 300, 240, 40, 'v', { fo: 0.08 }) + line(800, 300, 800, 340, 'v', { sw: 1.5 }) +
        t(740, 326, 'planning', { a: 'middle', s: 14 }) + t(860, 326, 'control', { a: 'middle', s: 14 }) + cap(800, 370, 'space missions · field testing', { a: 'middle', c: 'i' })) +
      frag(4, stamp(500, 450, 'designing the autonomy, again', 'b', { s: 20 })) });

  /* ============ S3 · One description, two sides ============ */
  add({ s: 3, ti: 'Capability', b: 'S3.1',
    tech: 'Centre top: “the power or ability to do something”, with "power" in blue and "something" in lilac. Step 1: left: a blue robot arm, "the power: a provided capability = a behavior". Step 2: right: a lilac task sheet, "the something: a desired capability = a task". Step 3: centre: the gold coin (lilac half "task", blue half "behavior"), arrows in from both sides; caption "every capability is both".',
    mo: ['“The power or ability to do something.”', 'The power: a provided capability, a behavior.', 'The something: a desired capability, a task.', 'One capability, two faces.'],
    vo: "One approach starts from a single word: capability. The dictionary calls it the power or ability to do something. {s1} Split that sentence. The power is what a robot provides: a behavior, sitting ready to run. Call it a provided capability. {s2} The something is what the user needs done: a task, a change that has to happen in the world. A desired capability. {s3} Here's the key idea. To specify a task and to specify the behavior that does it, you need exactly the same information: the same level of detail, the same uncertainty, the same constraints, the same measures. So treat them as two faces of one thing. Every capability is both a task and a behavior. That's the task-behavior duality.",
    why: 'Introduces the duality and its coin motif.',
    svg: () => hd('Capability') +
      t(500, 110, '“the {b|power} or ability to do {v|something}”', { a: 'middle', s: 24, w: 700 }) +
      frag(1, arm(170, 260, { k: 1.4 }) + t(170, 370, 'the power', { a: 'middle', s: 17, c: 'b', w: 700 }) + t(170, 396, 'provided capability', { a: 'middle', s: 15 }) + t(170, 418, '= a behavior', { a: 'middle', s: 15, c: 'b', w: 700 })) +
      frag(2, doc(760, 180, 140, 150, 'task') + t(830, 370, 'the something', { a: 'middle', s: 17, c: 'v', w: 700 }) + t(830, 396, 'desired capability', { a: 'middle', s: 15 }) + t(830, 418, '= a task', { a: 'middle', s: 15, c: 'v', w: 700 })) +
      frag(3, coin(500, 270, 70, 'one capability', { halves: 1, ld: 30 }) + arr(260, 270, 420, 270, 'b', { sw: 2.5 }) + arr(740, 270, 580, 270, 'v', { sw: 2.5 }) +
        t(500, 400, 'same information, both sides', { a: 'middle', s: 16, c: 'l', w: 700 }) + t(500, 470, 'the task–behavior duality', { a: 'middle', s: 22, w: 700 })) });

  add({ s: 3, ti: 'grasp cup', b: 'S3.2',
    tech: 'Left lilac panel "as a task": a gripper apart from a cup → the gripper closed round it; "no sliding, no turning, on any axis". Step 2: right blue panel "as a behavior": approach → open → close → hold pills. Step 3: bottom: coin "grasp cup" → coin "grasp cup-with-handle" (cup with a handle), red "a different capability".',
    mo: ['The capability grasp cup.', 'As a task: from not touching, to holding it fast.', 'As a behavior: the actions that get there.', 'Only cups with handles: a different capability.'],
    vo: "Take a capability called grasp cup. {s1} As a task: the robot starts with its gripper not touching a cup, and ends with the gripper holding it so that it can't slide along, or turn around, any axis. {s2} As a behavior: a sequence of actions, or rules that generate them, that takes the gripper from the first state to the second. Same information, two readings. {s3} Now change the behavior so it only works on cups with handles. That's no longer grasp cup. It's a new capability, grasp cup-with-handle, with its own task. Change either side, and you have a different capability.",
    why: 'Makes the duality concrete, and shows why any change makes a new capability.',
    svg: () => hd('grasp cup', 'one capability, two readings') +
      frag(1, box(40, 90, 440, 200, 'v', { fo: 0.06 }) + t(60, 118, 'as a task', { s: 16, c: 'v', w: 700 }) +
        arm(120, 210, { k: 0.9, open: 1 }) + cup(200, 222) + cap(160, 272, 'start: not touching', { a: 'middle' }) + arr(240, 200, 290, 200, 'd') +
        arm(330, 210, { k: 0.9 }) + cup(378, 218) + cap(370, 272, 'end: held fast', { a: 'middle' }) + t(400, 140, 'no sliding,', { s: 13, c: 'd' }) + t(400, 158, 'no turning,', { s: 13, c: 'd' }) + t(400, 176, 'any axis', { s: 13, c: 'd' })) +
      frag(2, box(520, 90, 440, 200, 'b', { fo: 0.06 }) + t(540, 118, 'as a behavior', { s: 16, c: 'b', w: 700 }) +
        ['approach', 'open', 'close', 'hold'].map((s, i) => pill(540 + i * 104, 170, s, 'b', { s: 14, w: 88 }) + (i < 3 ? arr(630 + i * 104, 186, 642 + i * 104, 186, 'd', { h: 7, sw: 2 }) : '')).join('') +
        cap(740, 250, 'actions (or rules) from the first state to the second', { a: 'middle' })) +
      frag(3, coin(260, 400, 42, 'grasp cup', { ld: 20 }) + cup(260, 400, 0.9) + arr(320, 400, 640, 400, 'd', { sw: 2.5 }) + t(480, 388, 'only cups with handles', { a: 'middle', s: 14, c: 'd' }) +
        coin(700, 400, 42, 'grasp cup-with-handle', { ld: 20 }) + cup(694, 400, 0.9, true) + t(870, 396, 'a different', { s: 15, c: 'r', w: 700 }) + t(870, 416, 'capability', { s: 15, c: 'r', w: 700 })) });

  add({ s: 3, ti: 'Correct, and adequate', b: 'S3.3',
    tech: 'A faint "capability space" field: a lilac dot "desired: grasp cup" and a blue dot "provided: grasp cup-with-handle", a dashed gold arrow "distance". Step 2: right: "correct?" with a teal ✓ "taken on here". Step 3: "adequate?" with an amber "still open".',
    mo: ['The distance between what it does and what it should do.', 'Correct: does it take the right actions?', 'Adequate: is it close enough?', ''],
    vo: "Once tasks and behaviors share one language, you can compare them. {s1} Designing a behavior means shrinking the distance between what the robot does and what it's supposed to do: say, between grasp cup-with-handle and grasp cup. {s2} Verifying it means asking two questions. Is it correct? Will it make the system take the right actions? {s3} And is it adequate? Is it close enough to the desired capability to meet its performance needs? The approach here takes on the first question, correctness. Measuring that distance, adequacy, is still an open problem.",
    why: 'Separates correctness from adequacy, and is honest about what is still open.',
    svg: () => hd('Correct, and adequate') +
      box(40, 90, 480, 340, 'k', { fo: 0.04, rx: 14 }) + cap(60, 118, 'capability space') +
      circle(150, 330, 10, 'v') + t(150, 362, 'desired: grasp cup', { a: 'middle', s: 14, c: 'v', w: 700 }) +
      circle(400, 190, 10, 'b') + t(400, 170, 'provided: grasp cup-with-handle', { a: 'middle', s: 14, c: 'b', w: 700 }) +
      frag(1, arr(390, 200, 162, 322, 'l', { sw: 2.5, dash: 1 }) + t(300, 280, 'distance', { s: 16, c: 'l', w: 700 }) + cap(280, 460, 'design: shrink the distance', { a: 'middle', c: 'i' })) +
      frag(2, t(580, 170, 'correct?', { s: 24, w: 700 }) + t(580, 200, 'will it take the right actions?', { s: 15, c: 'd' }) + check(900, 172, 'c', 30) + cap(880, 200, 'taken on here', { a: 'middle', c: 'c' })) +
      frag(3, t(580, 300, 'adequate?', { s: 24, w: 700 }) + t(580, 330, 'close enough to meet the need?', { s: 15, c: 'd' }) + t(900, 304, '…', { a: 'middle', s: 30, c: 'a', w: 800 }) + cap(880, 330, 'still open', { a: 'middle', c: 'a' })) });

  add({ s: 3, ti: 'What a task needs, what a behavior needs', b: 'S3.4',
    tech: 'Two cards. Step 1: left lilac "a robot task (IEEE P1872.1)": command · how to act · result, and how it’s judged · constraints · resources. Step 2: right blue "an autonomous behavior (IEEE P1872.2)": start state · how it decides (actions, decision-making, sensing, world model) · end state. Step 3: gold links between matching lines; gold label "the same information".',
    mo: ['What a task needs.', 'What a behavior needs.', 'Side by side, they ask for the same things.', ''],
    vo: "Two IEEE standards efforts have worked out what each side needs. {s1} To define a robot's task: the command that starts it, how the job should be done, the result wanted and how it'll be judged, the constraints, and the resources: the environment, the platform, the objects, anything that gets used up. {s2} To define an autonomous behavior: the starting state of the system and the world, how the behavior works, what it can do, how it decides, what it senses, and the end state it's after. {s3} Put them side by side and they're asking for the same things. That shared core is what a capability has to capture.",
    why: 'Grounds the duality in two independent definitions that line up.',
    svg: () => hd('What each side needs') +
      frag(1, box(40, 90, 380, 300, 'v', { fo: 0.07 }) + t(60, 120, 'a robot task', { s: 18, c: 'v', w: 700 }) + cap(60, 142, 'IEEE P1872.1', { s: 13 }) +
        ['command: how it starts', 'action: how to do the job', 'result: and how it’s judged', 'constraints', 'resources: world, platform, objects'].map((s, i) => t(60, 186 + i * 42, s, { s: 15 })).join('')) +
      frag(2, box(580, 90, 380, 300, 'b', { fo: 0.07 }) + t(600, 120, 'an autonomous behavior', { s: 18, c: 'b', w: 700 }) + cap(600, 142, 'IEEE P1872.2', { s: 13 }) +
        ['start state: system and world', 'how it works: actions, decisions', 'what it senses, what it models', 'end state: system and world'].map((s, i) => t(600, 186 + i * 42, s, { s: 15 })).join('')) +
      frag(3, [[186, 186], [228, 228], [270, 312], [354, 270]].map(([a, b]) => line(410, a - 5, 590, b - 5, 'l', { sw: 2, op: 0.7 })).join('') +
        coin(500, 450, 30, null) + t(550, 456, 'the same information', { s: 18, c: 'l', w: 700 })) });

  /* ============ S4 · The Capability Representation ============ */
  add({ s: 4, ti: 'Four facets', b: 'S4.1',
    tech: 'Title "Capability Representation". The four-facet card builds a row per step: T Context (lilac), A Action (blue), P Platform (slate), E Environment (amber), each with a one-line gloss and a small icon on the right (target; branching arrows; camera and gripper; ground and water).',
    mo: ['A Capability Representation: four facets.', 'Context: the task as the user sees it.', 'Action: how it gets done; where autonomy is allowed.', 'Platform: the hardware it needs.', 'Environment: the world it works in.'],
    vo: "From that shared core comes a Capability Representation: four facets that together describe any capability. {s1} Context: the task as the user understands it. The goals, the outcome wanted when things go right and when they fail, the measures that judge it, and when it may be used. {s2} Action: how the task gets done. For autonomy, this is where you mark the boundary of what the robot decides for itself. {s3} Platform: the hardware. Some behaviors need color images; others need a gripper. {s4} And Environment: the world it works in. Flat ground or deep water, a simulation or the real thing, what it must touch, what it mustn't, and what gets used up along the way.",
    why: 'Introduces the four facets and their colours, reused for the rest of the video.',
    svg: () => {
      const R = [['T', 'goals · outcomes, nominal and faulted · metrics · when to use'], ['A', 'how it gets done · where autonomy is allowed'], ['P', 'the hardware: color camera? gripper?'], ['E', 'the world: flat or 3-D · sim or real · what to touch, what not']];
      return hd('A Capability Representation', 'four facets') +
        [1, 2, 3, 4].map(i => frag(i, (() => { const y = 90 + (i - 1) * 96, [L, s] = R[i - 1];
          return box(40, y, 920, 82, FC[L], { fo: 0.06 }) + fchip(84, y + 41, L, 22) + t(124, y + 36, FN[L], { s: 20, c: FC[L], w: 800 }) + t(124, y + 62, s, { s: 15 });
        })())).join('') +
        frag(1, circle(880, 131, 22, 'v', { fill: false, sw: 2.5 }) + circle(880, 131, 12, 'v', { fill: false, sw: 2.5 }) + circle(880, 131, 3, 'v')) +
        frag(2, arr(860, 227, 900, 207, 'b', { sw: 2.5 }) + arr(860, 227, 905, 227, 'b', { sw: 2.5 }) + arr(860, 227, 900, 247, 'b', { sw: 2.5 })) +
        frag(3, rect(850, 318, 34, 26, 's', 0.3, { sw: 2, sc: 's', rx: 4 }) + circle(867, 331, 7, 's', { fill: false, sw: 2 }) + path('M898 312 L912 322 M898 350 L912 340 M898 312 V350', 's', { sw: 2.5 })) +
        frag(4, path('M840 412 Q860 398 880 412 T920 412', 'a', { sw: 2.5 }) + line(840, 432, 920, 432, 'a', { sw: 2.5 }));
    } });

  add({ s: 4, ti: 'Trees you stop early', b: 'S4.2',
    tech: 'A blue tree: Action → body-centric · arm-centric · gripper-centric; under gripper-centric: grasp → three particular grasps. Step 1: a dashed bracket round the grasps: "stop at grasp: a range". Step 2: a bracket round the whole tree: "stop at the root: anything". Step 3: two pills: abstraction (lilac) · uncertainty (amber).',
    mo: ['Each facet is a branching tree.', 'Stop at “grasp”: some grasp, a range.', 'Stop at the root: anything.', 'Two reasons to stop: abstraction, uncertainty.'],
    vo: "Each facet is a branching tree of options. {s1} In Action, a grasp is a gripper-centred action, as opposed to moving the arm or the whole body, and below grasp sit many particular grasps. Stop the description at grasp, and you've specified a range: some grasp, without saying which. {s2} Stop at the root, and you've said: anything. {s3} Stopping early is how a specification leaves room. And there are two different reasons to stop: abstraction, and uncertainty. They look alike on the page, but they mean opposite things for verification.",
    why: 'Shows how deliberate incompleteness is written down.',
    svg: () => {
      const node = (x, y, s, o = {}) => pill(x - (o.w || 130) / 2, y - 16, s, o.c || 'b', { s: 14, w: o.w || 130, fo: o.fo });
      return hd('Trees you stop early') +
        node(500, 110, 'Action', { w: 110 }) +
        line(500, 126, 250, 180, 'b', { sw: 1.8 }) + line(500, 126, 500, 180, 'b', { sw: 1.8 }) + line(500, 126, 750, 180, 'b', { sw: 1.8 }) +
        node(250, 196, 'body-centric', { w: 140 }) + node(500, 196, 'arm-centric', { w: 140 }) + node(750, 196, 'gripper-centric', { w: 160 }) +
        line(750, 212, 750, 262, 'b', { sw: 1.8 }) + node(750, 278, 'grasp', { w: 100 }) +
        [650, 750, 850].map(x => line(750, 294, x, 344, 'b', { sw: 1.5 }) + node(x, 360, 'a grasp', { w: 86, fo: 0.08 })).join('') +
        frag(1, path('M596 330 H904 V396 H596 Z', 'l', { dash: 1, sw: 2 }) + t(750, 424, 'stop at grasp: some grasp, a range', { a: 'middle', s: 15, c: 'l', w: 700 })) +
        frag(2, path('M160 86 H940 V440 H160 Z', 'l', { dash: 1, sw: 1.5 }) + t(170, 460, 'stop at the root: anything', { s: 15, c: 'l', w: 700 })) +
        frag(3, pill(330, 485, 'abstraction', 'v', { s: 16, w: 150, h: 34 }) + pill(520, 485, 'uncertainty', 'a', { s: 16, w: 150, h: 34 }));
    } });

  add({ s: 4, ti: 'Abstraction vs uncertainty', b: 'S4.3',
    tech: 'An amber E card: "a flat surface, perpendicular to gravity"; three tiles: parking garage (concrete), office (carpet), kitchen (tiles). Step 1: green ✓ on all three, lilac "abstraction: all must work". Step 2: amber "uncertainty: any one is fine" with one tile ringed and a "?" over the others. Step 3: pause beat; "perpendicular to gravity" struck through. Step 4: a fourth tile turned vertical: a wall, with a rover on it; "walls as well as floors". ' + PAUSE,
    mo: ['Environment: a flat surface, perpendicular to gravity.', 'Abstraction: every one must work.', 'Uncertainty: any one is acceptable.', 'Delete three words. Your turn.', 'Walls as well as floors.'],
    vo: "Here's the difference. Say the Environment facet reads: a flat surface, perpendicular to gravity. Rugged outdoor terrain is out. {s1} As an abstraction, it means every flat floor is in: a concrete parking garage, a carpeted office, a tiled kitchen. The robot must work on all of them, and verification has to show it. {s2} As uncertainty, it means nobody knows in advance which one it'll be, and any of them is acceptable. In the Action facet, uncertainty is exactly where the autonomy gets to choose. {s3} Now delete three words: perpendicular to gravity. As an abstraction, what must the robot handle now? <gap 4> {s4} Walls, as well as floors. Any flat surface, at any angle. Three words widened the job enormously.",
    why: 'Pause beat 2: abstraction widens what must be verified.',
    svg: () => {
      const tile = (x, lbl, pat) => box(x, 170, 170, 110, 's', { fo: 0.08, rx: 6 }) + pat + cap(x + 85, 304, lbl, { a: 'middle', c: 'i' });
      const conc = x => [0, 1, 2].map(i => line(x + 20 + i * 50, 200, x + 50 + i * 50, 250, 's', { sw: 1, op: 0.5 })).join('');
      const carpet = x => dots(x + 85, 225, 70, 40, 40, 's', { r: 2, op: 0.6 });
      const tiles = x => [1, 2, 3].map(i => line(x + i * 42.5, 172, x + i * 42.5, 278, 's', { sw: 1 })).join('') + line(x + 2, 225, x + 168, 225, 's', { sw: 1 });
      return hd('Abstraction vs uncertainty') +
        box(40, 86, 620, 50, 'a', { fo: 0.08 }) + fchip(70, 111, 'E', 15) + t(96, 117, 'a flat surface, perpendicular to gravity', { s: 18, m: 1 }) +
        tile(40, 'parking garage', conc(40)) + tile(240, 'office', carpet(240)) + tile(440, 'kitchen', tiles(440)) +
        frag(1, check(125, 352, 'g', 28) + check(325, 352, 'g', 28) + check(525, 352, 'g', 28) + t(40, 396, 'abstraction: every one must work', { s: 18, c: 'v', w: 700 })) +
        frag(2, circle(325, 225, 62, 'a', { fill: false, sw: 2.5, dash: 1 }) + t(700, 230, 'uncertainty:', { s: 18, c: 'a', w: 700 }) + t(700, 256, 'any one is fine;', { s: 16 }) + t(700, 280, 'the autonomy chooses', { s: 16 })) +
        frag(3, strike(266, 111, 530, 'r')) + pause(3, 'What must it handle now?', 930, 62, 500, 455) +
        frag(4, rect(700, 320, 30, 130, 's', 0.2, { sw: 2, sc: 's', rx: 3 }) + g(rover(0, 0, { k: 0.6 }), { x: 752, y: 380 }).replace('<g transform="translate(752 380)">', '<g transform="translate(756 384) rotate(-90)">') +
          t(800, 390, 'walls as well as floors', { s: 17, c: 'g', w: 700 }) + t(800, 414, 'any flat surface, any angle', { s: 15, c: 'd' }));
    } });

  add({ s: 4, ti: 'move-motor', b: 'S4.4',
    tech: 'Left: a spacecraft with a robot arm. Step 1: three job pills: checkout after launch · calibration · autonomous avoidance. Step 2: a facet card in mono: T (:) open · A motion of itself, rel. to its own frame · P motor (id), sensor (:) · E T_L < temperature < T_H. Step 3: the E row lit, a teal tag "all", a green sheet "maker’s certification".',
    mo: ['A robot arm on a spacecraft.', 'Three jobs for one motor behavior.', 'The core representation.', 'Temperature, tagged “all”.'],
    vo: "Now a concrete case: about the simplest behavior there is, move-motor, on a robot arm mounted on a spacecraft. {s1} It does three different jobs. After launch, a system checkout confirms each motor gets power and commands. Then calibration checks that each motor is still accurate enough. And during autonomous work, an avoidance routine calls it over and over, to reach goals without hitting the spacecraft. {s2} The core representation is short. Action: the motor moves itself, relative to its own frame. Platform: a motor, and some sensor, any kind, deliberately left open. Context: left open too, until we know the job. {s3} Environment: a temperature between two limits, tagged all: it must work at every temperature in that range. The evidence can be the manufacturer's certification, rather than a test at every degree.",
    why: 'The running example: one behavior, three jobs.',
    svg: () => hd('move-motor') +
      sat(140, 160, { k: 1.1 }) + arm(250, 190, { k: 0.9 }) + cap(190, 250, 'a robot arm on a spacecraft', { a: 'middle' }) +
      frag(1, pill(380, 100, 'checkout after launch', 'v', { s: 15 }) + pill(380, 145, 'calibration', 'v', { s: 15 }) + pill(380, 190, 'autonomous avoidance', 'v', { s: 15 })) +
      frag(2, facetCard(40, 280, 640, [['T', '(:)   open, until the job is known'], ['A', 'motion (self, rel. to its own frame)'], ['P', 'motor (id),  sensor (:)'], ['E', 'T_L < temperature < T_H']], { m: 1, s: 15, rh: 44 }) +
        cap(700, 320, '(:)  = left open on purpose', { c: 'a' })) +
      frag(3, rect(46, 422, 628, 40, 'a', 0.12, { rx: 6 }) + tag(560, 429, 'S-tag: all') + doc(760, 380, 170, 100, 'certification', null, { c: 'g' }) + cap(845, 506, 'from the motor’s maker', { a: 'middle' }) + arr(750, 444, 690, 444, 'g', { sw: 2.5 })) });

  add({ s: 4, ti: 'Three success tags', b: 'S4.5',
    tech: 'Three columns, one per step: checkout (a dial, any start, any end, "moved more than the threshold"; tag any; one bar), calibration (a dial with a target tick and a tolerance band; tag accuracy; a few bars), avoidance (speed and direction inputs followed; tag range; many bars).',
    mo: ['Same core; three Contexts.', 'Checkout: it moved enough. Tag: any.', 'Calibration: exact target, within tolerance. Tag: accuracy.', 'Avoidance: follow any command. Tag: range.'],
    vo: "What changes between the three jobs is the Context, and with it, the success tag: how success will be judged. {s1} Checkout: any start, any end, as long as the motor moved far enough for the sensor to notice. The tag is any. One working case is enough, so a single demonstration verifies it. {s2} Calibration: a specific start, a specific end, reached within a tolerance. The tag is accuracy. Now it has to hit the target, which may take many trials to show. {s3} Avoidance: the goal isn't a position at all. It's to follow whatever speed and direction it's commanded. The tag is range: it must respond correctly across every input it could get, which means a lot of testing. Same motor. Three specifications. Three very different amounts of verification.",
    why: 'Shows how the specification sets the amount of verification.',
    svg: () => {
      const dial = (cx, cy) => circle(cx, cy, 48, 's', { fo: 0.06, sw: 2 });
      const bars = (x, n) => Array.from({ length: n }, (_, i) => rect(x + i * 14, 470, 9, 26, 'c', 0.7, { rx: 2 })).join('') + cap(x, 460, 'tests', { s: 13 });
      return hd('Three success tags') + cap(40, 80, 'same motor, same core; only the Context changes', { c: 'i' }) +
        frag(1, t(165, 130, 'checkout', { a: 'middle', s: 20, w: 700, c: 'v' }) + dial(165, 220) + line(165, 220, 130, 190, 's', { sw: 3 }) + curveA('M140 176 A48 48 0 0 1 210 196', 205, 190, 212, 200, 'b') +
          cap(165, 300, 'any start, any end:', { a: 'middle', c: 'i' }) + cap(165, 322, 'moved more than a threshold', { a: 'middle', c: 'i' }) + tag(115, 350, 'S-tag: any') + cap(165, 410, 'one demonstration', { a: 'middle' }) + bars(150, 1)) +
        frag(2, t(500, 130, 'calibration', { a: 'middle', s: 20, w: 700, c: 'v' }) + dial(500, 220) + path('M535 186 A48 48 0 0 1 546 205', 'g', { sw: 8 }) + line(500, 220, 538, 196, 'b', { sw: 3 }) +
          cap(500, 300, 'this start, that end,', { a: 'middle', c: 'i' }) + cap(500, 322, 'within a tolerance', { a: 'middle', c: 'i' }) + tag(437, 350, 'S-tag: accuracy') + cap(500, 410, 'hit the target', { a: 'middle' }) + bars(460, 4)) +
        frag(3, t(835, 130, 'avoidance', { a: 'middle', s: 20, w: 700, c: 'v' }) + t(835, 196, 'speed  ⇒  speed', { a: 'middle', s: 16, m: 1 }) + t(835, 234, 'direction  ⇒  direction', { a: 'middle', s: 16, m: 1 }) +
          cap(835, 300, 'follow any command', { a: 'middle', c: 'i' }) + cap(835, 322, 'it’s given', { a: 'middle', c: 'i' }) + tag(782, 350, 'S-tag: range') + cap(835, 410, 'every input', { a: 'middle' }) + bars(770, 10));
    } });

  add({ s: 4, ti: 'Which can stand in?', b: 'S4.6',
    tech: 'Three coins: checkout, calibration, avoidance. Step 1: a green arrow calibration → checkout, "can do its job" ✓. Step 2: a red crossed arrow checkout → calibration, "moving isn’t hitting an angle". Step 3: avoidance with red ✗ to both: "an action to follow, not a position to reach".',
    mo: ['Written the same way, so comparable.', 'Calibration’s motor can do checkout’s job.', 'Not the reverse.', 'Avoidance can’t stand in for either.'],
    vo: "Because all three are written the same way, you can compare them directly. {s1} Calibration's move-motor pins down everything that checkout leaves vague. So a motor that meets calibration's specification can do the checkout job. {s2} Not the other way round: a motor that merely moves is no proof it can hit an exact angle. {s3} And avoidance has a different kind of goal altogether: an action to follow, not a position to reach. So it can't stand in for either one. Same hardware, but not the same capability.",
    why: 'Shows the payoff of a shared representation: substitution can be read off.',
    svg: () => hd('Which can stand in?') +
      coin(160, 230, 50, 'checkout', { ld: 26 }) + coin(480, 230, 50, 'calibration', { ld: 26 }) + coin(820, 230, 50, 'avoidance', { ld: 26 }) +
      frag(1, curveA('M440 200 C380 150 260 150 206 200', 220, 190, 204, 202, 'g', { sw: 3 }) + t(320, 140, 'can do its job', { a: 'middle', s: 15, c: 'g', w: 700 }) + check(320, 112, 'g', 24)) +
      frag(2, curveA('M206 262 C260 312 380 312 434 262', 420, 272, 436, 260, 'r', { sw: 2.5, dash: 1 }) + cross(320, 300, 'r', 24) + t(320, 340, 'moving isn’t hitting an angle', { a: 'middle', s: 15, c: 'r', w: 600 })) +
      frag(3, line(540, 230, 760, 230, 'r', { sw: 2.5, dash: 1 }) + cross(650, 230, 'r', 26) + t(820, 340, 'can stand in for neither:', { a: 'middle', s: 15, c: 'r', w: 700 }) +
        t(820, 366, 'an action to follow,', { a: 'middle', s: 15, c: 'i' }) + t(820, 388, 'not a position to reach', { a: 'middle', s: 15, c: 'i' })) });

  /* ============ S5 · Capability Analysis Tables ============ */
  add({ s: 5, ti: 'A table for people', b: 'S5.1',
    tech: 'Left: a dense lilac mono representation (T/A/P/E lines). The dashed line motif in the middle. Step 1: the representation stops at the line. Step 2: right: a blue table grid titled "Capability Analysis Table": rows = outputs, columns = inputs; caption "the design, readable".',
    mo: ['The representation: precise, but not friendly.', 'It stops where the design begins.', 'The design gets its own record: a table.'],
    vo: "The representation is precise, but it's not friendly to read. {s1} And it deliberately stops where the design begins: it says what's wanted and how it'll be judged, not how the behavior works. {s2} So the design needs its own record, one that people can read and check: the Capability Analysis Table. One table per behavior, at one level of detail. It records the design that's meant to meet the specification, and the specification each smaller behavior inside it must meet.",
    why: 'Introduces the second tool and its job.',
    svg: () => hd('A table for people') +
      box(40, 100, 400, 230, 'v', { fo: 0.06 }) +
      ['T: goal (waypoint (start = any,', '     end = [(any - start) > t]),', '     S-tag = any)', 'A: motion (self, rel. to self frame)', 'P: motor (id), sensor (:)', 'E: T_L < temp < T_H, S-tag = all'].map((s, i) => t(56, 134 + i * 30, s, { s: 13.5, m: 1, c: i < 3 ? 'v' : 'i' })).join('') +
      cap(240, 356, 'precise, not friendly', { a: 'middle' }) +
      frag(1, theLine(500, 90, 420, { ly: 450 })) +
      frag(2, cat(560, 110, [{ w: 110, h: 'output' }, { w: 90, h: 'input 1' }, { w: 90, h: 'input 2' }, { w: 90, h: 'state' }], [['motor', 'P: …', '', 'B1'], ['message', '', 'O: …', 'B2'], ['fault', 'T: …', 'T: …', 'B3']], { rh: 40 }) +
        t(755, 330, 'Capability Analysis Table', { a: 'middle', s: 18, c: 'b', w: 700 }) + cap(755, 356, 'the design, in a form people can check', { a: 'middle' })) });

  add({ s: 5, ti: 'Braitenberg vehicle', b: 'S5.2',
    tech: 'Left: a top-view vehicle: two teal light sensors at the front corners, two blue wheels at the back, wires crossed. Step 2: right: a table: output · a priori · left sensor (cond | behavior) · right sensor (cond | behavior); rows right motor and left motor. Step 3: the cells "O: avail." and "RM = a*LS + b", "LM = a*RS + b" light up. Step 4: a sun appears upper right; a green path curves toward it.',
    mo: ['Two light sensors, two motors.', 'Wired crossed.', 'Rows: outputs. Columns: inputs.', 'Each crossing: a condition, and a behavior.', 'It steers toward the light.'],
    vo: "Here's the smallest example: a Braitenberg vehicle. {s1} Two light sensors at the front, two motors at the back, wired crossed: the left sensor drives the right motor, and the right sensor drives the left. {s2} Its table has one row per output, the things it can affect: the right motor and the left motor. And one column per input: the left sensor, the right sensor, and two fixed parameters, a and b. {s3} Where a row meets a column there are two cells: a condition, and the behavior that runs. Whenever the left sensor has a reading, the right motor runs at a times that reading, plus b. {s4} So the brighter side drives the far wheel faster, and it turns toward the light.",
    why: 'The table format on a two-row example.',
    svg: () => {
      const veh = rect(110, 180, 120, 160, 'b', 0.12, { sw: 2.5, sc: 'b', rx: 12 }) + circle(122, 180, 12, 'c', { fo: 0.4, sw: 2 }) + circle(218, 180, 12, 'c', { fo: 0.4, sw: 2 }) +
        rect(88, 300, 18, 44, 'b', 0.4, { rx: 4 }) + rect(234, 300, 18, 44, 'b', 0.4, { rx: 4 });
      return hd('Braitenberg vehicle', 'the smallest table') +
        veh + cap(170, 372, 'sensors at the front, motors at the back', { a: 'middle' }) +
        frag(1, line(124, 194, 236, 316, 'c', { sw: 2.5 }) + line(216, 194, 104, 316, 'c', { sw: 2.5 }) + cap(170, 160, 'crossed', { a: 'middle', c: 'c' })) +
        frag(2, cat(330, 110, [{ w: 120, h: 'output' }, { w: 80, h: 'a priori' }, { w: 76, h: 'left\ncond' }, { w: 124, h: 'left sensor\nbehavior' }, { w: 76, h: 'right\ncond' }, { w: 124, h: 'right sensor\nbehavior' }],
          [['right motor', 'O: a, b', '', '', '', ''], ['left motor', 'O: a, b', '', '', '', '']], { hh: 46, rh: 56, m: 1 }) + cap(330, 290, 'rows: what it can affect · columns: what affects it')) +
        frag(3, cat(330, 110, [{ w: 120, h: 'output' }, { w: 80, h: 'a priori' }, { w: 76, h: 'left\ncond' }, { w: 124, h: 'left sensor\nbehavior' }, { w: 76, h: 'right\ncond' }, { w: 124, h: 'right sensor\nbehavior' }],
          [['right motor', 'O: a, b', { s: 'O: avail.' }, { s: 'RM = a*LS + b', f: 'b', z: 12 }, '', ''], ['left motor', 'O: a, b', '', '', { s: 'O: avail.' }, { s: 'LM = a*RS + b', f: 'g', z: 12 }]], { hh: 46, rh: 56, m: 1 })) +
        frag(4, sun(900, 380, 22) + curveA('M170 420 C260 470 600 480 860 400', 846, 404, 864, 398, 'g', { sw: 2.5, dash: 1 }) + t(560, 440, 'steers toward the light', { a: 'middle', s: 16, c: 'g', w: 700 }));
    } });

  add({ s: 5, ti: 'Conditions and states', b: 'S5.3',
    tech: 'Three letter cards, one per step: T trigger (a flag: must hold to start; not passed in), P precondition (one hand-off arrow: passed in at the start), O ongoing (a stream of dots: kept updated). A line: "every condition in a row must hold". Step 4: a state flow: Start → B1 → B5 → B1, and B1 → B4, B4 marked "dead end: stays here".',
    mo: ['Conditions come in three kinds.', 'T: a trigger.', 'P: a precondition.', 'O: ongoing.', 'Old state, new state.'],
    vo: "Conditions come in three kinds. {s1} T, a trigger: something that must be true to start, but isn't passed into the behavior. {s2} P, a precondition: information handed over at the start, that doesn't need updating. {s3} O, ongoing: information that keeps arriving while the behavior runs. Every condition in a row must hold for that row's behavior to fire. {s4} Two more columns track states: the old state and the new one. They say who may follow whom. A state that never appears as an old state is a dead end: once you're there, you stay. And every row gets an entry, even when the answer is any or none, so you can see that someone actually thought about it.",
    why: 'The vocabulary needed to read a real table.',
    svg: () => {
      const L = (i, k, name, gloss, icon) => frag(i + 1, box(40 + i * 310, 90, 290, 150, 'b', { fo: 0.06 }) + t(70 + i * 310, 140, k, { s: 40, c: 'a', w: 800 }) + t(110 + i * 310, 126, name, { s: 18, w: 700 }) +
        t(110 + i * 310, 150, gloss[0], { s: 14, c: 'd' }) + t(110 + i * 310, 170, gloss[1], { s: 14, c: 'd' }) + icon);
      return hd('Conditions and states') +
        L(0, 'T', 'trigger', ['must hold to start;', 'not passed in'], line(110, 200, 110, 228, 'p', { sw: 2.5 }) + path('M110 200 L140 206 L110 214 Z', 'a', { fill: 'a', fo: 0.6, sw: 1.5 })) +
        L(1, 'P', 'precondition', ['handed over once,', 'at the start'], arr(420, 214, 500, 214, 'c', { sw: 3 })) +
        L(2, 'O', 'ongoing', ['keeps arriving', 'while it runs'], [0, 1, 2, 3, 4].map(k => circle(730 + k * 20, 214, 5, 'c', { op: 1 })).join('') + arr(830, 214, 860, 214, 'c', { sw: 2.5 })) +
        frag(3, t(500, 280, 'every condition in a row must hold for that row to fire', { a: 'middle', s: 16, w: 700 })) +
        frag(4, g(pill(80, 360, 'Start', 'p', { w: 80 }) + arr(164, 376, 214, 376, 'd') + pill(220, 360, 'B1', 'b', { w: 64 }) + arr(288, 376, 348, 376, 'd') + pill(354, 360, 'B5', 'b', { w: 64 }) +
          curveA('M386 394 C386 440 252 440 252 398', 252, 410, 252, 396, 'd') + arr(252, 358, 252, 322, 'd') + pill(220, 284, 'B4', 'r', { w: 64 }) + t(300, 306, 'never an old state: a dead end', { s: 14, c: 'r', w: 600 }) +
          t(500, 380, 'old state → new state: who may follow whom', { s: 16, w: 600 }) + t(500, 406, 'every row has an entry, even “any” or “none”', { s: 15, c: 'd' }), { y: 50 }));
    } });

  add({ s: 5, ti: 'Reading the gaps', b: 'S5.4',
    tech: 'A three-row table: old state · condition · new state: Start → B1; B1, T: variable updates → B5; B5, T: B5 succeeds → B1. Step 2: pause beat: "What’s missing?". Step 3: a red dashed fourth row "B5 · T: B5 fails · ?" labelled "missing"; two small notes: "no Exit state" · "a range, with no row for outside it". ' + PAUSE,
    mo: ['Three rows of a table.', '…B5 hands back to B1 when it succeeds.', 'What’s missing? Your turn.', 'A row for when B5 fails.'],
    vo: "Tables like this make gaps visible, even before you know what the behaviors do. {s1} Here are three rows. At the start, B1 runs. B1 hands over to B5 when a certain variable updates. And B5 hands back to B1, when B5 succeeds. {s2} Something's missing. What? <gap 4> {s3} A row for when B5 fails. If success has a row, failure needs one too. Without it the table is incomplete, and you can see that without running anything. The same kind of reading catches more: no exit state, when the behavior must end cleanly; or a value that must stay in a range, with no row saying what happens when it leaves.",
    why: 'Pause beat 3: the table exposes a gap by inspection.',
    svg: () => {
      const cols = [{ w: 160, h: 'old state' }, { w: 300, h: 'condition' }, { w: 160, h: 'new state' }];
      return hd('Reading the gaps') +
        frag(1, cat(190, 100, cols, [['Start', '', 'B1'], ['B1', 'T: variable updates', 'B5'], ['B5', 'T: B5 succeeds', 'B1']], { rh: 46, s: 15, hs: 15 })) +
        pause(2, 'What’s missing?', 930, 62, 500, 420) +
        frag(3, rect(190, 272, 620, 46, 'r', 0.1, { sw: 2, sc: 'r', dash: 1 }) + t(270, 302, 'B5', { a: 'middle', s: 15, w: 700 }) + t(500, 302, 'T: B5 fails', { a: 'middle', s: 15, c: 'r', w: 700 }) + t(730, 302, '?', { a: 'middle', s: 20, c: 'r', w: 800 }) +
          t(830, 302, 'missing', { s: 16, c: 'r', w: 700 }) +
          rect(150, 400, 700, 120, '#16181d', 1) + t(500, 430, 'the same reading also catches:', { a: 'middle', s: 15, c: 'd' }) +
          pill(200, 450, 'no Exit state', 'r', { s: 14 }) + pill(400, 450, 'a range, with no row for outside it', 'r', { s: 14 }));
    } });

  add({ s: 5, ti: 'System checkout', b: 'S5.5',
    tech: 'A chain of blue pills: move-arm-motor → move-gripper-motor → pan-tilt-move → camera-data → comms-out-check → Exit (green). Step 2: a red fault-response box below, with dashed red arrows up from each pill. Step 3: an amber variable "Active Motor ID" under the first three: Arm → Gripper → Camera; a slate list of shared inputs.',
    mo: ['The spacecraft arm’s checkout, as a table.', 'Five behaviors, one after another.', 'Any failure: a graceful shutdown.', 'One variable passes along.'],
    vo: "Now a real design: the system checkout for the spacecraft arm. {s1} Its table chains five behaviors. Move the arm motor. Then the gripper motor. Then the camera's pan-tilt motor. Then take a picture, and send it home as a test message. Then exit. {s2} If any of them fails, a fault response shuts the system down gracefully. {s3} One variable runs through the chain: the active motor's ID. The arm behavior sets it to arm, the gripper behavior changes it to gripper, and the camera behavior to camera. If it's ever wrong, that's a failure. And every motor behavior needs the same inputs: which motor, where it is, how far to move it, where it started, and how close counts.",
    why: 'A full design read from its table.',
    svg: () => {
      const P = [['move-arm-motor', 150], ['move-gripper-motor', 170], ['pan-tilt-move', 130], ['camera-data', 120], ['comms-out-check', 150]];
      let x = 30, s = '';
      P.forEach(([n, w], i) => { s += pill(x, 130, n, 'b', { s: 13, w }); if (i < 4) s += arr(x + w + 2, 146, x + w + 16, 146, 'd', { h: 7, sw: 2 }); x += w + 18; });
      s += arr(x - 16, 146, x - 2, 146, 'd', { h: 7, sw: 2 }) + pill(x, 130, 'Exit', 'g', { s: 14, w: 60 });
      return hd('System checkout') + cap(40, 96, 'arm → gripper → camera → picture → test message → exit') +
        frag(1, s) +
        frag(2, lbox(330, 250, 300, 54, 'r', 'fault-response: shut down gracefully', { s: 15 }) +
          [105, 293, 457, 598, 755].map(px => line(px, 164, px < 480 ? Math.max(345, px) : Math.min(615, px), 248, 'r', { sw: 1.8, dash: 1 })).join('') + cap(480, 326, 'on any failure', { a: 'middle', c: 'r' })) +
        frag(3, box(40, 340, 560, 64, 'a', { fo: 0.08 }) + t(56, 364, 'Active Motor ID', { s: 15, c: 'a', w: 700 }) + t(56, 390, 'Arm  →  Gripper  →  Camera', { s: 16, m: 1 }) +
          box(630, 340, 330, 150, 's', { fo: 0.06 }) + t(646, 364, 'every motor behavior needs:', { s: 14, c: 'd' }) +
          ['which motor', 'where it is now', 'how far to move it', 'where it started · how close counts'].map((q, i) => t(646, 390 + i * 24, q, { s: 14 })).join(''));
    } });

  add({ s: 5, ti: 'Tables inside tables', b: 'S5.6',
    tech: 'Top left: the checkout chain, small, with move-arm-motor ringed. Step 1: zoom lines to a larger inner table: Active Motor ID ← set to Arm; change in pose remaining ← CIPR = Y - (start - pose); motor command ← MC = f(t_a, CIPR); exit row. Step 2: the math cells glow. Step 3: gold mapping lines from the outer inputs to the inner ones; the exit row lit green, "the exit the outer table needs".',
    mo: ['Every behavior can have its own table.', 'Zoom into move-arm-motor.', 'Here the cells are plain math.', 'Inputs line up; the last row is the exit.'],
    vo: "Each behavior in that chain can have a table of its own. {s1} Zoom into move-arm-motor. {s2} At this level the cells aren't behaviors any more; they're plain math. The motor command depends on the tolerance, and on how much change in pose remains: the goal change, minus how far it has already moved. This is where the hierarchy bottoms out. {s3} The inputs line up one-to-one with the level above: current pose with current pose, goal change with goal change, starting pose and tolerance with theirs. And the inner table's last row is the exit the outer table was counting on.",
    why: 'Shows the hierarchy, and where it ends.',
    svg: () => {
      const outer = ['arm', 'gripper', 'pan-tilt', 'camera', 'comms'].map((n, i) => pill(40 + i * 74, 90, n, 'b', { s: 11, w: 66, h: 24 })).join('');
      const rows = [['Active Motor ID', { s: 'set to Arm' }], ['change in pose left', { s: 'CIPR = Y - (SP_a - pose)', f: 'b' }], ['Motor Command', { s: 'MC = f(t_a, CIPR)', f: 'b' }], ['Exit', { s: 'goal pose reached' }]];
      return hd('Tables inside tables') + outer + circle(73, 102, 40, 'l', { fill: false, sw: 2.5 }) +
        frag(1, line(110, 112, 380, 160, 'l', { sw: 1.5, dash: 1 }) +
          cat(380, 170, [{ w: 200, h: 'output' }, { w: 330, h: 'cell (move-arm-motor)' }], rows, { rh: 50, s: 14, m: 1 }) + t(380, 160, 'move-arm-motor', { s: 16, c: 'b', w: 700 })) +
        frag(2, t(670, 470, 'the hierarchy bottoms out in math', { a: 'middle', s: 16, c: 'b', w: 700 })) +
        frag(3, ['current pose', 'goal change', 'start pose · tolerance'].map((s, i) => t(40, 220 + i * 50, s, { s: 14, c: 'l', w: 600 }) + line(230, 215 + i * 50, 372, 260 + i * 30, 'l', { sw: 1.5, op: 0.8 })).join('') +
          rect(383, 357, 524, 44, 'g', 0.15, { rx: 3 }) + t(920, 384, '← the exit', { s: 14, c: 'g', w: 700 }) + t(40, 380, 'outer inputs', { s: 13, c: 'd' }));
    } });

  /* ============ S6 · Drawing the line ============ */
  add({ s: 6, ti: 'Verify it once', b: 'S6.1',
    tech: 'Two blue pills, move-arm-motor and move-gripper-motor, each turning into a coin. Step 1: notes: same motor model, same inputs, same equation; only ID, start pose, tolerance differ. Step 2: they merge into one gold coin "move-X-motor", with mono parameters Start-Pose_x · t_x · motor-id = X. Step 3: "to verify: 2 → 1" in teal; pan-tilt keeps its own coin.',
    mo: ['Swap each behavior for its capability.', 'Arm and gripper: the same motor.', 'One parameterized capability: move-X-motor.', 'Two to verify become one.'],
    vo: "Because every behavior is the dual of a task, you can swap each one in the table for its capability. {s1} Look at the arm and gripper behaviors. They're the same model of motor, using the same inputs and the same control equation. Only the motor's ID, its starting pose and its tolerance differ. {s2} So turn those into parameters, and you get one capability, move-X-motor, that does both jobs. Its table has the same structure as the arm's. {s3} Two things to verify become one, verified once and reused. The camera's motor takes different inputs, so it keeps a capability of its own. Matching specifications is how you find the parts you can reuse.",
    why: 'The duality pays off: modular, verify-once components.',
    svg: () => hd('Verify it once') +
      pill(60, 110, 'move-arm-motor', 'b', { s: 15, w: 190 }) + pill(60, 190, 'move-gripper-motor', 'b', { s: 15, w: 190 }) + pill(60, 300, 'pan-tilt-move', 'b', { s: 15, w: 190 }) +
      frag(1, t(280, 132, 'same motor model', { s: 15 }) + t(280, 156, 'same inputs, same equation', { s: 15 }) + t(280, 210, 'differ only in: ID,', { s: 15, c: 'a' }) + t(280, 232, 'start pose, tolerance', { s: 15, c: 'a' })) +
      frag(2, arr(520, 140, 620, 175, 'l', { sw: 2.5 }) + arr(520, 205, 620, 190, 'l', { sw: 2.5 }) + coin(690, 182, 50, 'move-X-motor', { ld: 28 }) +
        t(775, 260, 'Start-Pose_x', { s: 14, m: 1, c: 'l' }) + t(775, 282, 't_x', { s: 14, m: 1, c: 'l' }) + t(775, 304, 'motor-id = X', { s: 14, m: 1, c: 'l' })) +
      frag(3, coin(320, 316, 26, null) + t(360, 322, 'different inputs: its own capability', { s: 14, c: 'd' }) +
        t(500, 420, 'to verify:  2  →  1', { a: 'middle', s: 26, c: 'c', w: 800 }) + cap(500, 452, 'verified once, reused', { a: 'middle' })) });

  add({ s: 6, ti: 'Here be specification', b: 'S6.2',
    tech: 'The map: left lilac region "here be specification" with a four-facet card; right blue region "here be design" with a table. Step 1: the facet card glows: "in the representation → specification". Step 2: a red arrow from the card into the table’s cells: "filling the cells → design". Step 3: the line glows gold, labelled "abstraction · uncertainty: from here on, the robot decides".',
    mo: ['So where does the specification end?', 'In the representation: specification.', 'Filling the table’s cells: design.', 'The line: where abstraction and uncertainty are declared.'],
    vo: "So where does the specification end? {s1} With these two tools, there's a clean rule. If it's in the Capability Representation, it's specification: what's wanted, where it must work, and how it'll be judged. {s2} The table holds the design. If the representation starts filling in the table's cells, saying which behavior runs when, it has stopped specifying and started designing. {s3} And the line itself sits exactly where the specification declares its abstraction and its uncertainty: the point where it says, from here on, the robot decides.",
    why: 'Answers the opening question.',
    svg: () => hd('Here be specification') +
      rect(0, 80, 500, 400, 'v', 0.05) + rect(500, 80, 500, 400, 'b', 0.05) + theLine(500, 80, 480, { ly: 112, s: 18 }) +
      facetCard(90, 160, 320, [['T', 'what’s wanted'], ['A', 'where autonomy is allowed'], ['P', 'what hardware'], ['E', 'where it must work']], { s: 15 }) +
      cat(590, 170, [{ w: 100, h: 'output' }, { w: 90, h: 'in 1' }, { w: 90, h: 'in 2' }], [['…', '', ''], ['…', '', ''], ['…', '', '']], { rh: 40 }) +
      frag(1, rect(86, 156, 328, 196, 'v', 0.1, { rx: 10 }) + t(250, 390, 'in the representation: specification', { a: 'middle', s: 16, c: 'v', w: 700 })) +
      frag(2, curveA('M410 250 C500 250 560 270 726 268', 712, 268, 728, 268, 'r', { sw: 3 }) + rect(693, 252, 84, 32, 'r', 0.25, { rx: 3 }) + t(750, 390, 'filling the cells: design', { a: 'middle', s: 16, c: 'r', w: 700 })) +
      frag(3, line(500, 80, 500, 480, 'l', { sw: 5 }) + rect(300, 430, 400, 64, '#16181d', 0.9, { rx: 8 }) + t(500, 456, 'abstraction · uncertainty', { a: 'middle', s: 17, c: 'l', w: 700 }) + t(500, 482, 'from here on, the robot decides', { a: 'middle', s: 16, w: 600 })) });

  add({ s: 6, ti: 'What verification gets', b: 'S6.3',
    tech: 'Four cards 2 × 2, one per step: testable specs (teal tag pills any · accuracy · range); structural checks (a platform box vs table rows and columns, ✓); gaps a tool can scan (a magnifier over a column, a red missing cell; "redundant on purpose"); a bridge (robot ↔ lilac formal tool).',
    mo: ['Four things verification gets.', 'Specifications it can test.', 'Quick structural checks.', 'Gaps a tool can find; checks people can do by hand.', 'A bridge to formal tools.'],
    vo: "So verification gets four things out of it. {s1} Specifications it can test: each success tag says how a capability will be judged, and how much evidence that takes. {s2} Quick structural checks: does the platform actually provide every input and output the table asks for? A glance along the rows and columns tells you. {s3} Gaps a tool can find, like a range with no row for what happens outside it. And the tables are deliberately redundant, so people can check them by hand without having to trust software to interpret them. {s4} And a structured bridge between the physical system and formal verification tools, because the specification and the design are both written down in a form those tools can take.",
    why: 'What the approach buys verification.',
    svg: () => hd('What verification gets') +
      frag(1, box(40, 90, 450, 180, 'c', { fo: 0.06 }) + t(60, 122, 'specs it can test', { s: 18, w: 700 }) + tag(60, 150, 'any') + tag(130, 150, 'accuracy') + tag(240, 150, 'range') + cap(60, 220, 'each tag says how it’s judged,') + cap(60, 242, 'and how much evidence it takes')) +
      frag(2, box(510, 90, 450, 180, 'b', { fo: 0.06 }) + t(530, 122, 'structural checks', { s: 18, w: 700 }) + rover(600, 200, { k: 0.8 }) + t(660, 205, '⇔', { s: 22, c: 'd' }) +
        cat(700, 150, [{ w: 70, h: 'out' }, { w: 60, h: 'in' }, { w: 60, h: 'in' }], [['', '', ''], ['', '', '']], { rh: 26, hh: 26 }) + check(920, 205, 'g', 26) + cap(530, 254, 'does the platform provide every input and output?')) +
      frag(3, box(40, 290, 450, 200, 'r', { fo: 0.04 }) + t(60, 322, 'gaps a tool can find', { s: 18, w: 700 }) +
        cat(70, 345, [{ w: 80, h: 'range' }, { w: 80, h: 'then' }], [['in range', 'B1'], [{ s: 'outside', c: 'r' }, { s: '?', c: 'r', f: 'r' }]], { rh: 30, hh: 28 }) +
        circle(195, 410, 34, 'l', { fill: false, sw: 3 }) + line(219, 434, 244, 459, 'l', { sw: 4 }) + t(270, 390, 'redundant on purpose:', { s: 14, c: 'i' }) + t(270, 412, 'people can check it', { s: 14, c: 'd' }) + t(270, 432, 'by hand', { s: 14, c: 'd' })) +
      frag(4, box(510, 290, 450, 200, 'v', { fo: 0.06 }) + t(530, 322, 'a bridge to formal tools', { s: 18, w: 700 }) + rover(600, 410, { k: 0.8 }) +
        arr(650, 400, 780, 400, 'l', { sw: 2.5 }) + arr(780, 420, 650, 420, 'l', { sw: 2.5 }) + lbox(790, 380, 140, 60, 'v', 'formal\nverification', { s: 14 }) + cap(530, 476, 'spec and design, both written down')) });

  /* ============ S7 · Outro ============ */
  add({ s: 7, ti: 'Recap', b: 'S7.1',
    tech: 'Three cards build: the coin "one description, two sides"; the four-facet chips "stop each facet on purpose; tag how it’s judged"; a table "inputs, outputs, conditions, states: the gaps show". Step 4: a green banner.',
    mo: ['To specify autonomy without designing it:', 'Task and behavior: one capability.', 'Four facets, stopped on purpose, tagged.', 'A table for the design, where gaps show.', 'Say what it must achieve; stop where the robot decides.'],
    vo: "So, to specify an autonomous system without designing it: {s1} Treat every task and every behavior as two sides of one capability, described in one language. {s2} Describe that capability in four facets. Stop each one on purpose: abstraction where every option must work, uncertainty where the robot decides. And tag how success will be judged. {s3} Then record the design in a table of inputs, outputs, conditions and states, where the gaps show. {s4} Say what it must achieve, and stop exactly where the robot is meant to decide.",
    why: 'Recap of the three tools and the one rule.',
    svg: () => hd('In short') +
      frag(1, box(40, 90, 290, 270, 'l', { fo: 0.04 }) + coin(185, 190, 54, null, { halves: 1 }) + lab(185, 300, 'task and behavior:\none capability', { s: 16, w: 700 })) +
      frag(2, box(355, 90, 290, 270, 'l', { fo: 0.04 }) + ['T', 'A', 'P', 'E'].map((L, i) => fchip(415 + i * 57, 180, L, 20)).join('') +
        t(500, 230, '(:)  stop on purpose', { a: 'middle', s: 14, m: 1, c: 'a' }) + tag(450, 244, 'S-tag') + lab(500, 312, 'four facets, stopped\non purpose, tagged', { s: 16, w: 700 })) +
      frag(3, box(670, 90, 290, 270, 'l', { fo: 0.04 }) + cat(705, 120, [{ w: 80, h: 'out' }, { w: 70, h: 'in' }, { w: 70, h: 'state' }], [['', '', ''], ['', { s: '?', c: 'r', f: 'r' }, ''], ['', '', '']], { rh: 30, hh: 28 }) +
        lab(815, 312, 'a table for the design,\nwhere the gaps show', { s: 16, w: 700 })) +
      frag(4, box(90, 400, 820, 70, 'g', { fo: 0.1 }) + t(500, 444, 'Say what it must achieve; stop where the robot decides.', { a: 'middle', s: 22, c: 'g', w: 700 })) });

  add({ s: 7, ti: 'Title card', b: 'S7.2',
    tech: 'The map, faint: lilac left, blue right, the gold dashed line. Step 1: a dark band and the title.',
    mo: ['Where does the specification end?', 'Where the Spec Ends.'],
    vo: "Where does the specification end? {s1} Right where the robot decides.",
    why: 'Closes on the title.',
    d: 8,
    svg: () => g(rect(0, 0, 500, 562.5, 'v', 0.06) + rect(500, 0, 500, 562.5, 'b', 0.06) + theLine(500, 30, 540, { ly: 120, s: 20 }), { op: 0.5 }) +
      frag(1, rect(0, 235, 1000, 100, '#16181d', 0.9) + t(500, 304, 'Where the Spec Ends', { a: 'middle', s: 60, w: 800 })) });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
