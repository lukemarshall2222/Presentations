/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 1)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code: the source's one line (i++; // increment the index) as written; the hello-world program and the small loop are the
   video's own, minimal and illustrative (§10). Nothing was compiled or run. Addresses in the hardware-breakpoint frame are
   captioned as examples. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, ring, check, cross, spark, cc, tty, banner, chip, verdict,
    R_, C_, PA, pl, mcu, ic, wire, led, button, gnd, battery, scope, wave, analog, mod, vtable, sw,
    person, phone, server, sensor, col, n1, BG } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Narrow job, tight limits', fam: 'hw' },
    { id: 'S2', name: 'Built here, runs there', fam: 'ex' },
    { id: 'S3', name: 'Debugging across a wire', fam: 'pf' },
    { id: 'S4', name: 'Five resources', fam: 'a' },
    { id: 'S5', name: 'Factory, field, change', fam: 'cu' },
    { id: 'S6', name: 'Principles', fam: 'ok' },
    { id: 'S7', name: 'Prototype vs product', fam: 'er' },
    { id: 'S8', name: 'Before main()', fam: 'rd' },
    { id: 'S9', name: 'Outro', fam: 'in' },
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

  /* ---------------- local helpers ---------------- */
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const ringAt = f => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const dot = (x, y, r, c, op = 1) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${col(c)}" fill-opacity="${op}"/>`;
  const opq = (x, y, w, h, rx = 6) => R_(x, y, w, h, BG, 1, { rx, sw: 0 });
  // an attribute string for flat icon shapes (as the kit's icons draw them)
  const FL = (c, fo = 0.16, sw = 2.5) => `fill="${col(c)}" fill-opacity="${fo}" stroke="${col(c)}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"`;
  // a flat icon about its centre: body drawn in local units (~90 wide), o: k scale, op, l label under it (lh: label offset)
  const icon = (body, x, y, o = {}, lh = 50) => g(body, { x, y, k: o.k || 1, op: o.op }) +
    (o.l ? t(x, y + lh * (o.k || 1), o.l, { a: 'middle', s: o.ls || 14, c: o.lc || 'd', w: 600 }) : '');

  /* local icons (the kit has person, phone, server, sensor; these are this video's own, in the same flat style) */
  const microwave = (x, y, o = {}) => icon(`<rect x="-44" y="-28" width="88" height="56" rx="6" ${FL('s')}/>` +
    `<rect x="-36" y="-20" width="52" height="40" rx="3" fill="#0a0c10" stroke="${col('s')}" stroke-width="1.6"/>` +
    `<circle cx="30" cy="-9" r="5" ${FL('s', 0.4, 2)}/><circle cx="30" cy="9" r="5" ${FL('s', 0.4, 2)}/>`, x, y, o, 48);
  const car = (x, y, o = {}) => icon(`<path d="M-46 12 L-46 -2 Q-44 -9 -32 -11 L-20 -26 Q-16 -30 -8 -30 L16 -30 Q24 -30 28 -24 L38 -11 Q46 -9 46 0 L46 12 Z" ${FL('s')}/>` +
    `<path d="M-16 -12 L-10 -24 L4 -24 L4 -12 Z M10 -12 L10 -24 L20 -24 L28 -12 Z" fill="#0a0c10" stroke="${col('s')}" stroke-width="1.5"/>` +
    `<circle cx="-26" cy="13" r="10" fill="#0a0c10" stroke="${col('s')}" stroke-width="2.5"/><circle cx="26" cy="13" r="10" fill="#0a0c10" stroke="${col('s')}" stroke-width="2.5"/>`, x, y, o, 46);
  const whale = (x, y, o = {}) => icon(`<path d="M-46 2 Q-44 -22 -8 -22 Q26 -22 36 -4 L50 -20 L48 -2 L58 6 L36 4 Q28 16 -4 18 Q-36 20 -46 2 Z" ${FL('p', 0.14)}/>` +
    `<circle cx="-32" cy="-4" r="2.6" fill="${col('p')}"/><path d="M-40 8 Q-20 12 0 8" fill="none" stroke="${col('p')}" stroke-width="1.6" opacity=".6"/>` +
    `<rect x="-6" y="-31" width="16" height="10" rx="2" ${FL('s', 0.5, 2)}/><line x1="8" y1="-31" x2="14" y2="-42" stroke="${col('s')}" stroke-width="2" stroke-linecap="round"/>`, x, y, o, 44);
  const satellite = (x, y, o = {}) => icon(`<rect x="-12" y="-14" width="24" height="28" rx="3" ${FL('s', 0.3)}/>` +
    [-1, 1].map(sd => `<rect x="${sd < 0 ? -48 : 18}" y="-10" width="30" height="20" rx="2" ${FL('ex', 0.16, 2)}/><line x1="${sd < 0 ? -33 : 33}" y1="-10" x2="${sd < 0 ? -33 : 33}" y2="10" stroke="${col('ex')}" stroke-width="1.4"/>` +
      `<line x1="${sd < 0 ? -18 : 12}" y1="0" x2="${sd < 0 ? -12 : 18}" y2="0" stroke="${col('s')}" stroke-width="2"/>`).join('') +
    `<path d="M0 -14 L0 -24 M-8 -30 Q0 -20 8 -30" fill="none" stroke="${col('s')}" stroke-width="2" stroke-linecap="round"/>`, x, y, o, 44);
  const monitor = (x, y, o = {}) => icon(`<rect x="-42" y="-32" width="84" height="56" rx="6" ${FL('s')}/>` +
    `<rect x="-35" y="-25" width="70" height="42" rx="3" fill="#0a0c10" stroke="${col('s')}" stroke-width="1.5"/>` +
    (o.err ? `<line x1="-30" y1="0" x2="30" y2="0" stroke="${col('r')}" stroke-width="2"/><text x="0" y="-8" font-size="11" text-anchor="middle" fill="${col('r')}" font-weight="800">STOP</text>`
      : `<polyline points="-30,0 -14,0 -9,-14 -4,12 1,-6 5,0 30,0" fill="none" stroke="${col('a')}" stroke-width="2" stroke-linejoin="round"/>`) +
    `<path d="M-14 24 L-18 34 L18 34 L14 24" ${FL('s', 0.2, 2)}/>`, x, y, o, 52);
  // a tiny chip with copper legs and a gold light: "there's a computer in here"
  const chipBadge = (x, y) => [-6, 0, 6].map(d => line(x - 14, y + d, x - 10, y + d, 'cu', { sw: 2 }) + line(x + 10, y + d, x + 14, y + d, 'cu', { sw: 2 })).join('') +
    R_(x - 10, y - 10, 20, 20, 's', 0.9, { rx: 3, sw: 0 }) + dot(x, y, 3.5, 'a');
  const fileBox = (x, y, w, h, label, c = 'ex', o = {}) => PA(`M${x} ${y} H${x + w - 14} L${x + w} ${y + 14} V${y + h} H${x} Z`, c, { fill: c, fo: 0.12, sw: 2 }) +
    PA(`M${x + w - 14} ${y} V${y + 14} H${x + w}`, c, { sw: 1.6 }) + t(x + w / 2, y + h / 2 + 5, label, { a: 'middle', s: o.s || 14, m: o.m, c: o.lc || c, w: 600 });
  const padlock = (x, y, o = {}) => icon(`<path d="M-11 -4 V-14 Q-11 -26 0 -26 Q11 -26 11 -14 V-4" fill="none" stroke="${col('s')}" stroke-width="3.5"/>` +
    `<rect x="-17" y="-5" width="34" height="27" rx="4" ${FL('s', 0.5)}/><circle cx="0" cy="7" r="3.5" fill="#0a0c10"/>`, x, y, o, 38);
  const bug = (x, y, o = {}) => icon(`<ellipse cx="0" cy="2" rx="12" ry="16" ${FL('r', 0.3)}/><circle cx="0" cy="-17" r="6" ${FL('r', 0.5, 2)}/>` +
    [-8, 1, 10].map(d => `<line x1="-12" y1="${d}" x2="-21" y2="${d - 4}" stroke="${col('r')}" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="${d}" x2="21" y2="${d - 4}" stroke="${col('r')}" stroke-width="2" stroke-linecap="round"/>`).join('') +
    `<line x1="0" y1="-12" x2="0" y2="18" stroke="${col('r')}" stroke-width="1.5"/>`, x, y, o, 36);
  const house = (x, y, o = {}) => icon(`<path d="M-20 -2 L0 -20 L20 -2 L20 18 L-20 18 Z" ${FL(o.c || 'p', 0.12, 2)}/><rect x="-5" y="6" width="10" height="12" fill="${col(o.c || 'p')}" fill-opacity=".4"/>` +
    (o.cross ? `<path d="M0 -8 V4 M-6 -2 H6" stroke="${col('r')}" stroke-width="3" stroke-linecap="round"/>` : ''), x, y, o, 34);
  const plane = (x, y, o = {}) => icon(`<path d="M-30 0 Q-30 -5 -22 -5 L22 -5 Q32 -5 34 0 Q32 5 22 5 L-22 5 Q-30 5 -30 0 Z M-4 -5 L-14 -24 L-6 -24 L10 -5 Z M-4 5 L-14 24 L-6 24 L10 5 Z M-26 -5 L-32 -15 L-26 -15 L-18 -5 Z" ${FL('p', 0.16, 2)}/>`, x, y, o, 34);
  const paper = (x, y, o = {}) => icon([0, 1, 2, 3].map(i => `<rect x="${-14 + i * 3}" y="${-18 - i * 5}" width="28" height="34" rx="2" ${FL('p', 0.1, 1.6)} fill="#16181d" fill-opacity="1"/>`).join('') +
    [0, 1, 2].map(i => `<line x1="-2" y1="${-26 + i * 7}" x2="16" y2="${-26 + i * 7}" stroke="${col('d')}" stroke-width="1.4"/>`).join(''), x, y, o, 34);
  const volcano = (x, y, o = {}) => icon(`<path d="M-46 22 L-14 -16 L-6 -10 L6 -10 L14 -16 L46 22 Z" ${FL('s', 0.16)}/>` +
    `<path d="M-4 -16 q-6 -6 0 -12 q6 -6 0 -12 M6 -18 q-5 -5 0 -10 q5 -5 0 -10" fill="none" stroke="${col('d')}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M-6 -10 Q0 -4 6 -10" fill="none" stroke="${col('r')}" stroke-width="2.5"/>` +
    `<rect x="-5" y="-6" width="10" height="7" rx="1.5" fill="${col('a')}"/>`, x, y, o, 38);
  const crystal = (x, y, o = {}) => icon(`<circle cx="0" cy="-8" r="34" fill="${col('a')}" fill-opacity=".08"/><circle cx="0" cy="-8" r="24" ${FL('a', 0.16)}/>` +
    `<path d="M-10 -18 Q-6 -26 4 -26" fill="none" stroke="${col('i')}" stroke-width="2" stroke-linecap="round" opacity=".7"/>` +
    `<path d="M-18 16 L18 16 L22 26 L-22 26 Z" ${FL('s', 0.3, 2)}/>`, x, y, o, 44);
  const flag = (x, y, o = {}) => icon(`<line x1="0" y1="22" x2="0" y2="-24" stroke="${col('p')}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M0 -24 L28 -15 L0 -6 Z" ${FL('a', 0.5, 2)}/>`, x, y, o, 38);
  const gift = (x, y, o = {}) => icon(`<rect x="-26" y="-6" width="52" height="34" rx="3" ${FL('a', 0.14)}/><line x1="0" y1="-6" x2="0" y2="28" stroke="${col('a')}" stroke-width="3"/>` +
    (o.open ? '' : `<rect x="-30" y="-18" width="60" height="12" rx="3" ${FL('a', 0.3)}/><path d="M0 -18 Q-14 -32 -12 -20 M0 -18 Q14 -32 12 -20" fill="none" stroke="${col('a')}" stroke-width="2.5"/>`), x, y, o, 44);
  const lid = (x, y) => g(`<rect x="-30" y="-6" width="60" height="12" rx="3" ${FL('a', 0.3)}/>`, { x, y });
  const tag = (x, y, o = {}) => icon(`<path d="M-30 -14 L18 -14 L32 0 L18 14 L-30 14 Z" ${FL('p', 0.12, 2)}/><circle cx="20" cy="0" r="3" fill="${col('p')}"/>` +
    `<text x="-6" y="6" font-size="17" text-anchor="middle" fill="${col('r')}" font-weight="800">$$$</text>`, x, y, o, 34);
  const drop = (x, y, o = {}) => icon(`<path d="M0 -20 Q14 0 12 8 Q10 20 0 20 Q-10 20 -12 8 Q-14 0 0 -20 Z" ${FL('ex', 0.2, 2)}/>`, x, y, o, 34);
  const thermo = (x, y, o = {}) => icon(`<rect x="-5" y="-22" width="10" height="32" rx="5" ${FL('p', 0.1, 2)}/><circle cx="0" cy="14" r="8" ${FL('r', 0.5, 2)}/><line x1="0" y1="10" x2="0" y2="-10" stroke="${col('r')}" stroke-width="3.5" stroke-linecap="round"/>`, x, y, o, 34);
  const rocket = (x, y, o = {}) => icon(`<path d="M0 -24 Q10 -14 10 4 L10 14 L-10 14 L-10 4 Q-10 -14 0 -24 Z" ${FL('p', 0.14, 2)}/><path d="M-10 4 L-18 18 L-10 14 M10 4 L18 18 L10 14" ${FL('p', 0.2, 2)}/>` +
    `<circle cx="0" cy="-4" r="4" fill="${col('ex')}"/><path d="M-5 16 L0 26 L5 16" fill="${col('a')}" stroke="none"/>`, x, y, o, 34);
  const stopwatch = (x, y, o = {}) => icon(`<circle cx="0" cy="4" r="24" ${FL('a', 0.1)}/><rect x="-5" y="-28" width="10" height="6" rx="2" fill="${col('a')}"/>` +
    `<line x1="0" y1="4" x2="0" y2="-12" stroke="${col('a')}" stroke-width="2.5" stroke-linecap="round"/>`, x, y, o, 42);
  const remote = (x, y, o = {}) => icon(`<rect x="-9" y="-24" width="18" height="48" rx="6" ${FL('s', 0.2, 2)}/><circle cx="0" cy="-14" r="3" fill="${col('r')}"/>` +
    [-4, 4, 12].map(yy => `<circle cx="-3" cy="${yy}" r="2" fill="${col('s')}"/><circle cx="3" cy="${yy}" r="2" fill="${col('s')}"/>`).join(''), x, y, o, 38);
  const tv = (x, y, o = {}) => icon(`<rect x="-34" y="-24" width="68" height="42" rx="4" ${FL('s', 0.14)}/><rect x="-28" y="-18" width="56" height="30" rx="2" fill="${col('ex')}" fill-opacity=".15"/><path d="M-10 18 L-14 26 L14 26 L10 18" fill="none" stroke="${col('s')}" stroke-width="2"/>`, x, y, o, 42);
  const factory = (x, y, o = {}) => icon(`<path d="M-40 22 L-40 -8 L-22 4 L-22 -8 L-4 4 L-4 -8 L14 4 L14 -26 L28 -26 L28 22 Z" ${FL('s', 0.14)}/>` +
    [-30, -14, 2].map(xx => `<rect x="${xx}" y="10" width="8" height="7" fill="${col('a')}" fill-opacity=".7"/>`).join(''), x, y, o, 40);
  const probe = (x, y) => R_(x - 26, y - 15, 52, 30, 's', 0.9, { rx: 6, sw: 0 }) + R_(x - 26, y - 15, 52, 30, 'pf', 0.25, { rx: 6, sw: 2 }) + dot(x + 15, y - 6, 3, 'g');
  // a maker board: slate, two copper header rows, a USB socket
  const maker = (x, y, w, h, o = {}) => R_(x, y, w, h, 's', 0.14, { rx: 8, sw: 2.5 }) +
    Array.from({ length: Math.floor((w - 40) / 14) }, (_, i) => R_(x + 24 + i * 14, y + 8, 8, 8, 'cu', 0.9, { rx: 1, sw: 0 }) + R_(x + 24 + i * 14, y + h - 16, 8, 8, 'cu', 0.9, { rx: 1, sw: 0 })).join('') +
    R_(x - 8, y + h / 2 - 12, 18, 24, 's', 0.5, { rx: 2, sw: 1.5 }) + R_(x + w / 2 - 22, y + h / 2 - 18, 44, 36, 's', 0.5, { rx: 3, sw: 1.5 }) +
    (o.l ? t(x + w / 2, y + h + 22, o.l, { a: 'middle', s: 14, c: 'd', w: 600 }) : '');
  // a small puzzle: 2 × 2 pieces with tabs (local units, 200 px square); o.forced cracks it
  const puzzle = (o = {}) => {
    const C = o.cols || ['ex', 'pf', 's', 'ex'], P_ = [[0, 0], [100, 0], [0, 100], [100, 100]];
    let s = P_.map(([px, py], i) => `<rect x="${px + 2}" y="${py + 2}" width="96" height="96" rx="4" ${FL(C[i], 0.22, 2)}/>`).join('');
    s += `<circle cx="100" cy="50" r="13" ${FL(C[0], 0.5, 2)}/><circle cx="50" cy="100" r="13" ${FL(C[2], 0.5, 2)}/><circle cx="150" cy="100" r="13" ${FL(C[1], 0.5, 2)}/><circle cx="100" cy="150" r="13" ${FL(C[3], 0.5, 2)}/>`;
    if (o.pic) s += `<circle cx="150" cy="50" r="18" fill="${col('a')}" fill-opacity=".55"/><path d="M8 190 L70 120 L110 160 L140 130 L192 190 Z" fill="${col('g')}" fill-opacity=".35"/>`;
    return s;
  };

  /* resource gauges */
  const dialArc = (cx, cy, r, u0, u1, c, sw) => {
    const P_ = u => { const a = (225 - 270 * u) * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
    const [x0, y0] = P_(u0), [x1, y1] = P_(Math.min(u1, 0.999));
    return `<path d="M${n1(x0)} ${n1(y0)} A${r} ${r} 0 ${270 * (u1 - u0) > 180 ? 1 : 0} 1 ${n1(x1)} ${n1(y1)}" fill="none" stroke="${col(c)}" stroke-width="${sw}" stroke-linecap="round"/>`;
  };
  const dialPt = (cx, cy, r, u) => { const a = (225 - 270 * u) * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
  // dial(cx, cy, r, lvl, o): a gauge 0 … 1; o: ghost (an earlier level, dashed needle), cap (a red limit tick)
  const dial = (cx, cy, r, lvl, o = {}) => {
    const [nx, ny] = dialPt(cx, cy, r * 0.78, lvl);
    let s = C_(cx, cy, r + 9, 's', 0.06, { sw: 1.5 }) + dialArc(cx, cy, r, 0, 1, 'k', 7) + (lvl > 0 ? dialArc(cx, cy, r, 0, lvl, o.c || 'a', 7) : '');
    if (o.ghost != null) { const [gx, gy] = dialPt(cx, cy, r * 0.78, o.ghost); s += line(cx, cy, gx, gy, 'd', { sw: 2.5, dash: 1 }); }
    if (o.cap) { const [a1, b1] = dialPt(cx, cy, r - 9, 1), [a2, b2] = dialPt(cx, cy, r + 11, 1); s += line(a1, b1, a2, b2, 'r', { sw: 4 }); }
    return s + line(cx, cy, nx, ny, 'i', { sw: 3 }) + dot(cx, cy, 5, 'i');
  };
  // tank(x, y, w, h, lvl, c, o): a fill bar from the bottom; o: ghost (dashed earlier level), cap (red limit line at the top)
  const tank = (x, y, w, h, lvl, c, o = {}) => {
    const fh = (h - 8) * lvl;
    let s = R_(x, y, w, h, 's', 0.04, { rx: 6, sw: 2 }) + (lvl ? R_(x + 4, y + h - 4 - fh, w - 8, fh, c, 0.42, { rx: 3, sw: 0 }) : '');
    if (o.ghost != null) { const gy = y + h - 4 - (h - 8) * o.ghost; s += line(x - 6, gy, x + w + 6, gy, 'd', { sw: 2, dash: 1 }); }
    if (o.cap) s += line(x - 10, y, x + w + 10, y, 'r', { sw: 4 });
    return s;
  };
  const vbat = (x, y, w, h, lvl, o = {}) => {
    const fh = (h - 8) * lvl, c = lvl < 0.25 ? 'r' : 'g';
    let s = R_(x + w / 2 - 11, y - 9, 22, 9, 'g', 0.5, { rx: 2, sw: 0 }) + R_(x, y, w, h, 'g', 0.05, { rx: 6, sw: 2 }) + (lvl ? R_(x + 4, y + h - 4 - fh, w - 8, fh, c, 0.45, { rx: 3, sw: 0 }) : '');
    if (o.ghost != null) { const gy = y + h - 4 - (h - 8) * o.ghost; s += line(x - 6, gy, x + w + 6, gy, 'd', { sw: 2, dash: 1 }); }
    if (o.cap) s += line(x - 10, y - 10, x + w + 10, y - 10, 'r', { sw: 4 });
    return s;
  };
  // peripheral blocks: slate boxes with a copper pin stub each; o.miss adds a dashed red empty slot
  const pblocks = (x, y, names, o = {}) => names.map((nm, i) => {
    const yy = y + i * 40;
    return R_(x - 10, yy + 12, 10, 6, 'cu', 0.9, { rx: 1, sw: 0 }) + box(x, yy, o.w || 96, 30, 's', { l: nm, ls: 14, lm: 1, fo: 0.16, rx: 5 });
  }).join('') + (o.miss ? box(x, y + names.length * 40, o.w || 96, 30, 'r', { l: o.miss, ls: 14, lm: 1, fo: 0.04, rx: 5, dash: 1 }) : '');
  // the five gauges in a row, local units: columns at 0, 150, 300, 450, 600; titles at y 0, graphics y 20–180, notes at 200.
  // L: { ram, fl, cyc, pow } levels; o: f [step per gauge], cap, notitle
  const GX = [0, 150, 300, 450, 600];
  const gauges = (L, o = {}) => {
    const T = (x, s) => o.notitle ? '' : t(x, 0, s, { a: 'middle', s: 19, w: 700 });
    const N = (x, s) => o.notitle ? '' : t(x, 206, s, { a: 'middle', s: 14, c: 'd' });
    const parts = [
      T(0, 'RAM') + tank(-28, 22, 56, 160, L.ram, 'ex', { cap: o.cap }) + N(0, 'memory'),
      T(150, 'code space') + tank(122, 22, 56, 160, L.fl, 'ex', { cap: o.cap }) + N(150, 'ROM or flash'),
      T(300, 'cycles') + dial(300, 104, 50, L.cyc, { cap: o.cap }) + N(300, 'speed'),
      T(450, 'power') + vbat(424, 34, 52, 148, L.pow, { cap: o.cap }) + N(450, 'battery life'),
      T(600, 'peripherals') + pblocks(560, 46, o.notitle ? ['', '', ''] : ['timer', 'ADC', 'GPIO']) + (o.cap ? line(540, 36, 666, 36, 'r', { sw: 4 }) : '') + N(600, 'built into the chip'),
    ];
    return parts.map((p, i) => o.f ? frag(o.f[i], p) : p).join('');
  };

  /* the computer-and-target diagram (shared by the build frame and the debug frame) */
  const DG = (o = {}) => {
    const f = o.f || {}, B = o.dimBuild ? 0.32 : 1, FR = (k, s) => f[k] ? frag(f[k], s) : s;
    const build =
      FR('src', fileBox(48, 114, 104, 46, 'source.c', 'ex', { m: 1 })) +
      FR('cc', arr(154, 137, 190, 137, 'd') + box(192, 114, 252, 46, 'p', { l: 'cross-compiler and linker', ls: 15, fo: 0.06 })) +
      FR('img', arr(318, 160, 318, 190, 'd') + fileBox(192, 192, 252, 46, 'image for the processor', 'ex', { s: 15 })) +
      FR('load', arr(446, 215, 626, 215, 'cu', { sw: 5, h: 14 }) + t(536, 188, 'load code\nto processor', { a: 'middle', s: 13, c: 'cu', w: 700 }) +
        box(630, 188, 300, 54, 's', { l: 'code space', ls: 17, fo: 0.2 }));
    const dbg = o.dbg ? (
      frag(o.dbg[0], box(48, 268, 232, 112, 'p', { fo: 0.06 }) + t(62, 292, 'cross-debugger', { s: 16, w: 700 }) +
        t(62, 316, '· stop and step through code\n· look at variables\n· reset the processor', { s: 13, c: 'd', lh: 1.55 }) +
        arr(300, 320, 626, 320, 'pf', { sw: 5, h: 14 }) + arr(606, 320, 282, 320, 'pf', { sw: 5, h: 14 }) +
        t(536, 282, 'debug interface\n(JTAG or SWD)', { a: 'middle', s: 13, c: 'pf', w: 700 }) +
        box(630, 272, 300, 100, 's', { fo: 0.2 }) + t(780, 306, 'hardware support for debugging', { a: 'middle', s: 15, w: 700, c: 'p' }) +
        pill(712, 324, 'limited resources', 's', { s: 13, h: 26 })) +
      frag(o.dbg[1], probe(536, 320) + t(536, 354, 'debug probe', { a: 'middle', s: 14, c: 'pf', w: 700 }) +
        t(536, 372, 'programmer · ICE\nJTAG adapter', { a: 'middle', s: 13, c: 'd' })) +
      frag(o.dbg[2], box(48, 408, 232, 50, 'p', { l: 'serial port terminal', ls: 15, fo: 0.06 }) +
        box(630, 400, 300, 62, 's', { fo: 0.2 }) + t(780, 426, 'running software outputs\ndebug messages', { a: 'middle', s: 14, w: 600, c: 'p' }) +
        arr(626, 433, 284, 433, 'a', { sw: 3.5, h: 12 }) + t(536, 423, 'serial', { a: 'middle', s: 14, c: 'a', w: 700 }))) : '';
    return box(28, 76, 444, 410, 'p', { fo: 0.025, rx: 14, sw: 1.5 }) + t(46, 100, 'your computer', { s: 15, w: 700, c: 'p' }) +
      mcu(600, 120, { w: 360, h: 358, l: '', pins: { b: 10 }, len: 12 }) + t(780, 150, 'embedded processor', { a: 'middle', s: 16, w: 700, c: 'p' }) +
      g(build, { op: B }) + dbg;
  };

  /* the small loop (the video's own illustration) */
  const LOOP = ['for (;;) {', '    value = read_sensor();', '    update_display(value);', '}'];
  const LOOPP = ['for (;;) {', '    value = read_sensor();', '    printf("value %d\\n", value);', '    update_display(value);', '}'];
  // a STOP tile over a code line
  const stopTile = (x, y, w = 190) => opq(x, y, w, 26, 5) + box(x, y, w, 26, 'rd', { fo: 0.3, rx: 5, l: 'STOP  (stop here)', ls: 14, lm: 1, lc: 'i' });

  /* pulse trains for the timing frame: four pulses, each high for share hw of a period */
  const pulses = hw => { const L = []; for (let k = 0; k < 4; k++) { L.push([0.04 + k * 0.24, 1], [0.04 + k * 0.24 + hw, 0]); } return [[0, 0], ...L]; };

  /* ============ S0 · Cold open ============ */
  const IX = [100, 250, 400, 550, 700, 850], IY = 160;
  const ICONS = [microwave, car, phone, whale, satellite, monitor], INAME = ['microwave', 'car', 'phone', 'whale tag', 'satellite', 'heart monitor'];
  add({ s: 0, ti: 'Is any of these a computer?', b: '1.1',
    tech: 'Six flat icons in a row: microwave, car, phone, a whale with a tag on its back, satellite, heart monitor (local icons; the kit phone). Step 1: a tiny slate chip with copper legs and a gold light appears on each one. Step 2: a slider "how embedded?" (not embedded … embedded); bottom-left a person with a server icon says "A phone? Embedded." and the phone marker sits near the embedded end. Step 3: bottom-right a person with an 8-bit chip says "It runs an OS. Not very embedded."; the phone marker fades and reappears near the other end. Step 4: "Two programmers, two answers. Look at the job instead."',
    mo: ['Six things that run software.', 'A chip inside each one.', 'A server developer: a phone is embedded.', 'An 8-bit programmer: it has an OS, so not really.', 'Look at the job instead.'],
    vo: "A microwave. A car. A phone. A tag on the back of a whale. A satellite. A heart monitor. {s1} Every one of these runs software on a small chip inside. But is any of them a computer? {s2} Ask a programmer who writes server code, and even a phone counts as embedded. {s3} Ask someone who writes code for tiny eight-bit chips, and a phone has an operating system, so it hardly seems embedded at all. {s4} Two programmers, two answers. So skip the technology, and look at the job.",
    why: 'Opens on familiar objects and shows that "embedded" depends on who you ask.',
    svg: () => {
      let s = hd('Which of these is a computer?');
      ICONS.forEach((f, i) => { s += f(IX[i], IY, { l: INAME[i] }); });
      s += frag(1, IX.map(x => chipBadge(x + 34, IY + 24)).join(''));
      const SY = 330;
      s += frag(2, t(500, 296, 'how embedded?', { a: 'middle', s: 17, w: 700, it: 1 }) + line(200, SY, 800, SY, 'd', { sw: 3 }) +
        [200, 350, 500, 650, 800].map(x => line(x, SY - 6, x, SY + 6, 'd', { sw: 2 })).join('') +
        t(200, SY + 30, 'not embedded', { a: 'middle', s: 14, c: 'd' }) + t(800, SY + 30, 'embedded', { a: 'middle', s: 14, c: 'd' }) +
        fragOut(3, phone(712, SY - 2, { k: 0.5 }) + arr(250, 420, 690, SY + 14, 'ex', { dash: 1, sw: 2 })) +
        person(90, 440, { k: 0.8 }) + server(160, 452, { k: 0.5 }) + t(200, 436, '“A phone? Embedded.”', { s: 18, w: 700, c: 'ex' }) + cap(200, 460, 'a server developer', { s: 14 }));
      s += frag(3, phone(292, SY - 2, { k: 0.5 }) + arr(740, 420, 312, SY + 14, 'sp', { dash: 1, sw: 2 }) +
        person(910, 440, { k: 0.8 }) + mcu(818, 432, { w: 44, h: 36, l: '8', ls: 14, pins: { l: 2, r: 2 }, pitch: 14, len: 6 }) +
        t(800, 436, '“It runs an OS. Not very embedded.”', { a: 'end', s: 18, w: 700, c: 'sp' }) + cap(800, 460, 'an 8-bit programmer', { a: 'end', s: 14 }));
      s += frag(4, t(500, 528, 'Two programmers, two answers. Look at the job instead.', { a: 'middle', s: 21, w: 700, c: 'a' }));
      return s;
    } });

  add({ s: 0, ti: 'Purpose-built', b: '1.1',
    tech: 'The definition, centred, word for word, "purpose-built" in blue. Step 1: the six icons gather in a small row above it. Step 2: the title band: Made for One Job · Purpose-Built · video 1 of 11.',
    mo: ['The definition.', 'The icons gather round it.', 'Title: Made for One Job · video 1 of 11.'],
    vo: "Here's a definition that skips the haggling over technology. An embedded system is a computerized system that is purpose-built for its application. {s1} The microwave, the whale tag, the heart monitor: each one is built around a single job. {s2} That one idea, purpose-built, explains almost everything that makes this kind of software hard to write. Let's see how.",
    why: 'States the definition the whole video hangs on, and names the video.',
    svg: () => {
      const xs = [220, 332, 444, 556, 668, 780];
      return t(500, 236, '“An embedded system is a computerized system', { a: 'middle', s: 30, w: 600 }) +
        t(500, 278, 'that is {ex|purpose-built} for its application.”', { a: 'middle', s: 30, w: 600 }) +
        frag(1, ICONS.map((f, i) => f(xs[i], 140, { k: 0.62 })).join('')) +
        frag(2, R_(0, 352, 1000, 130, BG, 0.97, { rx: 0, sw: 0 }) + t(500, 424, 'Made for One Job', { a: 'middle', s: 56, w: 800 }) +
          t(500, 460, 'Purpose-Built · video 1 of 11', { a: 'middle', s: 18, c: 'd' }));
    } });

  /* ============ S1 · Narrow job, tight limits ============ */
  add({ s: 1, ti: 'The hardware is cut to fit', b: '1.2',
    tech: 'The board: a slate MCU centre top with copper pins. Three gauges grow out of it, one per step, each joined to the chip by a dim line: (1) a clock dial turned down, with a battery: "slower, to save battery"; (2) a short RAM bar with a coin: "less memory, cheaper to build"; (3) a row of peripheral blocks with two dashed empty slots: "only certain speeds, only some peripherals".',
    mo: ['A purpose-built board.', 'A slower clock, to save battery.', 'Less memory, cheaper to build.', 'Only some speeds, only some peripherals.'],
    vo: "Start with the hardware. A purpose-built system has a narrower job than a general-purpose computer, so there's less support for anything outside that job. {s1} The processor might run slower, to save battery. {s2} It might have less memory, because memory costs money on every unit. {s3} And processors only come in certain speeds, with certain peripherals. You pick the one that fits, and live with what it leaves out.",
    why: 'Hardware limits come straight from the narrow job.',
    svg: () => {
      const MX = 390, MY = 92, MO = { w: 220, h: 110, l: 'MCU', sub: 'purpose-built', pins: { l: 3, r: 3, b: 5 }, len: 12 };
      const CY = 300;
      return hd('A narrow job: tight hardware') + mcu(MX, MY, MO) +
        frag(1, line(430, 216, 180, 262, 'k', { sw: 2 }) + dial(180, CY + 40, 56, 0.3, { ghost: 0.85 }) + battery(254, CY + 22) +
          t(180, 430, 'slower,', { a: 'middle', s: 18, w: 700, c: 'a' }) + t(180, 454, 'to save battery', { a: 'middle', s: 16, c: 'p' })) +
        frag(2, line(500, 216, 500, 262, 'k', { sw: 2 }) + t(500, 284, 'RAM', { a: 'middle', s: 16, w: 700 }) +
          R_(410, 300, 180, 40, 's', 0.04, { rx: 6 }) + R_(414, 304, 48, 32, 'ex', 0.45, { rx: 3, sw: 0 }) + line(590, 290, 590, 350, 'd', { sw: 1.5, dash: 1 }) +
          C_(500, 374, 16, 'p', 0.12) + t(500, 380, '$', { a: 'middle', s: 17, w: 800, c: 'p' }) +
          t(500, 430, 'less memory,', { a: 'middle', s: 18, w: 700, c: 'ex' }) + t(500, 454, 'cheaper to build', { a: 'middle', s: 16, c: 'p' })) +
        frag(3, line(570, 216, 800, 262, 'k', { sw: 2 }) + pblocks(712, 270, ['timer', 'GPIO']) +
          box(814, 270, 96, 30, 'd', { dash: 1, fo: 0, rx: 5 }) + box(814, 310, 96, 30, 'd', { dash: 1, fo: 0, rx: 5 }) +
          t(810, 430, 'only certain speeds,', { a: 'middle', s: 18, w: 700, c: 'p' }) + t(810, 454, 'only some peripherals', { a: 'middle', s: 16, c: 'p' })) +
        frag(3, t(500, 524, 'Drop what the job doesn’t need, and the hardware shows it.', { a: 'middle', s: 19, w: 700, c: 'a' }));
    } });

  add({ s: 1, ti: 'The software has limits too', b: '1.2',
    tech: 'Four cards build left to right: deterministic (three identical gold pulse trains), real-time (a rose event arrow, a gold deadline band, the response tick inside it), fault-tolerant (satellite and whale icons; three modules, one red ✗, the other two dimmed but running), fail loudly (the heart monitor stopped with a red STOP on its screen). Step 5: a strip: slate "hardware" left, blue "application" right, a gold dashed gap between labelled "the piece between".',
    mo: ['Software constraints.', 'Deterministic.', 'Real-time.', 'Fault-tolerant.', 'Fail loudly.', 'The interesting part: the piece between.'],
    vo: "The software has constraints too. {s1} It may have to be deterministic: exactly the same, every time. {s2} Or real-time: always reacting to an event fast enough. {s3} It may have to be fault-tolerant. A satellite or a whale tag can't be serviced, so when one part fails, the rest keeps going, degrading gracefully. {s4} Or the opposite: stop at the first sign of trouble, and say so clearly. A heart monitor should never fail quietly. {s5} None of this makes the field backward. It solves different problems, and the most interesting work sits between the hardware and the application.",
    why: 'Four software properties, each tied to the job that needs it.',
    svg: () => {
      const CX = [40, 274, 508, 742], W = 218, Y = 88, H = 290;
      const card = (i, c, title, sub) => box(CX[i], Y, W, H, c, { fo: 0.05, rx: 10 }) + t(CX[i] + W / 2, Y + 30, title, { a: 'middle', s: 19, w: 700, c }) +
        t(CX[i] + W / 2, Y + H - 18, sub, { a: 'middle', s: 14, c: 'p' });
      const x0 = CX[0] + 18, x1 = CX[1], x2 = CX[2], x3 = CX[3];
      return hd('A narrow job: strict software') +
        frag(1, card(0, 'a', 'deterministic', 'the same, every time') +
          [0, 1, 2].map(k => wave(x0, Y + 64 + k * 62, W - 36, 34, '0110011001100', { sw: 2.2 })).join('')) +
        frag(2, card(1, 'rd', 'real-time', 'always fast enough') +
          R_(x1 + 104, Y + 70, 70, 150, 'a', 0.14, { rx: 3, sw: 1.5 }) + t(x1 + 139, Y + 238, 'deadline', { a: 'middle', s: 13, c: 'a', w: 700 }) +
          arr(x1 + 40, Y + 60, x1 + 40, Y + 140, 'rd', { sw: 3 }) + t(x1 + 40, Y + 162, 'event', { a: 'middle', s: 13, c: 'rd', w: 700 }) +
          line(x1 + 22, Y + 200, x1 + 196, Y + 200, 'd', { sw: 1.5 }) + arr(x1 + 40, Y + 120, x1 + 136, Y + 120, 'p', { dash: 1, sw: 2 }) + check(x1 + 152, Y + 128, 'g', 24)) +
        frag(3, card(2, 's', 'fault-tolerant', 'keeps going, degraded') +
          satellite(x2 + 60, Y + 76, { k: 0.62 }) + whale(x2 + 156, Y + 80, { k: 0.62 }) +
          mod(x2 + 18, Y + 128, 56, 40, '', { c: 'app' }) + mod(x2 + 81, Y + 128, 56, 40, '', { c: 'app', fo: 0.05 }) + mod(x2 + 144, Y + 128, 56, 40, '', { c: 'app', fo: 0.05 }) +
          cross(x2 + 46, Y + 157, 'r', 24) + t(x2 + 140, Y + 196, 'the rest keep running', { a: 'middle', s: 13, c: 'd' }) +
          t(x2 + W / 2, Y + 224, 'graceful degradation', { a: 'middle', s: 14, c: 'g', w: 700 })) +
        frag(4, card(3, 'r', 'fail loudly', 'stops, and says so') + monitor(x3 + W / 2, Y + 126, { k: 1.3, err: 1 }) +
          t(x3 + W / 2, Y + 222, 'never fail quietly', { a: 'middle', s: 14, c: 'r', w: 700 })) +
        frag(5, box(40, 418, 300, 54, 's', { l: 'hardware', ls: 18, fo: 0.2 }) + box(660, 418, 300, 54, 'ex', { l: 'application', ls: 18, fo: 0.14 }) +
          R_(352, 418, 296, 54, 'a', 0.1, { rx: 10, dash: 1 }) + t(500, 451, 'the piece between', { a: 'middle', s: 19, w: 700, c: 'a' }) +
          t(500, 512, 'That gap is where the interesting work is.', { a: 'middle', s: 18, c: 'p' }));
    } });

  /* ============ S2 · Built here, runs there ============ */
  add({ s: 2, ti: 'A cross-compiler', b: '1.3',
    tech: 'The top half of the computer-and-target diagram, drawn fresh: left a paper-outlined panel "your computer", right a slate chip "embedded processor" with copper pins along the bottom. Steps: (1) a blue file source.c; (2) an arrow into "cross-compiler and linker"; (3) a down arrow to the file "image for the processor"; (4) a thick copper arrow "load code to processor" into a "code space" box in the chip; (5) in the empty lower half of the left panel, the laptop\'s own CPU with a grey ✗ over "run image", and the caption "Built here. Runs there."',
    mo: ['Your computer, and the target.', 'source.c', 'A cross-compiler and linker.', 'An image for the processor.', 'Loaded into code space.', 'Built here, runs there.'],
    vo: "Here's the first odd thing about building one. {s1} You write source.c on your computer, {s2} and a cross-compiler and linker build it {s3} into an image for the target processor. {s4} Then you load that image across, into the target's code space. {s5} Your own computer can't run that image: it's built here, and runs there. Vendors usually sell a cross-compiler or list the ones that work, and many larger processors use GNU tools such as GCC.",
    why: 'The first half of the build-and-debug picture: compile on one machine, run on another.',
    svg: () => hd('Built here, runs there') + DG({ f: { src: 1, cc: 2, img: 3, load: 4 } }) +
      frag(5, ic(70, 300, 110, 70, 'CPU', { pins: { l: 2, r: 2 }, sub: 'your laptop’s' }) + pill(214, 320, 'run image  ▶', 'd', { s: 14 }) + cross(356, 344, 'd', 30) +
        t(250, 430, 'Built here. Runs there.', { a: 'middle', s: 22, w: 800, c: 'a' })) });

  const TAB = (x, y, w, h, label, c, o = {}) => PA(`M${x} ${y + 26} V${y + 8} Q${x} ${y} ${x + 8} ${y} H${x + 70} Q${x + 78} ${y} ${x + 80} ${y + 8} L${x + 84} ${y + 26}`, c, { fill: c, fo: 0.18, sw: 2, op: o.op }) +
    R_(x, y + 26, w, h - 26, c, 0.06, { rx: 8, op: o.op }) + t(x + 40, y + 20, label, { a: 'middle', s: 16, m: 1, w: 700, c, op: o.op }) +
    [0, 1, 2, 3, 4].map(k => R_(x + 20 + (k % 2) * 24, y + 50 + k * 22, w - 60 - (k % 3) * 40 - (k % 2) * 24, 8, c, 0.35, { rx: 4, sw: 0, op: o.op })).join('');
  add({ s: 2, ti: 'C, sometimes C++', b: '1.3',
    tech: 'Three code-card tabs with placeholder code bars (no real code): a large blue "C" tab, a "C++" tab, a smaller dim "others" tab. Step 1: the C++ tab. Step 2: under it three chips fade to dim grey: multiple inheritance · exceptions · templates, captioned "often missing". Step 3: the "others" tab, drawn smaller, with a gold arrow "growing". Step 4: the caption "C and C++ remain the most common."',
    mo: ['C.', 'C++.', 'Some C++ features are often missing.', 'Other languages are growing.', 'C and C++ remain the most common.'],
    vo: "Next, which language. Embedded compilers often support only C. {s1} Or C and C++. {s2} And some embedded C++ compilers implement only a subset of the language. Multiple inheritance, exceptions and templates are commonly missing. {s3} Other languages are growing in popularity, {s4} but C and C++ remain the most common. So expect C, sometimes C++, and sometimes not all of C++.",
    why: 'Sets expectations about the language without claiming anything about a particular compiler.',
    svg: () => hd('Which language?') + TAB(40, 96, 300, 250, 'C', 'ex') +
      frag(1, TAB(370, 96, 300, 250, 'C++', 'ex')) +
      frag(2, ['multiple inheritance', 'exceptions', 'templates'].map((nm, k) => pill(370 + [0, 0, 130][k], 364 + [0, 40, 40][k], nm, 'd', { s: 14, dash: 1 })).join('') +
        t(612, 400, 'often missing', { s: 16, w: 700, c: 'd', it: 1 })) +
      frag(3, TAB(720, 166, 200, 180, 'others', 'd') + arr(820, 156, 820, 106, 'a', { sw: 3 }) + t(838, 132, 'growing', { s: 15, c: 'a', w: 700 })) +
      frag(4, t(500, 500, 'C and C++ remain the most common.', { a: 'middle', s: 22, w: 700 })) });

  add({ s: 2, ti: 'The device is an object', b: '1.3',
    tech: 'Left: the plain C tab. Step 1: three blue chips drop onto it and stick: encapsulation · modularity · data abstraction, with "robust · maintainable · flexible" under the tab. Right: three scenes in dashed "larger system" frames, each with the device as one blue object box: (2) a remote control and a TV joined by a teal line; (3) a factory with a row of controllers; (4) a car with an airbag sensor. Step 5: the trade-off caption across the bottom.',
    mo: ['Plain C.', 'Encapsulation, modularity, data abstraction.', 'A remote control and a TV.', 'Controllers in a factory.', 'An airbag sensor in a car.', 'Balance the trade-offs.'],
    vo: "The language matters less than the ideas. {s1} Encapsulation, modularity and data abstraction work in nearly any language, plain C included, and they give you a design that's robust, maintainable and flexible. {s2} From outside, the whole device is itself an object in a larger system. A remote control talks to a smart TV. {s3} Controllers run a factory. {s4} An airbag sensor sits inside a car. {s5} So design inside the device the same way, but don't follow every object-oriented rule to the letter. Embedded systems get pulled in many directions, so balance the software's goals against the system's.",
    why: 'Object-oriented design is about ideas, not language; and the device itself is an object.',
    svg: () => {
      const SX = 470, SW = 490, SH = 104, ys = [90, 210, 330];
      const scene = (i, inner, label) => box(SX, ys[i], SW, SH, 'd', { fo: 0.02, dash: 1, rx: 10 }) + t(SX + 14, ys[i] + 22, label, { s: 13, c: 'd', w: 600 }) + inner;
      const obj = (x, y, w = 100, l = 'device') => box(x, y, w, 40, 'ex', { l, ls: 14, fo: 0.18, rx: 8 });
      return hd('Design in any language') + TAB(40, 96, 340, 250, 'C', 'ex') +
        frag(1, ['encapsulation', 'modularity', 'data abstraction'].map((nm, k) => opq(70, 150 + k * 50, pill.width(nm, 16), 34, 17) + pill(70, 150 + k * 50, nm, 'ex', { s: 16, fo: 0.25, h: 34 })).join('') +
          t(210, 378, 'robust · maintainable · flexible', { a: 'middle', s: 15, c: 'p' })) +
        frag(2, scene(0, remote(SX + 70, ys[0] + 60, { k: 0.8 }) + obj(SX + 104, ys[0] + 38, 110, 'the remote') + line(SX + 216, ys[0] + 58, SX + 340, ys[0] + 58, 'pf', { sw: 3 }) +
          tv(SX + 400, ys[0] + 56, { k: 0.9 }), 'a remote control and a smart TV')) +
        frag(3, scene(1, factory(SX + 60, ys[1] + 58, { k: 0.8 }) + [0, 1, 2, 3].map(k => obj(SX + 116 + k * 92, ys[1] + 40, 80, 'ctrl')).join('') +
          line(SX + 136, ys[1] + 90, SX + 432, ys[1] + 90, 'pf', { sw: 2.5 }), 'a distributed control system in a factory')) +
        frag(4, scene(2, car(SX + 74, ys[2] + 60, { k: 0.95 }) + obj(SX + 150, ys[2] + 38, 150, 'airbag sensor') +
          line(SX + 300, ys[2] + 58, SX + 360, ys[2] + 58, 'pf', { sw: 3 }) + box(SX + 362, ys[2] + 38, 100, 40, 's', { l: 'the car', ls: 14, fo: 0.12, rx: 8 }), 'an airbag sensor in a car')) +
        frag(5, t(500, 478, 'Design inside the device the same way,', { a: 'middle', s: 19, w: 700 }) +
          t(500, 506, 'but balance software goals against system goals.', { a: 'middle', s: 19, w: 700, c: 'a' }));
    } });

  /* ============ S3 · Debugging across a wire ============ */
  add({ s: 3, ti: 'Debugged across a wire', b: '1.4',
    tech: 'The same two panels, the build path dimmed. Step 1: a "cross-debugger" box (stop and step through code · look at variables · reset the processor); a thick teal two-way arrow "debug interface (JTAG or SWD)" to "hardware support for debugging" in the chip, tagged "limited resources". Step 2: a small slate-and-teal probe sits on the arrow: "debug probe", its other names in grey under it (programmer · ICE · JTAG adapter). Step 3: "running software outputs debug messages" in the chip; a gold one-way "serial" arrow to a "serial port terminal" box. Step 4: a strip across the bottom: on a desktop, one machine builds, runs and debugs; here, two machines and a wire.',
    mo: ['The build path, dimmed.', 'A cross-debugger, over a debug interface.', 'The debug probe, by its many names.', 'Debug messages over serial.', 'Desktop: one machine. Here: two and a wire.'],
    vo: "Debugging is split across machines too. {s1} A cross-debugger on your computer can stop the code, step through it, show variables and reset the processor. It talks to the target over a debug interface, often called JTAG whether or not it is that standard, or SWD. On the chip, that takes hardware support, which costs resources, so some processors offer only part of it. {s2} The box on the wire is the debug probe, also called a programmer, an in-circuit emulator, or a JTAG adapter. It's specific to a processor family, so last project's probe may not work on this one. {s3} Many systems also print debug messages out of a spare serial port, to a terminal on your computer. {s4} On a desktop, all this is one machine. Here, code is built on one machine, runs on another, and is debugged across a wire.",
    why: 'The second half of the picture: what it takes to look inside a running target.',
    svg: () => hd('Debugged across a wire') + DG({ dimBuild: 1, dbg: [1, 2, 3] }) +
      frag(4, box(28, 498, 852, 40, 'a', { fo: 0.06 }) + t(454, 524, 'On a desktop, one machine builds, runs and debugs. Here: two machines and a wire.', { a: 'middle', s: 17, w: 600 })) });

  // the chip used by the breakpoint frames: debugger at the left, a teal debug interface into the chip
  const BPX = 330, BPY = 96;
  const bpChip = (blockLabel, o = {}) => box(36, 190, 190, 80, 'p', { fo: 0.06 }) + t(131, 224, 'cross-debugger', { a: 'middle', s: 16, w: 700 }) + t(131, 246, 'on your computer', { a: 'middle', s: 13, c: 'd' }) +
    arr(228, 230, 314, 230, 'pf', { sw: 4, h: 12 }) + arr(300, 230, 230, 230, 'pf', { sw: 4, h: 12 }) + t(272, 260, 'debug\ninterface', { a: 'middle', s: 13, c: 'pf', w: 600 }) +
    mcu(BPX, BPY, { w: 600, h: 300, l: '', pins: { b: 12 }, len: 12 }) + t(BPX + 300, BPY + 28, 'embedded processor', { a: 'middle', s: 15, w: 700, c: 'p' }) +
    box(o.bx || 362, 136, o.bw || 536, 170, o.bc || 's', { fo: 0.08, rx: 8 }) + t((o.bx || 362) + 14, 158, blockLabel, { s: 15, w: 700, c: 'p' });
  const CS = 16, CX0 = 420, CY0 = 176;
  add({ s: 3, ti: 'A breakpoint in RAM', b: '1.4',
    tech: 'Left: the cross-debugger, a teal two-way debug interface into the chip. Inside the chip a RAM block holds a small loop on a code card (blue gutter; the video\'s own illustration). Step 1: a red breakpoint dot on line 2. Step 2: the debugger writes a rose STOP tile over that line (a dashed teal arrow from the interface). Step 3: a gold PC arrow reaches the line; the chip halts ("halted" pill). Caption: in RAM, the debugger can simply edit the code. Correction applied: the debugger, not the processor, writes the stop instruction.',
    mo: ['Code in RAM.', 'A breakpoint on a line.', 'The debugger writes "stop here" into the code.', 'The processor reaches it and halts.'],
    vo: "Now, breakpoints. Say your code sits in RAM. {s1} You put a breakpoint on a line. {s2} The debugger reaches across the debug interface, and writes a stop-here instruction into the code, in place of that line. {s3} When the processor gets there, it halts, and you can look around. In RAM, the debugger can simply edit the code.",
    why: 'The easy case first, so the flash case has something to break.',
    svg: () => {
      const ly = cc.ly(CY0, 1, CS);
      return hd('A breakpoint in RAM') + bpChip('RAM') + cc(CX0, CY0, LOOP, { s: CS, gut: 'aaaa' }) +
        frag(1, dot(CX0 - 16, ly, 8, 'r')) +
        frag(2, arr(316, 230, CX0 + 20, ly + 14, 'pf', { dash: 1, sw: 2.5 }) + stopTile(CX0 + 50, ly - 13, 230)) +
        frag(3, arr(790, ly, 718, ly, 'a', { sw: 3 }) + t(798, ly + 6, 'PC', { s: 16, m: 1, w: 700, c: 'a' }) + pill(760, 330, 'halted', 'a', { s: 15 }) +
          t(630, 470, 'In RAM, the debugger can simply edit the code.', { a: 'middle', s: 19, w: 700, c: 'p' }));
    } });

  add({ s: 3, ti: 'Pause: a breakpoint in flash', b: '1.4',
    tech: 'The same loop, now in a slate block "flash (read-only)" with a padlock. Under the chip, the question: "Your code runs from flash. Can the debugger set a breakpoint by writing ‘stop here’ into it?" ' + PAUSE + ' Step 2: the rose STOP tile bounces off the padlock, tilted, with a red ✗: "No. Flash can’t be patched like RAM."',
    mo: ['Code in flash, locked.', 'Pause: 4 s.', 'No: the STOP tile bounces off.'],
    vo: "But usually your code doesn't run from RAM. It runs from flash, which can't simply be rewritten. Can the debugger still set a breakpoint by writing stop here into it? {s1} <gap 4> {s2} No. Flash can't be patched the way RAM can, so the stop-here trick doesn't work.",
    why: 'Pause beat 1: predict whether the RAM trick works on flash.',
    svg: () => {
      const ly = cc.ly(CY0, 1, CS);
      return hd('Your turn') + bpChip('flash (read-only)', { bc: 's' }) + padlock(862, 176, { k: 0.9 }) + cc(CX0, CY0, LOOP, { s: CS, gut: 'aaaa' }) +
        dot(CX0 - 16, ly, 8, 'r') +
        t(500, 456, 'Your code runs from flash. Can the debugger set a breakpoint', { a: 'middle', s: 20 }) +
        t(500, 484, 'by writing “stop here” into it?', { a: 'middle', s: 20, w: 700, c: 'a' }) +
        ringAt(1) +
        frag(2, g(stopTile(-95, -13, 190), { x: 760, y: 340 }).replace('<g transform="translate(760 340)">', '<g transform="translate(760 340) rotate(-12)">') +
          arr(820, 214, 790, 312, 'r', { dash: 1, sw: 2 }) + cross(880, 352, 'r', 30) +
          t(500, 530, 'No. Flash can’t be patched like RAM.', { a: 'middle', s: 20, w: 800, c: 'r' }));
    } });

  const ADDR = ['0x01A0', '0x01A4', '0x01AC', '0x01B4'];
  add({ s: 3, ti: 'The hardware breakpoint', b: '1.4',
    tech: 'The flash block holds the loop with example addresses beside each line (captioned "example addresses"). Right, inside the chip, a "debug support" box with two lilac breakpoint registers, empty. Step 1: bp1 takes 0x01A4; a red dot on that line and its address turns lilac. Step 2: the line is highlighted gold; two compare lines under the code: "PC 0x01A0 ≠ 0x01A4 → keep going", "PC 0x01A4 = 0x01A4 → halt ✓". Step 3: bp2 takes 0x01AC (a second red dot); a third dot on the first line stays grey, and a dashed grey slot in the debug box reads "no register left"; caption "only a few, often just two".',
    mo: ['Flash, and the debug support.', 'A hardware breakpoint register holds the address.', 'Every address is compared; a match halts.', 'Only a few registers: often just two.'],
    vo: "So the chip does it in hardware. {s1} The debugger loads the breakpoint's address into a register in the debug support: a hardware breakpoint. {s2} As the processor runs, it compares each address it's about to execute with that register. No match, keep going. Match, halt. {s3} That comparison is real hardware, and hardware costs, so there are only a few of these registers, often just two. Set a third breakpoint in flash, and there's no register left for it.",
    why: 'Explains hardware breakpoints and why there are so few.',
    svg: () => {
      const S = 14, X = 454, Y = 178, ly = i => cc.ly(Y, i, S);
      const R = (i, txt, c) => opq(736, 178 + i * 46, 162, 34) + box(736, 178 + i * 46, 162, 34, c, { fo: 0.14, rx: 5 }) + t(748, 200 + i * 46, txt, { s: 15, m: 1, c: c === 'd' ? 'd' : 'i', w: 600 });
      const AD = (i, c) => t(372, ly(i) + 5, ADDR[i], { s: 13, m: 1, c, w: c === 'd' ? 500 : 700 });
      return hd('A hardware breakpoint') + bpChip('flash (read-only)', { bw: 350 }) +
        ADDR.map((a, i) => AD(i, 'd')).join('') + cc(X, Y, LOOP, { s: S, gut: 'aaaa' }) +
        t(372, 296, 'example addresses', { s: 13, c: 'd', it: 1 }) +
        box(724, 136, 186, 210, 's', { fo: 0.12, rx: 8 }) + t(738, 160, 'debug support', { s: 15, w: 700, c: 'p' }) +
        R(0, 'bp1  ——', 'd') + R(1, 'bp2  ——', 'd') +
        frag(1, R(0, 'bp1  0x01A4', 'sp') + dot(438, ly(1), 7, 'r') + AD(1, 'sp')) +
        frag(2, cc(X, Y, LOOP, { s: S, only: 'hl', hl: [1] }) +
          t(376, 334, 'PC 0x01A0 ≠ 0x01A4  → keep going', { s: 14, m: 1, c: 'd' }) + t(376, 358, 'PC 0x01A4 = 0x01A4  → halt', { s: 14, m: 1, c: 'a', w: 700 }) + check(626, 360, 'g', 22)) +
        frag(3, R(1, 'bp2  0x01AC', 'sp') + dot(438, ly(2), 7, 'r') + AD(2, 'sp') + dot(438, ly(0), 7, 'd') +
          box(736, 270, 162, 34, 'd', { fo: 0, rx: 5, dash: 1 }) + t(817, 292, 'no register left', { a: 'middle', s: 13, c: 'd', w: 600 }) +
          t(630, 460, 'Only a few hardware breakpoints, often just two.', { a: 'middle', s: 19, w: 700, c: 'sp' }));
    } });

  add({ s: 3, ti: 'Watching changes the timing', b: '1.4',
    tech: 'Left: the loop on a code card. Right: a scope with four labelled rows of a task\'s timing as gold pulses: "running alone" (narrow), step 1 "debugger attached" (wider), step 2 "with printf" (wider still) while a printf line is added to the card (an overlay card, faded out at step 3) and gold text runs over a "serial" arrow to a terminal; step 3 "printf removed": the pulses snap back to the narrow width and a red bug appears beside the row. Step 4: a to-do strip: make it debuggable. The video keeps the general claim only (Check: timing change not tied to the comparator).',
    mo: ['The task, running alone.', 'Debugger attached: the timing stretches.', 'printf: it stretches again.', 'printf removed: a new bug appears.', 'To do: make it debuggable.'],
    vo: "There's a catch with watching. {s1} Attach a debugger, and the timing can change. {s2} Add a printf to send messages out of the serial port, and it changes again. {s3} Take the printf out, the timing snaps back, and a bug appears that wasn't there before. Some bugs only show up while you watch, and some only once you stop. {s4} So add to the list: make the software debuggable, even in a slightly hostile place, and design that in.",
    why: 'Debugging and logging change timing; debuggability has to be designed in.',
    svg: () => {
      const SX = 430, SY = 118, SW = 520, SH = 280, RH = 70;
      const row = (i, lab, hw, c = 'a') => t(SX + 12, SY + 22 + i * RH, lab, { s: 13, m: 1, c, w: 700 }) + wave(SX + 178, SY + 18 + i * RH, 320, 34, pulses(hw), { sw: 2.2 });
      return hd('Watching changes the timing') + cc(40, 96, LOOP, { s: 15, gut: 'aaaa' }) +
        scope(SX, SY, SW, SH, { nx: 10, ny: 4 }) + row(0, 'running alone', 0.07) +
        frag(1, row(1, 'debugger attached', 0.11)) +
        frag(2, fragOut(3, cc(40, 96, LOOPP, { s: 15, gut: 'aaaa', hl: [2] })) + row(2, 'with printf', 0.16) +
          arr(150, 232, 150, 300, 'a', { sw: 3 }) + t(162, 272, 'serial', { s: 14, c: 'a', w: 700 }) +
          tty(40, 306, 330, 104, [[['value 17', 'a']], [['value 18', 'a']], [['value 18', 'a']]], { s: 14, title: 'serial port terminal' })) +
        frag(3, row(3, 'printf removed', 0.07) + bug(SX + SW - 30, SY + 3 * RH + 36, { k: 0.75 })) +
        frag(4, banner('Make the software debuggable, even in a slightly hostile place: design it in.', { label: 'To do', c: 'a', tx: 112, y: 470 }));
    } });

  /* ============ S4 · Five resources ============ */
  add({ s: 4, ti: 'Five things you’ll run short of', b: '1.5',
    tech: 'A dashed slate board outline. Five gauges fill in one per step, each drawn small for its job: RAM (a short blue fill bar), code space (ROM or flash, a short bar), cycles (a gold dial), power (a battery, part full), peripherals (three slate blocks with copper pins: timer, ADC, GPIO). No sizes or numbers (Check). Step 5 adds the caption.',
    mo: ['The board.', 'RAM.', 'Code space.', 'Cycles.', 'Power.', 'Peripherals; each one chosen small.'],
    vo: "Purpose-built also means leaving out every resource the job doesn't need, so there are five things you'll always be short of. {s1} Memory: the RAM your variables live in. {s2} Code space: the ROM or flash that holds your program. {s3} Processor cycles: how much work the chip can do. {s4} Power, which on a battery means battery life. {s5} And peripherals, the hardware blocks built into the chip. Each one was chosen small, to make the device cheaper, smaller or longer-lasting.",
    why: 'Names the five resources every later decision trades between.',
    svg: () => hd('Five resources, always short') + box(40, 86, 920, 420, 's', { fo: 0.03, rx: 18, dash: 1, sw: 1.5 }) + t(58, 492, 'the board', { s: 13, c: 'd' }) +
      g(gauges({ ram: 0.32, fl: 0.4, cyc: 0.72, pow: 0.45 }, { f: [1, 2, 3, 4, 5] }), { x: 140, y: 136, k: 1.2 }) +
      frag(5, t(500, 470, 'Each one sized for the job: cheaper, smaller, longer-lasting.', { a: 'middle', s: 19, w: 700, c: 'a' })) });

  add({ s: 4, ti: 'Pay for one with another', b: '1.5',
    tech: 'Two panels. Left "code space ⇄ cycles": the flash bar grows (dashed line: where it was) while the cycles-used dial drops (dashed needle: where it was): bigger code, faster code. Right "cycles ⇄ power": the dial turned down, the battery fuller: run slower, use less. Step 3: the caption.',
    mo: ['Two trades.', 'Code space for cycles.', 'Cycles for power.', 'To a point, you can pay for one with another.'],
    vo: "To some extent, you can trade them. {s1} Spend code space to save cycles: larger code that runs faster. {s2} Or spend speed to save power: run the processor slower, and the battery lasts longer. {s3} To a point, you can pay for one resource with another.",
    why: 'The resources are linked: the first design decisions are trades.',
    svg: () => {
      const P1 = 40, P2 = 520, PY = 90, PW = 440, PH = 340;
      const panel_ = (x, title) => box(x, PY, PW, PH, 'd', { fo: 0.03, rx: 12 }) + t(x + PW / 2, PY + 32, title, { a: 'middle', s: 20, w: 700 });
      return hd('Trades') + panel_(P1, 'code space  ⇄  cycles') + panel_(P2, 'cycles  ⇄  power') +
        frag(1, tank(P1 + 90, PY + 70, 64, 190, 0.75, 'ex', { ghost: 0.4 }) + t(P1 + 122, PY + 290, 'code space', { a: 'middle', s: 16, w: 700 }) +
          t(P1 + 122, PY + 312, 'bigger code', { a: 'middle', s: 14, c: 'ex' }) +
          dial(P1 + 320, PY + 170, 64, 0.35, { ghost: 0.8 }) + t(P1 + 320, PY + 290, 'cycles used', { a: 'middle', s: 16, w: 700 }) +
          t(P1 + 320, PY + 312, 'faster code', { a: 'middle', s: 14, c: 'a' })) +
        frag(2, dial(P2 + 120, PY + 170, 64, 0.3, { ghost: 0.75 }) + t(P2 + 120, PY + 290, 'clock speed', { a: 'middle', s: 16, w: 700 }) +
          t(P2 + 120, PY + 312, 'run slower', { a: 'middle', s: 14, c: 'a' }) +
          vbat(P2 + 290, PY + 84, 64, 176, 0.85, { ghost: 0.45 }) + t(P2 + 322, PY + 290, 'power', { a: 'middle', s: 16, w: 700 }) +
          t(P2 + 322, PY + 312, 'battery lasts longer', { a: 'middle', s: 14, c: 'g' })) +
        frag(3, t(500, 486, 'To a point, you can pay for one with another.', { a: 'middle', s: 22, w: 700, c: 'a' }));
    } });

  add({ s: 4, ti: 'Pause: no serial port', b: '1.5',
    tech: 'Left: an MCU with peripheral blocks inside (timer, ADC, GPIO) and a dashed red empty slot "serial?"; a cycles-used dial beside it. Right: the question. ' + PAUSE + ' Step 2: a blue module "serial, in software" lands on the chip; two copper pins turn gold and wires carry a gold square wave onto a scope; the dial moves up a notch (dashed: where it was). The answer is the source\'s own: I/O lines and processor cycles. Step 3: the five gauges in miniature, each with a red cap line: "Trade them, but every supply is limited."',
    mo: ['No serial port on this chip.', 'Pause: 4 s.', 'Pins and processor time.', 'Every supply is limited.'],
    vo: "Here's a chip with timers, a converter and plain input-output pins, but no serial port, and your product needs one. What can you spend to get it anyway? {s1} <gap 4> {s2} Pins and processor time. The software wiggles two input-output lines itself, bit by bit, to make the serial signal. It works, but it eats cycles meant for something else. {s3} So you can trade, but every supply is still limited. Resource constraints are one of the most pressing challenges in embedded work.",
    why: 'Pause beat 2: a missing peripheral can be built from I/O lines and cycles.',
    svg: () => {
      const MX = 60, MY = 184, MO = { w: 320, h: 210, l: '', pins: { r: 5 }, len: 14 };
      const pins = [2, 3].map(i => mcu.pin(MX, MY, MO, 'r', i));
      const SX = 560, SY = 290, SW = 360, SH = 110;
      return hd('Your turn') + mcu(MX, MY, MO) + t(MX + 20, MY + 30, 'microcontroller', { s: 15, w: 700, c: 'p' }) +
        pblocks(MX + 30, MY + 50, ['timer', 'ADC'], { w: 110 }) + pblocks(MX + 170, MY + 50, ['GPIO'], { w: 110, miss: 'serial?' }) +
        dial(470, 210, 40, 0.45) + t(470, 274, 'cycles used', { a: 'middle', s: 13, c: 'd', w: 600 }) +
        t(560, 140, 'This chip has no serial port,\nand your product needs one.', { s: 20 }) +
        t(560, 210, 'What can you spend\nto get it anyway?', { s: 22, w: 700, c: 'a' }) +
        ringAt(1) +
        frag(2, mod(MX, 98, 320, 50, 'serial, in software', { c: 'app' }) + arr(MX + 160, 150, MX + 160, MY - 4, 'ex') +
          pins.map(([x, y]) => R_(x - 14, y - 3.5, 14, 7, 'a', 1, { rx: 1.5, sw: 0 }) + wire([[x, y], [SX - 8, y]], { c: 'a' })).join('') +
          opq(426, 166, 90, 90, 45) + dial(470, 210, 40, 0.7, { ghost: 0.45 }) +
          scope(SX, SY, SW, SH, { nx: 8, ny: 3 }) + wave(SX + 20, SY + 30, SW - 40, 50, '1101001101011', { sw: 2.5 }) +
          t(SX + SW / 2, SY + SH + 30, 'Pins and processor time.', { a: 'middle', s: 18, w: 700, c: 'g' })) +
        frag(3, opq(20, 436, 960, 120, 0) + g(gauges({ ram: 0.6, fl: 0.7, cyc: 0.8, pow: 0.4 }, { notitle: 1, cap: 1 }), { x: 92, y: 440, k: 0.48 }) +
          t(440, 484, 'Trade them, but every supply is limited.', { s: 22, w: 700, c: 'a' }) + t(440, 512, 'RAM · code space · cycles · power · peripherals', { s: 15, c: 'd' }));
    } });

  /* ============ S5 · Bench, factory, field, change ============ */
  add({ s: 5, ti: 'Bench, factory, field', b: '1.6',
    tech: 'A copper trace across the top with three stations (bench, factory, field). Step 1, bench: a small MCU with a big question mark split slate/blue (hardware bug or software bug?), a red spark over one pin (software can damage hardware), "learn each board fast". Step 2, factory: one board copied into a 3 × 3 grid (made cheaply, made the same). Field, one scene per step: (3) four houses, the same red bug in each (millions of homes); (4) a hospital and an aircraft beside a stack of paper (catastrophic: paperwork); (5) a volcano with a small gold device in the caldera (no one is coming back for it). Caption at the bottom.',
    mo: ['Where the device goes.', 'The bench.', 'The factory.', 'The field: millions of homes.', 'The field: hospitals and aircraft.', 'The field: a volcano.'],
    vo: "Embedded software also lives a harder life. {s1} On the bench, during board bring-up, you often can't tell whether a bug is in the hardware or the software. Your software can even damage the hardware, and what you learn about one board may not carry over to the next. {s2} In the factory, the device must be made at a reasonable cost and reproduced faithfully, and supporting that is part of the software's job. {s3} In the field, a consumer bug ships into millions of homes. {s4} In medical or aviation products, a bug could be catastrophic, hence all the paperwork. {s5} And a monitoring unit in a volcano's caldera may never come back at all. Embedded software ships inside an object, and the object goes somewhere.",
    why: 'The device’s life after it leaves you shapes the design.',
    svg: () => {
      const TY = 122;
      const st = (x, l) => dot(x, TY, 7, 'cu') + pill(x - pill.width(l, 15) / 2, TY - 46, l, 'cu', { s: 15 });
      const MO = { w: 170, h: 110, l: '', pins: { l: 3, r: 3 }, len: 12 };
      const qm = `<clipPath id="qL1"><rect x="80" y="160" width="95" height="140"/></clipPath><clipPath id="qR1"><rect x="175" y="160" width="95" height="140"/></clipPath>` +
        `<g clip-path="url(#qL1)">${t(175, 272, '?', { a: 'middle', s: 96, w: 800, c: 's' })}</g><g clip-path="url(#qR1)">${t(175, 272, '?', { a: 'middle', s: 96, w: 800, c: 'ex' })}</g>`;
      return hd('Where the device goes') + wire([[40, TY], [960, TY]], { sw: 3 }) + st(175, 'bench') + st(480, 'factory') + st(800, 'field') +
        frag(1, mcu(90, 180, MO) + qm + spark(262, 216, 'r', 14) +
          t(175, 334, 'hardware bug, or software bug?', { a: 'middle', s: 15, w: 700 }) +
          t(175, 358, 'software can damage hardware', { a: 'middle', s: 14, c: 'r' }) +
          t(175, 380, 'learn each board fast', { a: 'middle', s: 14, c: 'd' })) +
        frag(2, [0, 1, 2].map(r => [0, 1, 2].map(c => maker(392 + c * 64, 170 + r * 54, 52, 38)).join('')).join('') +
          t(480, 352, 'made cheaply, made the same', { a: 'middle', s: 15, w: 700 }) +
          t(480, 376, 'supporting it is part', { a: 'middle', s: 14, c: 'd' }) + t(480, 396, 'of the software’s job', { a: 'middle', s: 14, c: 'd' })) +
        frag(3, [0, 1, 2, 3].map(k => house(690 + k * 58, 178, { k: 0.95 }) + bug(690 + k * 58, 186, { k: 0.3 })).join('') +
          t(800, 222, 'millions of homes', { a: 'middle', s: 14, w: 700, c: 'r' })) +
        frag(4, house(700, 284, { cross: 1, k: 1.05 }) + plane(780, 280, { k: 0.9 }) + paper(870, 290, { k: 1.1 }) +
          t(800, 330, 'catastrophic: paperwork', { a: 'middle', s: 14, w: 700, c: 'p' })) +
        frag(5, volcano(800, 400, { k: 1.1 }) + t(800, 456, 'no one is coming back for it', { a: 'middle', s: 14, w: 700, c: 'a' })) +
        frag(5, t(500, 516, 'Embedded software ships inside an object, and the object goes somewhere.', { a: 'middle', s: 19, w: 700 }));
    } });

  add({ s: 5, ti: 'The destination keeps moving', b: '1.6',
    tech: 'A device on the bench at the left, a copper trace to a gold target flag. Step 1: the flag fades and the trace forks three ways; the flag reappears at the end of one branch (the destination moves). Step 2: three blue infrastructure blocks stack over the device: logging, tests, update path. Step 3: the five gauges in miniature (bottom left) fill up: each block costs development time, RAM, code space and cycles. Step 4: a crystal ball glows under the fork: predict which constraints bite later, design for the likely paths.',
    mo: ['A device, and its job.', 'The job moves.', 'Infrastructure: logging, tests, an update path.', 'Each costs time, RAM, code space, cycles.', 'Get out your crystal ball.'],
    vo: "The hardest constraint of all is change. {s1} Product goals change over a project's life, so the destination keeps moving. {s2} Early on, you hack something together. Later, you build infrastructure for debugging, robustness and flexibility: logging, tests, a way to update. {s3} Each piece costs development time, RAM, code space and cycles, so you decide what you can afford. {s4} And a system built for exactly one job may not bend when the job changes. So get out your crystal ball: predict which constraints will bite later, and design for the likely paths.",
    why: 'Change is the largest challenge; plan room for it where it is likely.',
    svg: () => {
      const TY = 330, FX = 600;
      return hd('Change: the hardest constraint') + ic(70, 290, 150, 84, 'device', { pins: { l: 2, r: 2 } }) +
        wire([[232, TY], [520, TY]], { sw: 3 }) + fragOut(1, flag(536, TY - 22) + t(536, TY - 58, 'the job', { a: 'middle', s: 14, c: 'd', w: 600 })) +
        frag(1, wire([[520, TY], [FX, TY]], { sw: 3 }) + wire([[FX, TY], [880, 200]], { sw: 2.5, dash: 1 }) + wire([[FX, TY], [880, TY]], { sw: 2.5, dash: 1 }) + wire([[FX, TY], [880, 400]], { sw: 2.5, dash: 1 }) +
          dot(FX, TY, 7, 'cu') + flag(894, 178) + t(900, 140, 'the job, now', { a: 'middle', s: 14, c: 'd', w: 600 })) +
        frag(2, ['logging', 'tests', 'update path'].map((nm, k) => mod(70, 238 - k * 46, 150, 40, nm, { c: 'app', ls: 15 })).join('')) +
        g(gauges({ ram: 0.3, fl: 0.35, cyc: 0.3, pow: 0.7 }, { notitle: 1 }), { x: 72, y: 430, k: 0.42 }) +
        frag(3, opq(36, 420, 330, 100, 0) + g(gauges({ ram: 0.7, fl: 0.8, cyc: 0.72, pow: 0.4 }, { notitle: 1 }), { x: 72, y: 430, k: 0.42 }) +
          t(60, 540, 'each block costs development time, RAM, code space and cycles', { s: 15, c: 'p' })) +
        frag(4, crystal(600, 456, { k: 1 }) + t(652, 452, 'predict what bites later;', { s: 16, w: 700, c: 'a' }) + t(652, 476, 'design for the likely paths', { s: 16, w: 700, c: 'a' }));
    } });

  /* ============ S6 · Principles ============ */
  const STG = ['conception', 'prototyping', 'bring-up', 'debugging', 'testing', 'release', 'maintenance'];
  add({ s: 6, ti: 'A puzzle that keeps changing', b: '1.7',
    tech: 'Left: a 2 × 2 jigsaw (blue, teal, slate pieces with tabs) under a dim dashed "picture on the box". Step 1: one piece is forced in, tilted, with red crack lines (not the picture on the box). Step 2: a loop of stage pills around an ellipse on the right: conception → prototyping → bring-up → debugging → testing → release → maintenance → ↻. Step 3: in the middle of the loop a small redrawn puzzle and "no final picture".',
    mo: ['A puzzle that fits one way.', 'Force a piece: the wrong picture.', 'A time dimension: the project loop.', 'No final picture.'],
    vo: "So how do you build something that holds up? Picture a jigsaw puzzle whose pieces fit only one way. {s1} Force a piece, and the picture isn't what's on the box. {s2} And this puzzle has a time dimension: conception, prototyping, bring-up, debugging, testing, release, maintenance, and round again. {s3} There's no final version shipped at the end. The code has to keep fitting as the project goes round this loop, for its whole life.",
    why: 'The frame for every principle that follows: design for a moving target.',
    svg: () => {
      const EX = 690, EY = 300, RX = 210, RY = 168;
      const pos = i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 8; return [EX + RX * Math.cos(a), EY + RY * Math.sin(a)]; };
      return hd('A puzzle with a time axis') +
        g(puzzle({ pic: 1 }), { x: 120, y: 96, k: 0.55, op: 0.4 }) + t(230, 220, 'the picture on the box', { a: 'middle', s: 13, c: 'd' }) +
        fragOut(1, g(puzzle(), { x: 120, y: 250 })) +
        frag(1, g(puzzle({ cols: ['ex', 'pf', 's', 'r'] }).replace(/<rect x="102" y="102"/, '<rect transform="rotate(8 150 150)" x="102" y="102"'), { x: 120, y: 250 }) +
          pl([[200, 330], [222, 352], [212, 368], [236, 392]], 'r', { sw: 3 }) + pl([[248, 312], [262, 332], [256, 346]], 'r', { sw: 3 }) +
          t(220, 476, 'forced: not the picture on the box', { a: 'middle', s: 15, c: 'r', w: 700 })) +
        frag(2, `<ellipse cx="${EX}" cy="${EY}" rx="${RX}" ry="${RY}" fill="none" stroke="${col('k')}" stroke-width="2.5" stroke-dasharray="6 6"/>` +
          STG.map((nm, i) => { const [x, y] = pos(i), w = pill.width(nm, 15); return pill(x - w / 2, y - 15, nm, 'a', { s: 15, fo: 0.18 }); }).join('') +
          (() => { const [x, y] = pos(7); return t(x, y + 10, '↻', { a: 'middle', s: 30, w: 800, c: 'a' }); })()) +
        frag(3, g(puzzle({ cols: ['pf', 'ex', 'ex', 's'] }), { x: EX - 42, y: EY - 70, k: 0.42 }) + t(EX, EY + 50, 'no final picture', { a: 'middle', s: 17, w: 700 }));
    } });

  add({ s: 6, ti: 'Cut where things change', b: '1.7',
    tech: 'A layering diagram built from the bottom: slate "sensor X" and "channel Y" chips with copper pins; blue "sensor module" and "comms module", each with its own data in a closed box; teal interface bars between hardware and modules and between modules and the application (blue, top). Left margin: one term per step: modularity, encapsulation, loose coupling. Step 3: sensor X is swapped for sensor Z; only the module above it is outlined gold ("updates"); a green ✓ "unchanged" on the application. Step 4: the caption on where to cut.',
    mo: ['Two physical things.', 'Modules, each hiding its data.', 'Interfaces between them.', 'Swap the sensor: only one module changes.', 'Cut where things change independently.'],
    vo: "The first tool is modularity. {s1} Split the functionality into subsystems, each with its own hidden data. {s2} Then encapsulate: put interfaces between them, so they know as little about each other as possible. {s3} Now swap the sensor. Only the module directly above it changes; everything above the interface stays put. That's loose coupling: change one area, and trust the others won't break. {s4} Where should you cut? Where things can change independently. The hardware often shows you: a sensor talking over a communication channel is two physical things, so make it two modules.",
    why: 'Modularity, encapsulation and loose coupling, drawn on real hardware boundaries.',
    svg: () => {
      const X1 = 300, X2 = 620, W = 280;
      const term = (y, nm, sub, c) => pill(40, y, nm, c, { s: 15, fo: 0.2 }) + t(42, y + 52, sub, { s: 14, c: 'p', lh: 1.3 });
      const mbox = (x, label) => box(x, 236, W, 100, 'ex', { fo: 0.12, rx: 8 }) + t(x + W / 2, 262, label, { a: 'middle', s: 17, w: 700, c: 'ex' }) +
        box(x + 30, 280, 150, 38, 'd', { fo: 0.06, rx: 6, l: 'its own data', ls: 13, lc: 'd' }) + PA(`M${x + 164} 292 v-6 a6 6 0 0 1 12 0 v6`, 'd', { sw: 1.8 });
      return hd('Modules and interfaces') +
        ic(X1, 404, W, 54, 'sensor X', { pins: { b: 5 } }) + ic(X2, 404, W, 54, 'channel Y', { pins: { b: 5 } }) +
        frag(1, mbox(X1, 'sensor module') + mbox(X2, 'comms module') + term(220, 'modularity', 'subsystems, each\nhiding its data', 'ex')) +
        frag(2, box(X1, 350, W, 40, 'pf', { l: 'sensor interface', ls: 15, fo: 0.2, rx: 6 }) + box(X2, 350, W, 40, 'pf', { l: 'comms interface', ls: 15, fo: 0.2, rx: 6 }) +
          box(X1, 186, X2 + W - X1, 38, 'pf', { l: 'interfaces between modules', ls: 15, fo: 0.2, rx: 6 }) +
          box(X1, 116, X2 + W - X1, 58, 'ex', { l: 'application', ls: 18, fo: 0.14 }) + term(320, 'encapsulation', 'interfaces, so they\nknow little of each other', 'pf')) +
        frag(3, opq(X1 - 4, 400, W + 8, 72) + ic(X1, 404, W, 54, 'sensor Z', { pins: { b: 5 }, c: 'a' }) + R_(X1 - 6, 230, W + 12, 112, 'a', 0, { rx: 10, sw: 3, dash: 1 }) +
          pill(X1 + 192, 287, 'updates', 'a', { s: 13, h: 24 }) + check(X2 + W - 110, 153, 'g', 22) + t(X2 + W - 94, 151, 'unchanged', { s: 15, c: 'g', w: 700 }) +
          term(420, 'loose coupling', 'change one area,\ntrust the rest', 'g')) +
        frag(4, t(500, 530, 'Cut where things can change independently: two physical things, two modules.', { a: 'middle', s: 18, w: 700, c: 'a' }));
    } });

  add({ s: 6, ti: 'Tests, and comments for future you', b: '1.7',
    tech: 'Left: a gift box at the cheap end of a fix-cost timeline (red bars growing left to right, a dashed "release" line). Step 1: the lid comes off and a red bug pops out ("a bug caught early is a gift"). Step 2: the timeline: the earlier, the cheaper. Right: step 3, a code card with the source\'s own line i++; // increment the index. Step 4: the comment is struck through in red; a new card below puts a blue placeholder comment over i++: // …what this does, and why; "for you, a year from now".',
    mo: ['A gift.', 'A bug, caught before release.', 'The earlier, the cheaper.', 'A comment that says nothing.', 'Write for yourself, a year from now.'],
    vo: "Separate modules can be tested. {s1} A bug caught before release is a gift. {s2} The earlier you find it, the cheaper the fix, so think about testing while you write the code. Tests improve it, and document it. {s3} Comments matter for the same reason. This one, increment the index, says nothing the code doesn't. {s4} Write for yourself a year from now: someone with your brains, who has forgotten the clever trick. Say what the code does and why, not how.",
    why: 'Testing early and commenting for intent: two habits that make change safe.',
    svg: () => {
      const TX = 60, TY = 420, TW = 380;
      return hd('Tests, and comments') + fragOut(1, gift(120, 290, { k: 1.4 })) +
        frag(1, gift(120, 290, { k: 1.4, open: 1 }) + g(lid(0, 0), { x: 50, y: 250 }).replace('translate(50 250)', 'translate(52 262) rotate(-28)') + bug(130, 192, { k: 1.1 }) +
          t(190, 210, 'caught before release:', { s: 16, c: 'p' }) + t(190, 234, 'a gift', { s: 20, w: 800, c: 'a' })) +
        frag(2, line(TX, TY, TX + TW, TY, 'd', { sw: 2 }) + [0, 1, 2, 3, 4, 5].map(k => R_(TX + 20 + k * 60, TY - 12 - k * k * 4.6, 34, 12 + k * k * 4.6, 'r', 0.3, { rx: 3, sw: 1.5 })).join('') +
          line(TX + 250, TY - 150, TX + 250, TY + 10, 'd', { sw: 1.5, dash: 1 }) + t(TX + 254, TY + 28, 'release', { s: 13, c: 'd' }) +
          t(TX, TY + 28, 'cost to fix', { s: 13, c: 'r', w: 700 }) + t(TX + TW, TY + 50, 'the earlier, the cheaper', { a: 'end', s: 15, c: 'p' })) +
        frag(3, cc(540, 140, ['i++; // increment the index'], { s: 18, gut: 'a' }) + t(540, 124, 'a comment that says nothing', { s: 14, c: 'd' })) +
        frag(4, line(540 + 16 + 5 * 10.8, 168, 540 + 16 + 27 * 10.8, 168, 'r', { sw: 3 }) +
          cc(540, 236, ['ex|// …what this does, and why', 'i++;'], { s: 18, gut: 'aa' }) +
          t(540, 352, 'for you, a year from now:', { s: 17, w: 700 }) + t(540, 378, 'what it does and why, not how', { s: 17, c: 'ex', w: 700 }));
    } });

  add({ s: 6, ti: 'Optimise last', b: '1.7',
    tech: 'A gold bar chart of time spent per function (illustrative): called often (long), sometimes (medium), rarely called (tiny), and a total bar. Step 1: the tiny bar gets polished (a sparkle); the total barely moves (a sliver drops off). Step 2: the long bar is outlined: that is where the cost is. Step 3: right column, the order: make it work → test it → measure → shrink or speed up the big one. The quoted aphorism is left out (it names a person); its principle stays.',
    mo: ['Where the time goes.', 'Polish the rare one: the total barely moves.', 'The big one is the cost.', 'Work, test, measure, then optimise.'],
    vo: "And resist the urge to optimise early. {s1} Here's where the time goes, function by function. Polish a tiny function that rarely runs, and the total barely moves. {s2} The big, frequently called function is where the cost is. {s3} So make the features work, and test them. Then measure, find the big consumers, and only then make them smaller or faster, as needed.",
    why: 'Optimise where measurement says it matters, after the code works.',
    svg: () => {
      const X = 80, Wmax = 420;
      const bar = (y, w, l, o = {}) => t(X + 8, y - 10, l, { s: 15, c: 'p', w: 600 }) + R_(X, y, w, 30, 'a', o.fo || 0.4, { rx: 4, sw: 1.5 });
      return hd('Optimise last') + line(X, 100, X, 420, 'd', { sw: 2 }) + t(X, 446, 'time spent (illustrative)', { s: 13, c: 'd', it: 1 }) +
        bar(130, 360, 'called often') + bar(200, 150, 'called sometimes') + bar(270, 10, 'rarely called') +
        line(X, 336, X + Wmax + 20, 336, 'k', { sw: 1.5 }) + fragOut(1, bar(370, Wmax, 'total')) +
        frag(1, spark(X + 26, 285, 'a', 13) + t(X + 46, 290, 'polished!', { s: 14, c: 'a', w: 700 }) + bar(370, Wmax - 3, 'total') +
          t(X + Wmax + 6, 390, 'barely moves', { s: 14, c: 'd' })) +
        frag(2, R_(X - 6, 124, 372, 42, 'r', 0, { rx: 6, sw: 3 }) + t(X + 380, 150, 'the real cost', { s: 15, c: 'r', w: 700 })) +
        frag(3, ['make it work', 'test it', 'measure', 'shrink or speed up\nthe big one'].map((nm, k) => {
          const y = 110 + k * 96, h = k === 3 ? 62 : 46;
          return box(640, y, 300, h, k === 3 ? 'a' : 'p', { fo: 0.08 }) + t(790, y + (k === 3 ? 26 : 29), nm, { a: 'middle', s: 17, w: 700, c: k === 3 ? 'a' : 'i' }) +
            (k < 3 ? arr(790, y + h + 4, 790, y + 92, 'd') : '');
        }).join(''));
    } });

  /* ============ S7 · The prototype is not the product ============ */
  add({ s: 7, ti: 'It already works', b: '1.8',
    tech: 'Left: a generic maker board (no logo) on a desk line, jumper wires (loose copper curves) to an LED and a button. Step 1: the LED lights, green ✓. Step 2: a person with a sign "just need to ship it". Step 3: a checklist unrolls on the right, every box empty: firmware updates? · sleep to save power? · a watchdog? · room for future fixes? · build a thousand, not one? · safety, odd inputs, corner cases, broken hardware? Step 4: "The prototype is not the product." Board names are spoken, never drawn.',
    mo: ['A maker board, an LED, a button.', 'It works.', '“Just need to ship it.”', 'The tasks nobody did.', 'The prototype is not the product.'],
    vo: "A familiar story: it already works on an Arduino, or a Raspberry Pi Pico. {s1} Press the button, and the LED lights. {s2} So you just need to ship it, right? {s3} Not quite. How will the firmware be updated? Does it need to sleep to save power? Is there a watchdog for a catastrophic error? How much space and how many cycles are left for future fixes? How do you build a thousand, not one by hand? And how do you test for safety, odd commands, corner cases and broken hardware? {s4} The prototype is not the product.",
    why: 'Everything that separates a working demo from a product.',
    svg: () => {
      const items = ['firmware updates?', 'sleep to save power?', 'a watchdog?', 'room for future fixes?', 'build a thousand, not one?', 'safety, odd inputs, corner cases,\nbroken hardware?'];
      return hd('“It already works”') + line(40, 412, 470, 412, 'd', { sw: 2 }) + maker(70, 300, 220, 104) +
        PA('M150 300 C150 230, 320 210, 370 250', 'cu', { sw: 2.5 }) + PA('M230 300 C240 250, 330 330, 370 370', 'cu', { sw: 2.5 }) +
        led(402, 250, { l: 'LED' }) + button(402, 370, { l: 'button' }) + gnd(434, 264) + gnd(434, 382) +
        line(434, 250, 434, 264, 'cu', { sw: 2.5 }) + line(434, 370, 434, 382, 'cu', { sw: 2.5 }) +
        frag(1, opq(362, 206, 70, 66) + led(402, 250, { on: 1, c: 'g', l: 'LED' }) + opq(362, 326, 70, 56) + button(402, 370, { pressed: 1, l: 'button' }) + check(470, 262, 'g', 30)) +
        frag(2, person(110, 200, { k: 1.1 }) + box(170, 150, 260, 50, 'p', { l: '“just need to ship it”', ls: 17, fo: 0.08 })) +
        frag(3, box(510, 84, 450, 352, 'd', { fo: 0.04 }) + t(530, 112, 'still to do', { s: 15, c: 'd', w: 700 }) +
          items.map((it, k) => R_(532, 132 + k * 46, 22, 22, 'p', 0.04, { rx: 3 }) + t(568, 150 + k * 46, it, { s: 17 })).join('')) +
        frag(4, t(500, 506, 'The prototype is not the product.', { a: 'middle', s: 32, w: 800, c: 'a' }));
    } });

  add({ s: 7, ti: 'Why a custom board', b: '1.8',
    tech: 'The maker board in the middle-left takes five small red hits, one per step: (1) a jumper wire snaps (spark): fragile wires; (2) a price tag $$$: too expensive; (3) a battery near empty: power-hungry; (4) a dashed gold product outline smaller than the board: wrong size or shape; (5) a raindrop, a thermometer and a rocket: wet, hot and cold, space. Step 6: a smaller custom slate board with neatly routed copper traces slides in on the right.',
    mo: ['The maker board.', 'Fragile wires.', 'Too expensive.', 'Power-hungry.', 'Wrong size or shape.', 'Not tough enough.', 'A custom board.'],
    vo: "Why not ship the maker board? Development boards make great prototypes, but they can be wrong for a product. {s1} Too delicate, with fragile wires. {s2} Too expensive. {s3} Too power-hungry. {s4} The wrong size or shape. {s5} Or not tough enough for where it's going: temperature swings in a car, getting wet, going to space. {s6} So the product gets a custom board, with only what the job needs.",
    why: 'The reasons a product leaves the development board behind.',
    svg: () => {
      const BX = 220, BY = 232, BW = 220, BH = 110;
      const hit = (x, y, l, ax, ay) => t(x, y, l, { a: 'middle', s: 15, c: 'r', w: 700 }) + cross(ax, ay, 'r', 22);
      return hd('Why a custom board?') + maker(BX, BY, BW, BH) +
        frag(1, PA(`M${BX + 40} ${BY} Q${BX + 10} ${BY - 50} ${BX - 30} ${BY - 40}`, 'cu', { sw: 2.5 }) + PA(`M${BX - 46} ${BY - 44} Q${BX - 80} ${BY - 50} ${BX - 110} ${BY - 20}`, 'cu', { sw: 2.5 }) +
          spark(BX - 38, BY - 42, 'r', 13) + hit(BX - 40, BY - 80, 'fragile wires', BX - 120, BY - 76)) +
        frag(2, tag(BX + 300, BY - 40, { k: 1.1 }) + hit(BX + 300, BY + 4, 'too expensive', BX + 380, BY - 36)) +
        frag(3, battery(70, BY + 150, { c: 'r' }) + hit(110, BY + 214, 'power-hungry', 40, BY + 172)) +
        frag(4, R_(BX + 40, BY + 26, 140, 60, 'a', 0.06, { rx: 14, dash: 1, sw: 2.5 }) + hit(BX + BW / 2, BY + BH + 34, 'wrong size or shape', BX + BW / 2 + 100, BY + BH + 36)) +
        frag(5, drop(BX + 40, BY + 200) + thermo(BX + 110, BY + 200) + rocket(BX + 180, BY + 200) + hit(BX + 110, BY + 262, 'wet · hot and cold · space', BX + 230, BY + 260)) +
        frag(6, arr(BX + BW + 40, BY + 55, 640, BY + 55, 'd', { sw: 3 }) + R_(660, BY + 10, 200, 92, 's', 0.16, { rx: 8, sw: 2.5 }) +
          mcu(735, BY + 34, { w: 50, h: 44, l: '', pins: { l: 2, r: 2, b: 2 }, pitch: 14, len: 6 }) +
          pl([[700, BY + 30], [700, BY + 50], [728, BY + 50]], 'cu', { sw: 2 }) + pl([[700, BY + 80], [700, BY + 62], [728, BY + 62]], 'cu', { sw: 2 }) +
          pl([[792, BY + 50], [830, BY + 50], [830, BY + 30]], 'cu', { sw: 2 }) + pl([[792, BY + 62], [830, BY + 62], [830, BY + 82]], 'cu', { sw: 2 }) +
          t(760, BY + 130, 'a custom board', { a: 'middle', s: 17, w: 700, c: 'p' }) + t(760, BY + 152, 'only what the job needs', { a: 'middle', s: 14, c: 'd' }));
    } });

  add({ s: 7, ti: 'Lost, gained, and the chasm', b: '1.8',
    tech: 'A two-column card. Step 1, "lost" (red ✗): the onboard programmer and debugger; the simplified environments and frameworks. Step 2, "gained" (green ✓): the vendor’s HAL (teal) with a traditional compiler, smaller and often faster code; deterministic, real-time handling; an RTOS if you want one; licences you can read; an external debug probe (teal) to see inside the code, beyond printf. Step 3: one board on a desk at the left, a field of a million dots at the right, the gap between labelled "the chasm".',
    mo: ['A custom board changes how you work.', 'Lost.', 'Gained.', 'The chasm: one unit to a million.'],
    vo: "A custom board changes how you work. {s1} You lose the programming and debugging hardware the dev board carried, and the simplified environments and frameworks. {s2} In exchange, you get the vendor's hardware abstraction layer, the HAL, and a traditional compiler, for smaller, often faster code. With nothing between you and the processor, handling is deterministic and real-time. You can use an RTOS, licences are easier to understand, and an external debug probe lets you see far beyond printf. {s3} And there's a chasm between one unit on your desk and a million in the field. Everything working once, in perfect conditions, doesn't mean you're done. That's where the resource limits bite.",
    why: 'What leaving the dev board costs and buys, and the gap to a real product.',
    svg: () => {
      const row = (x, y, c, main, sub, mk) => (mk === 'x' ? cross(x, y + 2, 'r', 20) : check(x, y + 2, 'g', 20)) + t(x + 20, y, main, { s: 16, w: 600, c: c || 'i' }) + (sub ? t(x + 20, y + 20, sub, { s: 13, c: 'd' }) : '');
      let dots = '', sd = 11; const rn = () => (sd = (sd * 9301 + 49297) % 233280) / 233280; for (let i = 0; i < 170; i++) dots += dot(640 + rn() * 310, 424 + rn() * 76, 2.2, 'p', 0.6);
      return hd('Lost and gained') +
        frag(1, box(40, 82, 330, 296, 'r', { fo: 0.04 }) + t(60, 112, 'lost', { s: 19, w: 800, c: 'r' }) +
          row(64, 156, 'i', 'the onboard programmer', 'and debugger', 'x') + row(64, 220, 'i', 'the simplified environments', 'and frameworks', 'x')) +
        frag(2, box(390, 82, 570, 296, 'g', { fo: 0.04 }) + t(410, 112, 'gained', { s: 19, w: 800, c: 'g' }) +
          row(414, 148, 'pf', 'the vendor’s HAL, with a traditional compiler', 'smaller, often faster code') +
          row(414, 200, 'i', 'deterministic, real-time handling', 'nothing between you and the processor') +
          row(414, 252, 'pf', 'an RTOS, if you want one', '') + row(414, 288, 'i', 'library licences you can read', '') +
          row(414, 326, 'pf', 'an external debug probe', 'a view inside the code, beyond printf')) +
        frag(3, line(40, 516, 330, 516, 'd', { sw: 2 }) + maker(110, 452, 110, 56, { l: '' }) + t(165, 540, 'one, on your desk', { a: 'middle', s: 14, c: 'd', w: 600 }) +
          dots + t(795, 524, 'a million, in the field', { a: 'middle', s: 14, c: 'd', w: 600 }) +
          line(380, 420, 380, 540, 'a', { sw: 2, dash: 1 }) + line(600, 420, 600, 540, 'a', { sw: 2, dash: 1 }) + arr(390, 476, 590, 476, 'a', { sw: 2 }) +
          t(490, 462, 'the chasm', { a: 'middle', s: 20, w: 800, c: 'a' }) + t(490, 504, 'working once ≠ done', { a: 'middle', s: 14, c: 'p' }));
    } });

  /* ============ S8 · Hello world, and before main() ============ */
  const HELLO0 = ['#include <stdio.h>', '', 'int main(void) {', '    printf("Hello, world!\\n");', '    return 0;', '}'];
  const HELLO = ['#include <stdio.h>', '', 'int main(int argc, char *argv[]) {', '    if (argc > 1) {', '        printf("Hello, %s!\\n", argv[1]);', '    } else {', '        printf("Hello, world!\\n");', '    }', '    return 0;', '}'];
  add({ s: 8, ti: 'Hello, world', b: '1.9',
    tech: 'Top: the question as plain text. Step 1: a code card (blue gutter) with the bare hello-world program (the video\'s own code, §10). Step 2: the full version with the argc/argv branch replaces it (same card position). Step 3: a terminal runs it twice: ./hello → Hello, world! and ./hello there → Hello, there! (a placeholder word, not a name), and a note on what this part tests.',
    mo: ['The question.', 'Hello, world.', 'Greet a name from the command line.', 'Run it; this part tests plain programming.'],
    vo: "Here's a question worth being able to answer. Given a computer, a compiler and an editor, write hello world. {s1} That part is easy: include the right header, and call printf. {s2} Next, greet a name from the command line, or the world if there isn't one. {s3} Run it both ways. This part tests plain programming: the right header, command-line arguments in C, and fixing errors from the compiler's messages. The interesting part comes next.",
    why: 'Sets up the before-main question on familiar ground.',
    svg: () => hd('A question worth answering') +
      t(40, 92, 'Write hello world. Then greet a name from the command line.', { s: 18, c: 'p' }) +
      frag(1, fragOut(2, cc(40, 120, HELLO0, { s: 16, gut: 'aaaaaa' }))) +
      frag(2, cc(40, 120, HELLO, { s: 16, gut: 'aaaaaaaaaa', hl: [3, 4, 5] })) +
      frag(3, tty(530, 120, 420, 150, ['$ ./hello', [['Hello, world!', 'g']], '$ ./hello there', [['Hello, there!', 'g']]], { s: 15, title: 'terminal' }) +
        t(530, 318, 'This part tests plain programming:', { s: 16, w: 700 }) +
        t(530, 346, '· which header to include\n· command-line arguments in C\n· fixing errors from compiler messages', { s: 15, c: 'p', lh: 1.6 })) });

  // the before-main timeline (power-on · vector table · startup code · main), built right to left
  const STEPS = [['set up the stack', 'ex'], ['initialise variables', 'ex'], ['set the exception vectors', 'rd'], ['initialise critical peripherals', 'ex'], ['run C++ constructors', 'ex']];
  const VT = [['', 'reset vector', ''], ['', 'interrupt vector', ''], ['', 'interrupt vector', ''], ['', '…', '']];
  const VO_ = { cw: [10, 180, 4], head: false, rh: 32 };
  const supply = u => u < 0.06 ? 0 : Math.min(1, (u - 0.06) / 0.3);
  add({ s: 8, ti: 'Pause: before main()', b: '1.9',
    tech: 'The question at the top. A dashed band "before main" fills most of the frame; at the right, the program shrunk to its first line, int main(…) {. ' + PAUSE + ' The reveal builds right to left: (2) a blue "startup code (start / cstart)" box with five unnumbered chips: set up the stack · initialise variables · set the exception vectors (rose) · initialise critical peripherals · run C++ constructors, and a note "some comes with the compiler, some is your own init code"; (3) a rose vector table, its top row "reset vector" lit, an arrow to the startup code; (4) a small gold scope at the far left: the supply ramps up from 0, a clock starts ragged and settles, a flat stretch labelled reset delay, with a power switch under it.',
    mo: ['Before main() runs, what has to happen?', 'Pause: 4 s.', 'Startup code: stack, variables, vectors, peripherals, constructors.', 'The reset vector, in the vector table.', 'Power up, clock settles, reset delay.'],
    vo: "So: before main runs, what has to happen? Name as many steps as you can. {s1} <gap 4> {s2} Saying the program just runs is not the answer. Right before main is startup code, often called start or c-start. It sets up the stack, gives variables their starting values, sets the exception vectors so interrupts have somewhere to go, initialises critical peripherals, and runs any C++ constructors. Some comes with the compiler, some is your own init code. {s3} Before that, the processor read its vector table, where the reset vector points to the startup code. {s4} And before any of that, the power came up, the clock settled, and the processor came out of reset.",
    why: 'Pause beat 3: everything that happens before the first line of main().',
    svg: () => {
      const SX = 472, SY = 176, VX = 262, VY = 236;
      const m = scope.map(64, 206, 170, 170);
      const clk = []; for (let k = 0; k < 7; k++) { const u0 = 0.36 + k * 0.085, hi = k < 3 ? [0.16, 0.26, 0.21][k] : 0.32; clk.push([u0, 0.08], [u0, hi], [u0 + (k < 3 ? 0.03 : 0.042), hi], [u0 + (k < 3 ? 0.03 : 0.042), 0.08]); }
      return hd('Your turn: before main()') + t(40, 92, 'Before main() runs, what has to happen? Name as many steps as you can.', { s: 19, w: 700, c: 'a' }) +
        box(40, 120, 696, 380, 'd', { fo: 0.02, dash: 1, rx: 12 }) + t(56, 144, 'before main', { s: 14, c: 'd', it: 1 }) +
        cc(752, 300, ['int main(…) {'], { s: 16, gut: 'a' }) +
        ringAt(1) +
        frag(2, box(SX, SY, 252, 300, 'ex', { fo: 0.08 }) + t(SX + 14, SY + 26, 'startup code', { s: 17, w: 700, c: 'ex' }) + t(SX + 14, SY + 46, 'start / cstart', { s: 14, m: 1, c: 'd' }) +
          STEPS.map(([nm, c], k) => box(SX + 12, SY + 62 + k * 40, 228, 32, c, { fo: 0.16, rx: 6 }) + t(SX + 22, SY + 83 + k * 40, nm, { s: 14, w: 600, c: c === 'rd' ? 'rd' : 'i' })).join('') +
          t(SX + 12, SY + 274, 'some from the compiler,', { s: 13, c: 'd' }) + t(SX + 12, SY + 290, 'some your own init code', { s: 13, c: 'd' }) +
          arr(SX + 254, 316, 748, 316, 'ex', { sw: 3 })) +
        frag(3, vtable(VX, VY, VT, { ...VO_, title: 'vector table', hi: 0 }) + arr(VX + 196, vtable.y(VY, 0, VO_), SX - 4, vtable.y(VY, 0, VO_), 'rd', { sw: 3 })) +
        frag(4, scope(64, 206, 170, 170, { nx: 5, ny: 5 }) + pl(Array.from({ length: 41 }, (_, i) => m(i / 40, 0.55 + 0.38 * supply(i / 40))), 'a', { sw: 2.5 }) +
          pl(clk.map(([u, v]) => m(u, v)), 'a', { sw: 2 }) +
          R_(m(0.8, 1)[0], 206, 34, 170, 'a', 0.12, { rx: 0, sw: 0 }) +
          t(149, 400, 'supply ramps, clock settles,', { a: 'middle', s: 13, c: 'p' }) + t(149, 418, 'reset delay', { a: 'middle', s: 13, c: 'p' }) +
          sw(120, 456, true, { l: '' }) + t(146, 461, 'power', { s: 13, c: 'd' }));
    } });

  add({ s: 8, ti: 'Not running yet', b: '1.9',
    tech: 'The power-on stage, enlarged on a scope: a supply trace ramping up from 0 (top), a clock that starts ragged and settles into a clean square wave (bottom), a shaded flat stretch, then a blue main() tag. At the left, a power switch (on) and a stopwatch reading 1 µs; the question at the top. Steps point at each gold stretch in turn: (1) power ramp-up, (2) clock stabilisation, (3) reset delay, (4) "power sequencing" over the supply.',
    mo: ['Why isn’t it running yet?', 'The supply ramps up.', 'The clock stabilises.', 'Reset and initialisation delay.', 'Power sequencing.'],
    vo: "One step further back. Flip the switch, and a microsecond later, why isn't the device running yet? {s1} The supply takes time to ramp up. {s2} The clock has to start and stabilise into a clean signal. {s3} The processor waits out its reset and initialisation delay. {s4} And the supplies have to come up in order: power sequencing. That's why no embedded system is running a microsecond after you flip the switch.",
    why: 'Even power-on takes time: the reason a device is not instant.',
    svg: () => {
      const X = 200, Y = 130, W = 700, H = 300, m = scope.map(X, Y, W, H);
      const sup = u => u < 0.04 ? 0 : Math.min(1, (u - 0.04) / 0.22);
      const clk = []; for (let k = 0; k < 26; k++) { const u0 = 0.27 + k * 0.022; if (u0 > 0.85) break; const rag = k < 9 ? (9 - k) * 0.03 : 0;
        const hi = Math.max(0.16, 0.38 - rag * (k % 3 === 1 ? 2 : k % 3 === 2 ? 0.8 : 0)); clk.push([u0, 0.1], [u0, hi], [u0 + 0.011, hi], [u0 + 0.011, 0.1]); }
      const mark = (u0, u1, l, c = 'a', y = 0.0) => R_(m(u0, 1)[0], Y, m(u1, 1)[0] - m(u0, 1)[0], H, c, 0.12, { rx: 0, sw: 0 }) + t((m(u0, 1)[0] + m(u1, 1)[0]) / 2, Y + H - 12 - y, l, { a: 'middle', s: 14, w: 700, c });
      return hd('A microsecond after power-on') + t(40, 92, 'Flip the switch. 1 µs later, why isn’t it running yet?', { s: 19, w: 700, c: 'a' }) +
        stopwatch(100, 190, { k: 1 }) + t(100, 238, '1 µs', { a: 'middle', s: 16, m: 1, w: 700, c: 'a' }) + sw(100, 320, true, { k: 1.4, l: 'power' }) +
        scope(X, Y, W, H, { nx: 10, ny: 6 }) + t(X + 10, Y + 22, 'supply', { s: 13, m: 1, c: 'a', w: 700 }) + t(X + 10, m(0, 0.45)[1], 'clock', { s: 13, m: 1, c: 'a', w: 700 }) +
        pl(Array.from({ length: 81 }, (_, i) => m(i / 80, 0.55 + 0.33 * sup(i / 80))), 'a', { sw: 2.5 }) + pl(clk.map(([u, v]) => m(u, v)), 'a', { sw: 2 }) +
        pill(m(0.88, 0)[0], Y + H / 2 - 15, 'main()', 'ex', { s: 15, m: 1 }) +
        frag(1, mark(0.04, 0.26, 'power ramp-up', 'a', 150)) +
        frag(2, mark(0.27, 0.47, 'clock stabilisation', 'a', 0)) +
        frag(3, mark(0.62, 0.86, 'reset delay', 'a', 0)) +
        frag(4, t(m(0.3, 1)[0], Y + 24, 'power sequencing: supplies come up in order', { s: 15, w: 700, c: 'a' }) +
          t(550, 480, 'Nothing is running a microsecond after the switch.', { a: 'middle', s: 19, w: 700 }));
    } });

  /* ============ S9 · Outro ============ */
  add({ s: 9, ti: 'Recap', b: '1.10',
    tech: 'Four recap rows build, each with a colour chip, a bold title and one line: blue purpose-built; teal build on one machine, run and debug on another; gold five resources and change; green modules behind interfaces, and the prototype is not the product. Step 5: a dark end band with the startup timeline in miniature (power on → reset vector → startup code → main()), the closing line, and "Purpose-Built · video 1 of 11".',
    mo: ['What makes a system embedded?', 'Purpose-built for one job.', 'Built on one machine, run and debugged on another.', 'Five resources, always short; change is the hardest.', 'Modules behind interfaces; the prototype is not the product.', 'Every program starts before main().'],
    vo: "So, what makes a system embedded? {s1} It's purpose-built for one job: narrow hardware, and software that may need to be deterministic, real-time, fault-tolerant, or quick to stop. {s2} You build on one machine, and run and debug on another, with a cross-compiler, a debug probe, few hardware breakpoints, and printf that shifts the timing. {s3} Five resources are always short, and change is the hardest constraint: trade them, measure them, design for likely change. {s4} Modules behind interfaces, tested early, optimised last, and the prototype is not the product. {s5} Every embedded program starts long before main. Knowing the hardware well enough to see that is where the craft begins.",
    why: 'The video in four lines, ending on the before-main picture.',
    svg: () => {
      const R = (f, y, c, title, body) => frag(f, R_(40, y - 22, 10, 50, c, 0.9, { rx: 2, sw: 0 }) + t(66, y - 2, title, { s: 20, w: 700 }) + t(66, y + 22, body, { s: 15, c: 'p' }));
      const tl = ['power on', 'reset vector', 'startup code', 'main()'], tc = ['a', 'rd', 'ex', 'ex'];
      let x = 0; const ws = tl.map(l => pill.width(l, 14, 1)), tot = ws.reduce((a, b) => a + b, 0) + 3 * 40;
      x = 500 - tot / 2;
      const strip = tl.map((l, i) => { const s = pill(x, 444, l, tc[i], { s: 14, m: 1, h: 28 }) + (i < 3 ? arr(x + ws[i] + 6, 458, x + ws[i] + 34, 458, 'd', { sw: 2, h: 8 }) : ''); x += ws[i] + 40; return s; }).join('');
      return hd('What makes a system embedded?') +
        R(1, 112, 'ex', 'Purpose-built for one job', 'narrower hardware; software that may be deterministic, real-time, fault-tolerant, or quick to stop') +
        R(2, 186, 'pf', 'Built on one machine, run and debugged on another', 'a cross-compiler, a debug probe on a JTAG-style interface, few hardware breakpoints, printf that shifts timing') +
        R(3, 260, 'a', 'Five resources are always short, and change is the hardest', 'RAM, code space, cycles, power, peripherals: trade them, measure them, design for likely change') +
        R(4, 334, 'g', 'Modules behind interfaces, tested early, optimised last', 'and the prototype is not the product') +
        frag(5, R_(0, 412, 1000, 150.5, BG, 0.97, { rx: 0, sw: 0 }) + strip +
          t(500, 506, 'Every embedded program starts long before main().', { a: 'middle', s: 22, w: 700 }) +
          t(500, 540, 'Purpose-Built · video 1 of 11', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
