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

  /* ---- Motifs for "Checking the Chatbot" ---- */
  P.p = '#c9ced6'; // paper: natural-language text

  // a page of English: grey ruled lines, optional title and highlighted line indices
  function page(x, y, w, h, o = {}) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#e9e5dd" fill-opacity="${o.fo != null ? o.fo : 0.1}" stroke="${P.p}" stroke-width="2"/>`;
    if (o.title) s += t(x + 14, y + 24, o.title, { s: o.ts || 13, c: 'p', w: 700 });
    const top = y + (o.title ? 40 : 18), n = Math.max(1, Math.floor((h - (top - y) - 12) / 14)), hl = o.hl || [];
    for (let i = 0; i < n; i++) {
      const lw = (w - 28) * [0.92, 0.78, 0.86, 0.6, 0.9, 0.7][i % 6];
      s += `<rect x="${x + 14}" y="${top + i * 14}" width="${n1(lw)}" height="5" rx="2.5" fill="${hl.includes(i) ? col(o.hc || 'a') : P.p}" opacity="${hl.includes(i) ? 0.95 : 0.35}"/>`;
    }
    return s;
  }

  // chat bubble; side 'u' (user, right, grey) or 'b' (bot, left, violet)
  function bubble(x, y, w, s, o = {}) {
    const lines = String(s).split('\n'), fs = o.s || 15, h = lines.length * fs * 1.3 + 20, bot = o.side !== 'u';
    const C = col(o.c || (bot ? 'v' : 'p'));
    const tail = bot ? `<path d="M${x + 14} ${y + h - 2} l-12 12 l22 -12 z" fill="${C}" fill-opacity=".18" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>`
      : `<path d="M${x + w - 14} ${y + h - 2} l12 12 l-22 -12 z" fill="${C}" fill-opacity=".18" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>`;
    return tail + `<rect x="${x}" y="${y}" width="${w}" height="${n1(h)}" rx="14" fill="${C}" fill-opacity=".14" stroke="${C}" stroke-width="2"/>` +
      t(x + 16, y + 10 + fs, lines.join('\n'), { s: fs, c: o.tc || 'i' });
  }

  // an LLM: rounded head, antenna, two eyes; violet unless told otherwise
  function bot(x, y, o = {}) {
    const C = col(o.c || 'v'), k = o.k || 1;
    const body = `<line x1="0" y1="-34" x2="0" y2="-24" stroke="${C}" stroke-width="2.5"/><circle cx="0" cy="-37" r="4" fill="${C}"/>` +
      `<rect x="-26" y="-24" width="52" height="42" rx="13" fill="${C}" fill-opacity=".2" stroke="${C}" stroke-width="2.5"/>` +
      `<circle cx="-9" cy="-4" r="4.5" fill="${C}"/><circle cx="9" cy="-4" r="4.5" fill="${C}"/>` +
      (o.hat ? `<path d="M-22 -24 L0 -44 L22 -24 Z" fill="${col(o.hat)}" opacity=".9"/>` : '') +
      `<rect x="-17" y="20" width="34" height="16" rx="5" fill="${C}" fill-opacity=".2" stroke="${C}" stroke-width="2"/>`;
    return g(body, { x, y, k, op: o.op }) + (o.l ? t(x, y + 56 * k, o.l, { a: 'middle', s: o.ls || 13, c: o.lc || 'd' }) : '');
  }

  // receipt tape: rows [label, amount, colour?]; zigzag bottom; total row bold
  function receipt(x, y, rows, o = {}) {
    const w = o.w || 220, lh = 22, h = rows.length * lh + 30;
    let zz = `M${x} ${y} H${x + w} V${y + h}`;
    for (let i = 0; i < 10; i++) zz += ` l${-w / 20} 7 l${-w / 20} -7`;
    let s = `<path d="${zz} Z" fill="#e9e5dd" fill-opacity=".1" stroke="${col(o.c || 'p')}" stroke-width="2" stroke-linejoin="round"/>`;
    if (o.title) s += t(x + w / 2, y - 10, o.title, { a: 'middle', s: 13, c: o.tc || 'd', w: 700 });
    rows.forEach(([l, v, c], i) => {
      const last = i === rows.length - 1 && o.total !== false;
      if (last) s += line(x + 12, y + 14 + i * lh, x + w - 12, y + 14 + i * lh, 'd', { sw: 1, dash: 1 });
      s += t(x + 12, y + 30 + i * lh, l, { s: 13, c: c || 'p', w: last ? 800 : 500 }) + t(x + w - 12, y + 30 + i * lh, v, { s: 13, c: c || 'i', m: 1, a: 'end', w: last ? 800 : 500 });
    });
    return s;
  }

  // the Translation Bridge: two sagging ropes and planks between x1 and x2
  function bridge(x1, x2, y, o = {}) {
    const C = col(o.c || 'v'), sag = o.sag || 26, mid = (x1 + x2) / 2;
    let s = `<path d="M${x1} ${y - 18} Q${mid} ${y - 18 + sag} ${x2} ${y - 18}" fill="none" stroke="${C}" stroke-width="2" opacity=".7"/>` +
      `<path d="M${x1} ${y} Q${mid} ${y + sag} ${x2} ${y}" fill="none" stroke="${C}" stroke-width="2.5"/>`;
    const n = o.planks || 9;
    for (let i = 1; i < n; i++) {
      const tt = i / n, px = x1 + (x2 - x1) * tt, py = y + sag * 2 * tt * (1 - tt);
      s += `<line x1="${n1(px)}" y1="${n1(py - 18 + sag * 0 )}" x2="${n1(px)}" y2="${n1(py)}" stroke="${C}" stroke-width="1.5" opacity=".5"/>` +
        `<rect x="${n1(px - 7)}" y="${n1(py - 2)}" width="14" height="5" rx="2" fill="${C}" opacity=".8"/>`;
    }
    return s + (o.l ? t(mid, y + sag + 30, o.l, { a: 'middle', s: 13, c: o.lc || 'v', w: 700 }) : '');
  }

  // a courier: small violet figure carrying an envelope
  function courier(x, y, o = {}) {
    const C = col(o.c || 'v');
    const body = `<circle cx="0" cy="-22" r="9" fill="${C}"/><path d="M-11 12 Q-12 -10 0 -11 Q12 -10 11 12 Z" fill="${C}" fill-opacity=".75"/>` +
      `<rect x="6" y="-8" width="20" height="14" rx="2" fill="#e9e5dd" stroke="${C}" stroke-width="1.5"/><path d="M6 -8 L16 0 L26 -8" fill="none" stroke="${C}" stroke-width="1.5"/>`;
    return g(body, { x, y, k: o.k || 1, op: o.op }) + (o.l ? t(x + 6, y + 34, o.l, { a: 'middle', s: 12, c: o.lc || 'v', w: 700 }) : '');
  }

  // the seven findings, with fixed colours
  const VERDICT = {
    VALID: 'g', INVALID: 'r', SATISFIABLE: 'a', IMPOSSIBLE: 'r',
    'TRANSLATION AMBIGUOUS': 'v', 'NO TRANSLATIONS': 'd', 'TOO COMPLEX': 'd',
  };
  function verdict(x, y, name, o = {}) {
    let s = stamp(x, y, name, VERDICT[name] || 'i', { s: o.s || 18, r: o.r });
    if (name === 'IMPOSSIBLE') s += `<path d="M${x - 10} ${y - 20} l8 14 l-6 6 l9 18" fill="none" stroke="${P.r}" stroke-width="2.5" transform="rotate(${o.r != null ? o.r : -7} ${x} ${y})"/>`;
    return s;
  }

  // entailment as pictures: region R = worlds allowed by M ∧ P, circle C = worlds where C holds
  function venn(x, y, kind, o = {}) {
    const k = o.k || 1;
    let s = `<rect x="-90" y="-62" width="180" height="124" rx="12" fill="none" stroke="${P.k}" stroke-width="1.5"/>` +
      `<circle cx="14" cy="0" r="46" fill="${P.a}" fill-opacity=".14" stroke="${P.a}" stroke-width="2"/>` + t(48, -40, 'C', { s: 14, c: 'a', w: 800 });
    const R = { VALID: [14, 0, 20], INVALID: [-58, 0, 18], SATISFIABLE: [-30, 0, 24] }[kind];
    if (R) s += `<circle cx="${R[0]}" cy="${R[1]}" r="${R[2]}" fill="${P.b}" fill-opacity=".35" stroke="${P.b}" stroke-width="2"/>`;
    else s += t(-50, 6, '∅', { a: 'middle', s: 26, c: 'r', w: 800 });
    s += t(0, 84, o.l || kind, { a: 'middle', s: 13, c: VERDICT[kind] || 'i', w: 800 });
    if (o.f) s += t(0, 102, o.f, { a: 'middle', s: 12, c: 'd', m: 1 });
    return g(s, { x, y, k });
  }

  // confidence badge
  function conf(x, y, s, c = 'g') {
    return `<circle cx="${x}" cy="${y}" r="20" fill="${col(c)}" fill-opacity=".18" stroke="${col(c)}" stroke-width="2.5"/>` + t(x, y + 5, s, { a: 'middle', s: 13, c, w: 800, m: 1 });
  }

  // scatter plot: recall (x) vs soundness (y); pts [recall, soundness, label, colour, frag]
  function scatter(x, y, w, h, pts, o = {}) {
    const y0 = o.ymin || 82, y1 = o.ymax || 100, X = r => x + w * r / 100, Y = s => y + h - h * (s - y0) / (y1 - y0);
    let s = line(x, y + h, x + w, y + h, 'd') + line(x, y, x, y + h, 'd') +
      t(x + w / 2, y + h + 34, 'recall: correct answers approved (%)', { a: 'middle', s: 12, c: 'd' }) +
      t(x - 40, y + h / 2, 'soundness (%)', { a: 'middle', s: 12, c: 'd', r: -90 });
    [0, 25, 50, 75, 100].forEach(v => { s += t(X(v), y + h + 16, String(v), { a: 'middle', s: 11, c: 'd' }); });
    for (let v = y0; v <= y1; v += 4) s += t(x - 8, Y(v) + 4, String(v), { a: 'end', s: 11, c: 'd' });
    s += line(x, Y(99), x + w, Y(99), 'g', { dash: 1, sw: 1.5 }) + t(x + w, Y(99) - 6, '99% line', { a: 'end', s: 11, c: 'g', w: 700 });
    pts.forEach(([r, sd, l, c, f, off]) => {
      const [dx, dy, an] = off || [11, 4, 'start']; // label offset and anchor
      const dot = `<circle cx="${n1(X(r))}" cy="${n1(Y(sd))}" r="${o.r || 7}" fill="${col(c || 'd')}"/>` + (l ? t(n1(X(r) + dx), n1(Y(sd) + dy), l, { s: 11.5, c: c || 'd', w: 600, a: an }) : '');
      s += f ? frag(f, dot) : dot;
    });
    return s;
  }

  // trust tower: blocks bottom-up [label, colour, width]
  function tower(x, y, blocks, o = {}) {
    const h = o.h || 44, gap = 6;
    return blocks.map(([l, c, w], i) => {
      const bw = w || 300, yy = y - (i + 1) * (h + gap);
      const b = box(x - bw / 2, yy, bw, h, c, { fo: 0.2, l, ls: 14 });
      return o.frag != null && o.frag + i > 0 ? frag(o.frag + i, b) : b; // frag: 0 keeps the bottom block static
    }).join('');
  }

  // a meter: arc from 0 to value (0..1)
  function gauge(x, y, v, label, c = 'g', o = {}) {
    const r = o.r || 56, a = Math.PI * (1 - v), ex = x + r * Math.cos(a), ey = y - r * Math.sin(a);
    return `<path d="M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y}" fill="none" stroke="${P.k}" stroke-width="10" stroke-linecap="round"/>` +
      `<path d="M${x - r} ${y} A${r} ${r} 0 0 1 ${n1(ex)} ${n1(ey)}" fill="none" stroke="${col(c)}" stroke-width="10" stroke-linecap="round"/>` +
      t(x, y - 8, o.v || `${Math.round(v * 100)}%`, { a: 'middle', s: 20, c, w: 800 }) + t(x, y + 26, label, { a: 'middle', s: 13, c: 'd', w: 600 });
  }

  G.SB_DRAW = { P, col, e, t, box, pill, code, arr, line, g, frag, fragOut, mach, you, kern, trap, stamp, door, card, rail, idcard, nl, check, dice, strike, mp1, mp2, mp3,
    page, bubble, bot, receipt, bridge, courier, verdict, VERDICT, venn, conf, scatter, tower, gauge };
})(typeof window !== 'undefined' ? window : globalThis);
