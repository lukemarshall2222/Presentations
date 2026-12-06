/* Drawing helpers for storyboard frame sketches.
   Every helper returns an SVG string in a 1000 x 562.5 viewBox.
   Pure functions: no DOM access, so they can be tested in Node. */
(function (G) {
  const P = {
    b: '#6aa9ff',  // program / executable code
    a: '#ffbf5e',  // properties, specs, theorem statements
    v: '#b39dff',  // ghost / proof code
    g: '#5fd99a',  // automated engine, success
    r: '#ff6b6b',  // counterexample, failure
    i: '#ebe7e0',  // ink
    d: '#8b919c',  // dim ink
    k: '#343a46',  // hairline
    mc: '#ff9f6b', // family: model checkers
    dv: '#5fd3e0', // family: deductive verifiers
    pa: '#ee8fd8', // family: proof assistants
    in: '#8b919c', // intro / synthesis
  };
  const col = c => P[c] || c || P.i;
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const n1 = v => Math.round(v * 10) / 10;

  // text; '\n' makes extra lines
  function t(x, y, s, o = {}) {
    const size = o.s || 18;
    const lines = String(s).split('\n');
    const body = lines.length === 1 ? e(s) : lines.map((l, i) => `<tspan x="${x}" dy="${i ? size * 1.25 : 0}">${e(l)}</tspan>`).join('');
    return `<text x="${x}" y="${y}" font-size="${size}" fill="${col(o.c)}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 500}"` +
      `${o.m ? ' class="mono" xml:space="preserve"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}` +
      `${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}${o.it ? ' font-style="italic"' : ''}>${body}</text>`;
  }

  function box(x, y, w, h, c = 'k', o = {}) {
    const C = col(c);
    const lc = o.lc || (c === 'k' || c === 'd' ? 'i' : c);
    const ls = o.ls || 18;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx != null ? o.rx : 10}" fill="${o.fill || C}" fill-opacity="${o.fo != null ? o.fo : 0.14}" stroke="${C}" stroke-width="${o.sw || 2}"${o.dash ? ' stroke-dasharray="6 5"' : ''}/>` +
      (o.l != null ? t(x + w / 2, y + h / 2 + ls * 0.36, o.l, { a: 'middle', c: lc, s: ls, w: o.lw || 600, m: o.lm }) : '');
  }

  function pill(x, y, label, c = 'a', o = {}) {
    const s = o.s || 14;
    const w = o.w || label.length * s * 0.56 + 26;
    return box(x, y, w, o.h || 32, c, { rx: (o.h || 32) / 2, l: label, ls: s, fo: o.fo, lw: 600 });
  }
  pill.width = (label, s = 14) => label.length * s * 0.56 + 26;

  // code card; line prefixes: "a|" colour key, "+N" fragment index
  function code(x, y, lines, o = {}) {
    const fs = o.s || 15, lh = fs * 1.45, cw = fs * 0.6;
    const L = lines.map(l => {
      let c = 'b', s = l;
      const m = /^([a-z]{1,2})\|/.exec(s);
      if (m && P[m[1]]) { c = m[1]; s = s.slice(m[0].length); }
      let f = null;
      const fm = /^\+(\d)/.exec(s);
      if (fm) { f = +fm[1]; s = s.slice(2); }
      return { c, s, f };
    });
    const w = o.w || Math.max(...L.map(l => l.s.length)) * cw + 32;
    const h = L.length * lh + 22;
    let out = o.title ? t(x + 2, y - 9, o.title, { s: 13, c: 'd' }) : '';
    out += `<rect x="${x}" y="${y}" width="${n1(w)}" height="${n1(h)}" rx="10" fill="#1b1f27" stroke="${P.k}" stroke-width="1.5"/>`;
    L.forEach((l, i) => {
      const line = t(x + 16, n1(y + 11 + fs + i * lh), l.s, { s: fs, c: l.c, m: 1 });
      out += l.f ? frag(l.f, line) : line;
    });
    return out;
  }
  code.size = (lines, s = 15) => {
    const L = lines.map(l => l.replace(/^[a-z]{1,2}\|/, '').replace(/^\+\d/, ''));
    return { w: Math.max(...L.map(l => l.length)) * s * 0.6 + 32, h: lines.length * s * 1.45 + 22 };
  };

  function arr(x1, y1, x2, y2, c = 'd', o = {}) {
    const C = col(c), a = Math.atan2(y2 - y1, x2 - x1), h = o.h || 11;
    const p = [[x2, y2], [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)]];
    return `<line x1="${x1}" y1="${y1}" x2="${n1(x2 - 7 * Math.cos(a))}" y2="${n1(y2 - 7 * Math.sin(a))}" stroke="${C}" stroke-width="${o.sw || 2.5}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>` +
      `<polygon points="${p.map(q => q.map(n1).join(',')).join(' ')}" fill="${C}"/>`;
  }

  function line(x1, y1, x2, y2, c = 'k', o = {}) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col(c)}" stroke-width="${o.sw || 2}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="5 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  }

  function g(inner, o = {}) {
    const tr = [];
    if (o.x != null || o.y != null) tr.push(`translate(${o.x || 0} ${o.y || 0})`);
    if (o.k) tr.push(`scale(${o.k})`);
    return `<g${tr.length ? ` transform="${tr.join(' ')}"` : ''}${o.op != null ? ` opacity="${o.op}"` : ''}>${inner}</g>`;
  }

  const frag = (i, inner, cls = '') => `<g class="fragment${cls ? ' ' + cls : ''}" data-fragment-index="${i}">${inner}</g>`;
  const fragOut = (i, inner) => frag(i, inner, 'fade-out');

  // the solver "machine": a box with one eye
  function mach(x, y, o = {}) {
    const C = col(o.c || 'g'), k = o.k || 1;
    const body = `<rect x="-48" y="-38" width="96" height="76" rx="14" fill="${C}" fill-opacity=".16" stroke="${C}" stroke-width="2.5"/>` +
      `<circle cx="0" cy="-8" r="15" fill="#111318" stroke="${C}" stroke-width="2.5"/><circle cx="${o.look != null ? o.look : 4}" cy="-8" r="6" fill="${C}"/>` +
      `<rect x="-26" y="16" width="52" height="7" rx="3" fill="${C}" opacity=".55"/>` +
      `<rect x="-36" y="38" width="10" height="9" rx="2" fill="${C}"/><rect x="26" y="38" width="10" height="9" rx="2" fill="${C}"/>`;
    return g(body, { x, y, k, op: o.op }) + (o.l ? t(x, y + 72 * k, o.l, { a: 'middle', c: o.lc || o.c || 'g', s: o.ls || 15, w: 600 }) : '');
  }

  // "you": the human
  function you(x, y, o = {}) {
    const k = o.k || 1, d = '#16181d';
    const body = `<path d="M-26 32 Q-29 -24 0 -26 Q29 -24 26 32 Z" fill="${P.i}"/>` +
      `<circle cx="-8" cy="-6" r="3.6" fill="${d}"/><circle cx="8" cy="-6" r="3.6" fill="${d}"/>` +
      `<path d="M-6 7 Q0 12 6 7" stroke="${d}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    return g(body, { x, y, k }) + (o.l ? t(x, y + 56 * k, o.l, { a: 'middle', s: 14, c: 'd' }) : '');
  }

  // the Lean kernel: small, strict, magnifying glass
  function kern(x, y, o = {}) {
    const k = o.k || 1, c = '#c9d1dc', d = '#16181d';
    const body = `<rect x="-22" y="-28" width="44" height="56" rx="9" fill="${c}"/>` +
      `<rect x="-13" y="-17" width="26" height="4" rx="2" fill="${d}"/>` +
      `<circle cx="-8" cy="-3" r="3.2" fill="${d}"/><circle cx="8" cy="-3" r="3.2" fill="${d}"/>` +
      `<line x1="-6" y1="12" x2="6" y2="12" stroke="${d}" stroke-width="2.5" stroke-linecap="round"/>` +
      `<line x1="20" y1="6" x2="33" y2="18" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="42" cy="27" r="13" fill="#111318" fill-opacity=".6" stroke="${c}" stroke-width="4"/>`;
    return g(body, { x, y, k });
  }

  // the Trap: open bowl with teeth, or closed jaws
  function trap(x, y, o = {}) {
    const k = o.k || 1, C = col(o.c || 'r');
    let teeth = 'M-30 0';
    for (let i = 0; i < 8; i++) teeth += ` l3.75 -9 l3.75 9`;
    const open = `<path d="M-34 0 A34 26 0 0 0 34 0" fill="${C}" fill-opacity=".18" stroke="${C}" stroke-width="3"/>` +
      `<path d="${teeth}" fill="none" stroke="${C}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<line x1="-44" y1="0" x2="44" y2="0" stroke="${C}" stroke-width="3" stroke-linecap="round"/>`;
    let zig = 'M-26 0';
    for (let i = 0; i < 7; i++) zig += ` l3.7 ${i % 2 ? 7 : -7} l3.7 ${i % 2 ? -7 : 7}`;
    const closed = `<ellipse cx="0" cy="0" rx="32" ry="22" fill="${C}" fill-opacity=".22" stroke="${C}" stroke-width="3"/>` +
      `<path d="${zig}" fill="none" stroke="${C}" stroke-width="2.5" stroke-linejoin="round"/>`;
    return g(o.closed ? closed : open, { x, y, k, op: o.op });
  }

  function stamp(x, y, s, c = 'g', o = {}) {
    const size = o.s || 22, w = s.length * size * 0.66 + 34, h = size * 1.9;
    return `<g transform="rotate(${o.r != null ? o.r : -7} ${x} ${y})"><rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${n1(h)}" rx="6" fill="#111318" fill-opacity=".6" stroke="${col(c)}" stroke-width="3.5"/>` +
      t(x, n1(y + size * 0.36), s, { a: 'middle', c, s: size, w: 800 }) + '</g>';
  }

  function door(x, y, label, c, o = {}) {
    const C = col(c);
    let s = `<rect x="${x}" y="${y}" width="130" height="200" rx="8" fill="#0d0f13" stroke="${C}" stroke-width="3"/>`;
    if (o.open) {
      s += `<rect x="${x + 4}" y="${y + 4}" width="122" height="192" rx="6" fill="${C}" fill-opacity=".08"/>` + (o.inner || '') +
        `<polygon points="${x + 3},${y + 3} ${x + 34},${y + 20} ${x + 34},${y + 184} ${x + 3},${y + 197}" fill="${C}" fill-opacity=".45"/>`;
    } else {
      s += `<rect x="${x + 7}" y="${y + 7}" width="116" height="186" rx="6" fill="${C}" fill-opacity=".22"/>` +
        `<rect x="${x + 20}" y="${y + 22}" width="90" height="70" rx="4" fill="none" stroke="${C}" stroke-opacity=".5" stroke-width="2"/>` +
        `<rect x="${x + 20}" y="${y + 108}" width="90" height="70" rx="4" fill="none" stroke="${C}" stroke-opacity=".5" stroke-width="2"/>` +
        `<circle cx="${x + 110}" cy="${y + 100}" r="5" fill="${C}"/>`;
    }
    return s + t(x + 65, y + 230, label, { a: 'middle', c, s: 15, w: 600 });
  }

  // obligation / info card; body lines in mono unless o.sans
  function card(x, y, w, h, title, body = [], c = 'a', o = {}) {
    return box(x, y, w, h, c, { fo: o.fo != null ? o.fo : 0.11, fill: o.fill }) +
      t(x + 14, y + 26, title, { c: o.tc || c, s: o.ts || 15, w: 700 }) +
      body.map((b, i) => t(x + 14, y + 50 + i * (o.lh || 20), b, { s: o.bs || 13, m: !o.sans, c: o.bc || 'i' })).join('');
  }

  // pipeline rail across the top of a tool section
  function rail(stages, act = -1, y = 22) {
    const n = stages.length, gap = 8, W = 960, w = (W - (n - 1) * gap) / n;
    const acts = Array.isArray(act) ? act : [act];
    return stages.map((s, i) => {
      const x = 20 + i * (w + gap), on = acts.includes(i);
      const fs = Math.min(12.5, (w - 10) / (s.length * 0.58));
      return `<rect x="${n1(x)}" y="${y - 13}" width="${n1(w)}" height="26" rx="13" fill="${on ? P.a : '#20242c'}" stroke="${on ? P.a : P.k}" stroke-width="1.5"/>` +
        t(n1(x + w / 2), n1(y + fs * 0.36), s, { a: 'middle', s: n1(fs), c: on ? '#16181d' : 'd', w: 700 });
    }).join('') + `<line x1="20" y1="${y + 24}" x2="980" y2="${y + 24}" stroke="${P.k}" stroke-width="1"/>`;
  }

  // ID card for a tool
  function idcard(x, y, k, d) {
    const W = 460, fc = col(d.fc);
    const H = 108 + d.rows.reduce((a, r) => a + 22 + r[1].split('\n').length * 20 + 18, 0) - 12;
    let s = `<rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="#1b1f27" stroke="${fc}" stroke-width="2.5"/>` +
      `<path d="M0 16 Q0 0 16 0 L${W - 16} 0 Q${W} 0 ${W} 16 L${W} 76 L0 76 Z" fill="${fc}"/>` +
      t(22, 50, d.name, { s: 32, w: 800, c: '#16181d' }) +
      `<rect x="${W - 22 - d.fam.length * 8 - 20}" y="24" width="${d.fam.length * 8 + 20}" height="30" rx="15" fill="#16181d" fill-opacity=".85"/>` +
      t(W - 22 - (d.fam.length * 8 + 20) / 2, 44, d.fam, { a: 'middle', s: 14, w: 700, c: fc });
    let yy = 108;
    d.rows.forEach(([lab, val]) => {
      s += t(22, yy, lab, { s: 13, c: 'd', w: 700 }) + t(22, yy + 22, val, { s: 16, c: 'i' });
      yy += 22 + val.split('\n').length * 20 + 18;
    });
    return g(s, { x, y, k });
  }

  // number line with ticks; marks: [frac, label, colour, r]
  function nl(x, y, w, o = {}) {
    let s = '';
    if (o.lit) s += `<rect x="${n1(x + w * o.lit[0])}" y="${y - 22}" width="${n1(Math.max(3, w * (o.lit[1] - o.lit[0])))}" height="44" rx="4" fill="${P.a}" opacity=".18"/>`;
    s += line(x, y, x + w, y, 'd');
    const ticks = o.ticks != null ? o.ticks : 20;
    for (let i = 0; i <= ticks; i++) s += line(n1(x + w * i / ticks), y - 5, n1(x + w * i / ticks), y + 5, 'k', { sw: 1.5 });
    (o.m || []).forEach(m => {
      s += `<circle cx="${n1(x + w * m[0])}" cy="${y}" r="${m[3] || 5}" fill="${col(m[2] || 'g')}"/>`;
      if (m[1]) s += t(n1(x + w * m[0]), y + 30, m[1], { a: 'middle', s: 13, c: m[2] || 'd' });
    });
    return s;
  }

  function check(x, y, c = 'g', s = 22) { return t(x, y, '✓', { a: 'middle', s, c, w: 800 }); }

  function dice(x, y, k = 1) {
    const dot = (a, b) => `<circle cx="${a}" cy="${b}" r="3" fill="#16181d"/>`;
    return g(`<rect x="-15" y="-15" width="30" height="30" rx="6" fill="${P.i}"/>` + dot(-7, -7) + dot(0, 0) + dot(7, 7), { x, y, k });
  }

  function strike(x1, y, x2, c = 'r') { return line(x1, y, x2, y, c, { sw: 3 }); }

  // ---- Meeting-point freeze-frames, reused in S8 and S9 ----
  function mp1(x, y, k = 1, o = {}) {
    let s = `<circle cx="-118" cy="-34" r="32" fill="${P.b}" fill-opacity=".22" stroke="${P.b}" stroke-width="2.5"/>` + t(-118, -28, 'code', { a: 'middle', s: 15, c: 'b', w: 700 }) +
      `<circle cx="-118" cy="46" r="32" fill="${P.a}" fill-opacity=".22" stroke="${P.a}" stroke-width="2.5"/>` + t(-118, 53, '¬P', { a: 'middle', s: 19, c: 'r', w: 800 }) +
      arr(-84, -24, -34, -6, 'd', { sw: 2 }) + arr(-84, 36, -34, 18, 'd', { sw: 2 }) +
      `<rect x="-28" y="-50" width="156" height="104" rx="12" fill="#2a2f3a" stroke="#9aa3ad" stroke-width="2"/>`;
    ['(x₁ ∨ ¬x₂ ∨ x₉)', '(¬x₃ ∨ x₄)', '(x₂ ∨ ¬x₇)', '(¬x₁ ∨ x₈)'].forEach((c, i) => { s += t(50, -22 + i * 21, c, { a: 'middle', s: 12.5, m: 1, c: '#c9ced6' }); });
    s += t(50, 76, 'one formula', { a: 'middle', s: 14, c: 'd' });
    if (o.rust) s += pill(60, -86, '+ Rust', 'mc', { s: 13, h: 26 });
    return g(s, { x, y, k });
  }

  function mp2(x, y, k = 1, o = {}) {
    let s = `<rect x="-150" y="-56" width="112" height="112" rx="10" fill="${P.b}" fill-opacity=".16" stroke="${P.b}" stroke-width="2.5"/>`;
    for (let i = 0; i < 5; i++) s += `<rect x="-136" y="${-40 + i * 18}" width="${[70, 54, 80, 46, 62][i]}" height="7" rx="3" fill="${P.b}" opacity="${0.75 - i * 0.12}"/>`;
    s += `<rect x="-160" y="-56" width="7" height="112" rx="3" fill="${P.a}"/><rect x="-35" y="-56" width="7" height="112" rx="3" fill="${P.a}"/>` +
      t(-156, -66, 'requires', { s: 11, c: 'a', w: 700 }) + t(-46, 74, 'ensures', { s: 11, c: 'a', w: 700 });
    const ys = [-58, -14, 30];
    const labels = o.labels || ['entry', 'preserve', 'exit'];
    ys.forEach((yy, i) => {
      s += arr(-22, 0, 24, yy + 14, 'a', { sw: 1.8, h: 8 }) +
        box(28, yy, 104, 30, 'a', { fo: 0.14, rx: 7 }) + t(40, yy + 20, '✓ ' + labels[i], { s: 13, c: 'a', w: 700 });
    });
    if (o.portfolio) {
      [-42, 0, 42].forEach((yy, i) => { s += `<circle cx="166" cy="${yy}" r="12" fill="${P.g}" fill-opacity="${0.25 + i * 0.2}" stroke="${P.g}" stroke-width="2"/>`; });
      s += line(132, -43, 154, -42, 'g', { sw: 1.5 }) + line(132, 1, 154, 0, 'g', { sw: 1.5 }) + line(132, 45, 154, 42, 'g', { sw: 1.5 });
    }
    return g(s, { x, y, k });
  }

  function mp3(x, y, k = 1) {
    const s = box(-140, -92, 280, 184, 'v', { fo: 0.12, rx: 18 }) + t(-124, -70, 'proof term', { s: 13, c: 'v', w: 700 }) +
      box(-108, -56, 216, 118, 'a', { fo: 0.12, rx: 14 }) + t(-94, -36, 'theorem = a type', { s: 13, c: 'a', w: 700 }) +
      box(-72, -18, 144, 56, 'b', { fo: 0.2, rx: 10 }) + t(0, 15, 'program', { a: 'middle', s: 15, c: 'b', w: 700 }) +
      t(0, 82, 'proof : theorem', { a: 'middle', s: 13, m: 1, c: 'i' });
    return g(s, { x, y, k });
  }

  G.SB_DRAW = { P, col, e, t, box, pill, code, arr, line, g, frag, fragOut, mach, you, kern, trap, stamp, door, card, rail, idcard, nl, check, dice, strike, mp1, mp2, mp3 };
})(typeof window !== 'undefined' ? window : globalThis);
