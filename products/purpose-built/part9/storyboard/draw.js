/* Drawing helpers for the Purpose-Built storyboards (shared by all eleven videos: change it in kit/ and copy it to every
   part with kit/new-part.py). The generic kit (text, boxes, arrows, steps, the countdown ring, terminals, panels, notes,
   status chips, switches) plus a C code card and a hardware-and-signals kit: the board (mcu), parts (led, button, res,
   cap, gnd, vcc, wire, ic), registers (reg), the scope (scope, wave, analog), software structure (layers, mod,
   lifeline, msg, vtable) and flat icons. Roles and colours follow OUTLINE.md §11.
   Every helper returns an SVG string in a 1000 x 562.5 viewBox.
   Pure functions: no DOM access, so they can be tested in Node. */
(function (G) {
  const P = {
    ex: '#6aa9ff', // software you write: C code, modules, the application
    pf: '#5ec4b6', // interfaces and abstraction layers: APIs, HALs, drivers, adapters, function pointers
    s: '#9aa3b5',  // hardware bodies: the microcontroller, peripherals, boards, chips; terminals
    cu: '#e08a5b', // pins, wires and traces (copper)
    sp: '#b39dff', // registers and bits: bit rows, masks, hex values, register names in code
    a: '#ffbf5e',  // signals and time: waveforms, voltages, clock ticks, timer counts, durations; highlights; the ring
    rd: '#ee8fd8', // interrupts and events: IRQ lines, ISRs, the vector table, a button press arriving
    g: '#5fd99a',  // works, passes ✓
    r: '#ff6b6b',  // fails, a fault, smoke ✗
    tr: '#e08a5b', // (alias of cu)
    l: '#b39dff',  // (alias of sp)
    b: '#6aa9ff',  // (alias of ex)
    sw: '#e8c35a', // switches, lit when on
    i: '#ebe7e0',  // ink
    d: '#8b919c',  // dim ink
    p: '#c9ced6',  // paper
    k: '#343a46',  // hairline
    kw: '#8fb4d9', // C keywords and types
    pp: '#8fb4d9', // preprocessor directives (#define, #include)
    st: '#b9d3a5', // C strings and chars; the toy icon uses 'ty'
    nu: '#e8c9a0', // decimal numbers in code
    ty: '#d9b48f', // the toy (a bear-like robot)
  };
  const col = c => P[c] || c || P.i;
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const n1 = v => Math.round(v * 10) / 10;
  const BG = '#13151a'; // an opaque ground for overlays (between the storyboard's #111318 and the deck's #16181d)

  // t(x, y, s, o): text; '\n' makes extra lines; '{c|word}' tints one word; o: s size, c colour, a anchor, w weight, m mono, op, r rotate, it italic, lh
  function t(x, y, s, o = {}) {
    const size = o.s || 18;
    const lines = String(s).split('\n');
    const mk = str => str.split(/(\{[a-z]{1,2}\|[^}]*\})/).map(q => { const m = /^\{([a-z]{1,2})\|([^}]*)\}$/.exec(q); return m && P[m[1]] ? `<tspan fill="${col(m[1])}">${e(m[2])}</tspan>` : e(q); }).join('');
    const body = lines.length === 1 ? mk(String(s)) : lines.map((l, i) => `<tspan x="${n1(x)}" dy="${i ? n1(size * (o.lh || 1.25)) : 0}">${mk(l)}</tspan>`).join('');
    return `<text x="${n1(x)}" y="${n1(y)}" font-size="${size}" fill="${col(o.c)}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 500}"` +
      `${o.m ? ' class="mono" xml:space="preserve"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}` +
      `${o.r ? ` transform="rotate(${o.r} ${n1(x)} ${n1(y)})"` : ''}${o.it ? ' font-style="italic"' : ''}>${body}</text>`;
  }

  // box(x, y, w, h, c, o): a rounded box; o: l label, ls label size, lc, lw, lm mono label, fo fill opacity, rx, sw, dash, op, fill
  function box(x, y, w, h, c = 'k', o = {}) {
    const C = col(c);
    const lc = o.lc || (c === 'k' || c === 'd' ? 'i' : c);
    const ls = o.ls || 18;
    return `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx != null ? o.rx : 10}" fill="${o.fill || C}" fill-opacity="${o.fo != null ? o.fo : 0.14}" stroke="${C}" stroke-width="${o.sw || 2}"${o.dash ? ' stroke-dasharray="6 5"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>` +
      (o.l != null ? t(n1(x + w / 2), n1(y + h / 2 + ls * 0.36), o.l, { a: 'middle', c: lc, s: ls, w: o.lw || 600, m: o.lm, op: o.op }) : '');
  }

  // pill(x, y, label, c, o): a rounded tag; o: s, w, h, m mono, fo, op, dash. pill.width(label, s, m)
  function pill(x, y, label, c = 'a', o = {}) {
    const s = o.s || 14;
    const w = o.w || pill.width(label, s, o.m);
    return box(x, y, w, o.h || 30, c, { rx: (o.h || 30) / 2, l: label, ls: s, fo: o.fo, lw: 600, lm: o.m, op: o.op, dash: o.dash });
  }
  pill.width = (label, s = 14, m) => label.length * s * (m ? 0.6 : 0.56) + 26;

  // arr(x1, y1, x2, y2, c, o): an arrow; o: sw, h head size, dash, op
  function arr(x1, y1, x2, y2, c = 'd', o = {}) {
    const C = col(c), a = Math.atan2(y2 - y1, x2 - x1), h = o.h || 11;
    const p = [[x2, y2], [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)]];
    return `<g${o.op != null ? ` opacity="${o.op}"` : ''}><line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2 - 7 * Math.cos(a))}" y2="${n1(y2 - 7 * Math.sin(a))}" stroke="${C}" stroke-width="${o.sw || 2.5}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>` +
      `<polygon points="${p.map(q => q.map(n1).join(',')).join(' ')}" fill="${C}"/></g>`;
  }

  // line(x1, y1, x2, y2, c, o): o: sw, dash, op
  function line(x1, y1, x2, y2, c = 'k', o = {}) {
    return `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${col(c)}" stroke-width="${o.sw || 2}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="5 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  }

  // g(inner, o): a group; o: x, y translate, k scale, id, cls, op
  function g(inner, o = {}) {
    const tr = [];
    if (o.x != null || o.y != null) tr.push(`translate(${n1(o.x || 0)} ${n1(o.y || 0)})`);
    if (o.k) tr.push(`scale(${o.k})`);
    return `<g${o.id ? ` id="${o.id}"` : ''}${o.cls ? ` class="${o.cls}"` : ''}${tr.length ? ` transform="${tr.join(' ')}"` : ''}${o.op != null ? ` opacity="${o.op}"` : ''}>${inner}</g>`;
  }

  // frag(i, inner): step i. In the storyboard, a reveal.js fragment; in the deck (G.SB_DECK), <g class="sf" data-f="i">.
  // step 0 means "on screen from the start": no wrapper. fragOut(i, inner): fades out at step i.
  const frag = (i, inner, cls = '') => !i ? inner : G.SB_DECK
    ? `<g class="sf${cls === 'fade-out' ? ' sf-out' : ''}" data-f="${i}">${inner}</g>`
    : `<g class="fragment${cls ? ' ' + cls : ''}" data-fragment-index="${i}">${inner}</g>`;
  const fragOut = (i, inner) => frag(i, inner, 'fade-out');

  // stamp(x, y, s, c, o): a tilted rubber stamp; o: s size, r rotation
  function stamp(x, y, s, c = 'g', o = {}) {
    const size = o.s || 22, w = s.length * size * 0.66 + 34, h = size * 1.9;
    return `<g class="stamp" transform="rotate(${o.r != null ? o.r : -7} ${x} ${y})"><rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${n1(h)}" rx="6" fill="#111318" fill-opacity=".7" stroke="${col(c)}" stroke-width="3.5"/>` +
      t(x, n1(y + size * 0.36), s, { a: 'middle', c, s: size, w: 800 }) + '</g>';
  }

  // ring(x, y, n, o): the countdown ring for a pause beat (gold); always ring(930, 62, 4, { l: 'pause · 4 s' })
  // in the deck it starts full; the countdown drains .arc (stroke-dashoffset 0 → data-c) and steps .num
  function ring(x, y, n = 4, o = {}) {
    const r = o.r || 28, C = n1(2 * Math.PI * r), frac = o.frac != null ? o.frac : G.SB_DECK ? 1 : 0.66;
    return `<g class="cring" data-x="${x}" data-y="${y}" data-c="${C}"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3a3f4a" stroke-width="5"/>` +
      `<circle class="arc" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.a}" stroke-width="5" stroke-dasharray="${C} ${C}" stroke-dashoffset="${n1(C * (1 - frac))}" transform="rotate(-90 ${x} ${y})" stroke-linecap="round"/>` +
      `<text class="num" x="${x}" y="${n1(y + 9)}" font-size="26" fill="${P.a}" text-anchor="middle" font-weight="800">${n}</text>` + (o.l ? t(x, n1(y + r + 20), o.l, { a: 'middle', s: 13, c: 'a' }) : '') + '</g>';
  }

  // check(x, y, c, s) ✓ · cross(x, y, c, s) ✗ · spark(x, y, c, r): a burst (a fault, smoke)
  const check = (x, y, c = 'g', s = 22) => `<g class="ck">${t(x, y, '✓', { a: 'middle', s, c, w: 800 })}</g>`;
  const cross = (x, y, c = 'r', s = 22) => `<g class="x">${t(x, y, '✗', { a: 'middle', s, c, w: 800 })}</g>`;
  function spark(x, y, c = 'r', r = 10) {
    return '<g class="spark">' + [0, 45, 90, 135, 180, 225, 270, 315].map(d => {
      const a = d * Math.PI / 180;
      return line(x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, x + Math.cos(a) * r, y + Math.sin(a) * r, c, { sw: 2.5 });
    }).join('') + `<circle cx="${x}" cy="${y}" r="${n1(r * 0.28)}" fill="${col(c)}"/></g>`;
  }

  /* ================= the C code card ================= */
  const CKW = /^(void|int|char|unsigned|signed|short|long|float|double|const|volatile|static|extern|struct|union|enum|typedef|if|else|for|while|do|switch|case|default|break|continue|return|sizeof|goto|inline|register|auto|uint8_t|uint16_t|uint32_t|uint64_t|int8_t|int16_t|int32_t|int64_t|bool|true|false|NULL|size_t|TRUE|FALSE)$/;
  const CAPS = /^_*[A-Z][A-Z0-9_]+$/;
  // hl(src, st): one line of C as tspans. st carries an open /* comment across lines ({ blk: true }).
  function hl(src, st = {}) {
    const span = (s, c, x = '') => s ? `<tspan fill="${col(c)}"${x}>${e(s)}</tspan>` : '';
    const IT = ' font-style="italic"';
    let out = '', s = String(src);
    if (st.blk) {
      const k = s.indexOf('*/');
      if (k < 0) return span(s, 'd', IT);
      out += span(s.slice(0, k + 2), 'd', IT); s = s.slice(k + 2); st.blk = false;
    }
    const pm = /^(\s*)(#\s*[a-z]+)(.*)$/.exec(s);
    if (pm) {
      out += e(pm[1]) + span(pm[2], 'pp', ' font-weight="700"');
      if (/include/.test(pm[2])) { const k = pm[3].indexOf('//'); return out + span(k < 0 ? pm[3] : pm[3].slice(0, k), 'st') + (k < 0 ? '' : span(pm[3].slice(k), 'd', IT)); }
      s = pm[3];
    }
    const re = /(\/\/.*$)|(\/\*.*?(?:\*\/|$))|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(0[xX][0-9a-fA-F]+[uUlL]*|0[bB][01]+[uUlL]*)|([0-9]+(?:\.[0-9]+)?[uUlLfF]*)|([A-Za-z_][A-Za-z0-9_]*)|(\s+|.)/g;
    let m;
    while ((m = re.exec(s))) {
      if (m[1]) out += span(m[1], 'd', IT);
      else if (m[2]) { out += span(m[2], 'd', IT); st.blk = !(m[2].length >= 4 && m[2].endsWith('*/')); }
      else if (m[3]) out += span(m[3], 'st');
      else if (m[4]) out += span(m[4], 'sp');
      else if (m[5]) out += span(m[5], 'nu');
      else if (m[6]) out += CKW.test(m[6]) ? span(m[6], 'kw') : CAPS.test(m[6]) ? span(m[6], 'sp') : e(m[6]);
      else out += e(m[7]);
    }
    return out;
  }
  // the gutter roles: a application (blue), i interface (teal), r register access (lilac), s ISR (rose); anything else none
  const GUT = { a: 'ex', i: 'pf', r: 'sp', s: 'rd' };
  const cline = l => {
    let s = l, f = null, c = null;
    const fm = /^\+(\d+)/.exec(s);
    if (fm) { f = +fm[1]; s = s.slice(fm[0].length); }
    const cm = /^([a-z]{1,2})\|/.exec(s);
    if (cm && P[cm[1]]) { c = cm[1]; s = s.slice(cm[0].length); }
    return { s, f, c };
  };
  // cc(x, y, lines, o): a C code card. A line may start '+N' (it appears at step N), then 'X|' (whole line in palette colour X).
  // o: s font size (14–18), gut one role letter per line (see GUT), hl [line indexes] highlighted in hc (default 'a'),
  //    dim [line indexes], w width, title (above the card), tc title colour, bc border colour, only: 'hl' draws just the highlight bars
  function cc(x, y, lines, o = {}) {
    const fs = o.s || 14, lh = fs * 1.5, cw = fs * 0.6;
    const L = lines.map(cline);
    const w = o.w || Math.max(...L.map(l => l.s.length)) * cw + 32;
    const h = L.length * lh + 18;
    if (o.only === 'hl') return (o.hl || []).map(i => `<rect class="rhl" data-i="${i}" x="${n1(x + 6)}" y="${n1(y + 9 + i * lh - 1)}" width="${n1(w - 12)}" height="${n1(lh)}" rx="4" fill="${col(o.hc || 'a')}" fill-opacity=".16"/>`).join('');
    let out = o.title ? t(x + 2, y - 8, o.title, { s: 13, c: o.tc || 'd', m: o.tm }) : '';
    out += `<rect class="rsbg" x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="10" fill="#1b1f27" stroke="${col(o.bc || 'k')}" stroke-width="1.5"/>`;
    const st = {};
    L.forEach((l, i) => {
      const ly = n1(y + 9 + fs + i * lh);
      let row = `<g class="rl" data-i="${i}">`;
      const gm = o.gut && GUT[o.gut[i]];
      if (gm) row += `<rect class="gut" x="${n1(x + 5)}" y="${n1(ly - fs - 1)}" width="4" height="${n1(lh)}" rx="2" fill="${col(gm)}"/>`;
      if (o.hl && o.hl.includes(i)) row += `<rect class="rhl" data-i="${i}" x="${n1(x + 6)}" y="${n1(ly - fs - 1)}" width="${n1(w - 12)}" height="${n1(lh)}" rx="4" fill="${col(o.hc || 'a')}" fill-opacity=".14"/>`;
      row += `<text x="${n1(x + 16)}" y="${ly}" font-size="${fs}" class="mono" xml:space="preserve" fill="${col(l.c || 'i')}"${o.dim && o.dim.includes(i) ? ' opacity=".4"' : ''}>${l.c ? e(l.s) : hl(l.s, st)}</text></g>`;
      out += l.f ? frag(l.f, row) : row;
    });
    return out;
  }
  // cc.size(lines, s) → { w, h }; cc.ly(y, i, s) centre y of line i; cc.cx(x, c, s) x of column c
  cc.size = (lines, s = 14) => {
    const L = lines.map(l => cline(l).s);
    return { w: Math.max(...L.map(l => l.length)) * s * 0.6 + 32, h: lines.length * s * 1.5 + 18 };
  };
  cc.ly = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  cc.cx = (x, c, s = 14) => n1(x + 16 + c * s * 0.6);
  const rs = cc; // the older name

  // code(x, y, lines, c, o): a code card with every line in one colour (a shell script, a linker map, pseudo-code)
  function code(x, y, lines, c = 's', o = {}) {
    return cc(x, y, lines.map(l => { const m = /^(\+\d+)?(.*)$/.exec(l); return (m[1] || '') + (/^[a-z]{1,2}\|/.test(m[2]) ? m[2] : c + '|' + m[2]); }), o);
  }

  /* ================= terminals, panels, notes ================= */
  // tty(x, y, w, h, rows, o): a terminal; rows are strings or arrays of [text, colour]; o: s, title, f { row: step }
  function tty(x, y, w, h, rows, o = {}) {
    const fs = o.s || 14, lh = fs * 1.45;
    let out = `<rect class="ttybg" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#0d0f13" stroke="${P.s}" stroke-opacity=".6" stroke-width="1.5"/>` +
      [0, 1, 2].map(i => `<circle cx="${x + 16 + i * 14}" cy="${y + 13}" r="4" fill="${P.s}" opacity=".45"/>`).join('') +
      (o.title ? t(x + w / 2, y + 18, o.title, { a: 'middle', s: 13, c: 'd', m: 1 }) : '');
    rows.forEach((r, i) => {
      const ry = n1(y + 30 + fs + i * lh);
      const body = Array.isArray(r) ? r.map(([s, c]) => `<tspan fill="${col(c || 'p')}">${e(s)}</tspan>`).join('') : e(r);
      const row = `<g class="tr" data-i="${i}"><text x="${x + 14}" y="${ry}" font-size="${fs}" class="mono" xml:space="preserve" fill="${P.p}">${body}</text></g>`;
      out += o.f && o.f[i] ? frag(o.f[i], row) : row;
    });
    return out;
  }
  // panel(x, y, w, rows, o): a tinted panel of mono lines ('+N' and 'X|' prefixes as in cc); o: c (default lilac), s, title. panel.h(n, s, title)
  function panel(x, y, w, rows, o = {}) {
    const fs = o.s || 13, lh = fs * 1.5, h = rows.length * lh + 22 + (o.title ? 18 : 0);
    let s = box(x, y, w, h, o.c || 'l', { fo: 0.07, rx: 8 }) + (o.title ? t(x + 12, y + 20, o.title, { s: 13, c: o.c || 'l', w: 700, m: 1 }) : '');
    rows.forEach((r, i) => {
      const { s: txt, f, c } = cline(r);
      const row = `<g class="pr" data-i="${i}">` + t(x + 12, n1(y + 12 + (o.title ? 18 : 0) + fs + i * lh), txt, { s: fs, c: c || 'p', m: 1 }) + '</g>';
      s += f ? frag(f, row) : row;
    });
    return s;
  }
  panel.h = (n, s = 13, title) => n * s * 1.5 + 22 + (title ? 18 : 0);

  // note(x, y, w, h, text, c, o): a sticky note; o: s, tc
  const note = (x, y, w, h, text, c = 'a', o = {}) => box(x, y, w, h, c, { fo: 0.1, rx: 4 }) + t(x + 12, y + 24, text, { s: o.s || 14, c: o.tc || 'i', lh: 1.35 });

  // banner(text, o): a takeaway strip across the foot of the frame; o: y (default 500), label (default 'In plain words'), c
  function banner(text, o = {}) {
    const y = o.y || 500, c = o.c || 'g';
    return box(24, y, 952, 46, c, { fo: 0.08 }) + t(44, y + 29, o.label || 'In plain words', { s: 14, c, w: 700 }) + t(o.tx || 168, y + 29, text, { s: 16 });
  }

  // cells(x, y, vals, o): a row (o.vert: column) of value cells, e.g. a buffer or memory; o: w, h, gap, c, s, fo, hi { i: colour }, tc { i: colour }. cells.w(n, o)
  function cells(x, y, vals, o = {}) {
    const w = o.w || 46, h = o.h || 40, gap = o.gap != null ? o.gap : 4, c = o.c || 'ex';
    return vals.map((v, i) => {
      const cx = o.vert ? x : x + i * (w + gap), cy = o.vert ? y + i * (h + gap) : y;
      const C = (o.hi && o.hi[i]) || c;
      return box(cx, cy, w, h, C, { fo: o.fo != null ? o.fo : 0.1, rx: 6, sw: o.hi && o.hi[i] ? 2.4 : 1.6 }) +
        t(cx + w / 2, cy + h / 2 + (o.s || 17) * 0.36, String(v), { a: 'middle', s: o.s || 17, m: 1, c: (o.tc && o.tc[i]) || o.tcol || 'i', w: 600 });
    }).join('');
  }
  cells.w = (n, o = {}) => n * (o.w || 46) + (n - 1) * (o.gap != null ? o.gap : 4);

  /* ================= status chips and switches ================= */
  // sw(x, y, on, o): a toggle switch, gold with the knob right when on; o: k scale, c, l name under it, ls, lc, lm (mono, default true)
  function sw(x, y, on, o = {}) {
    const k = o.k || 1, w = 34 * k, h = 18 * k, C = col(on ? (o.c || 'sw') : 'd');
    return `<g class="sw" data-on="${on ? 1 : 0}"><rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${n1(h)}" rx="${n1(h / 2)}" fill="${C}" fill-opacity="${on ? 0.3 : 0.12}" stroke="${C}" stroke-width="2"/>` +
      `<circle cx="${n1(on ? x + w / 2 - h / 2 : x - w / 2 + h / 2)}" cy="${y}" r="${n1(h / 2 - 3)}" fill="${C}"/></g>` +
      (o.l ? t(x, n1(y + h / 2 + 17), o.l, { a: 'middle', s: o.ls || 13, c: o.lc || (on ? 'i' : 'd'), m: o.lm !== false, w: 600 }) : '');
  }
  // status chips: chip(x, y, k, o) with k one of ST's keys (or any text, dim); o: l relabel, s, h, w. chip.w(k, s, l)
  const ST = {
    pass: ['pass', 'g'], fail: ['fail', 'r'], ok: ['works', 'g'], fault: ['fault', 'r'],
    on: ['on', 'g'], off: ['off', 'd'], high: ['HIGH', 'a'], low: ['LOW', 'd'],
    set: ['set', 'sp'], clear: ['clear', 'd'], input: ['input', 'pf'], output: ['output', 'ex'],
    pending: ['pending', 'rd'], enabled: ['enabled', 'rd'], disabled: ['disabled', 'd'], todo: ['to do', 'a'],
  };
  function chip(x, y, k, o = {}) {
    const [name, c] = ST[k] || [k, 'd'];
    return `<g class="chip" data-k="${k}">` + pill(x, y, o.l || name, o.c || c, { s: o.s || 13, h: o.h || 26, fo: 0.2, w: o.w }) + '</g>';
  }
  chip.w = (k, s = 13, l) => pill.width(l || (ST[k] || [k])[0], s);

  // verdict(x, y, res, o): ✓ PASS (green), ✗ FAIL (red), ? (gold) for anything unknown; o: l label (false: none), s, ls, dx
  function verdict(x, y, res, o = {}) {
    const R = String(res).toUpperCase();
    const ok = ['PASS', 'OK', 'WORKS', 'SUCCESS', 'PASSED'].includes(R), bad = ['FAIL', 'FAILED', 'FAULT', 'ERROR'].includes(R);
    const c = ok ? 'g' : bad ? 'r' : 'a', mark = ok ? '✓' : bad ? '✗' : '?';
    return `<g class="vd">` + t(x, y, mark, { a: 'middle', s: o.s || 22, c, w: 800 }) + (o.l !== false ? t(x + (o.dx || 16), y - 1, o.l || res, { s: o.ls || 14, c, w: 700, m: 1 }) : '') + '</g>';
  }

  /* ================= the board and its parts ================= */
  const R_ = (x, y, w, h, c, fo = 0.16, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx != null ? o.rx : 4}" fill="${col(o.fill || c)}" fill-opacity="${fo}" stroke="${col(c)}" stroke-width="${o.sw != null ? o.sw : 2}"${o.dash ? ' stroke-dasharray="5 5"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const C_ = (x, y, r, c, fo = 0.16, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${o.fill === 'none' ? 'none' : col(o.fill || c)}" fill-opacity="${fo}" stroke="${col(c)}" stroke-width="${o.sw != null ? o.sw : 2}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const PA = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  // pl(pts, c, o): a polyline through [x, y] points; o: sw, fill (closes it), fo, dash, op
  function pl(pts, c = 'd', o = {}) {
    const tag = o.fill ? 'polygon' : 'polyline';
    return `<${tag} points="${pts.map(q => q.map(n1).join(',')).join(' ')}" fill="${o.fill ? col(o.fill) : 'none'}"${o.fill ? ` fill-opacity="${o.fo != null ? o.fo : 0.14}"` : ''} stroke="${col(c)}" stroke-width="${o.sw || 2}" stroke-linejoin="round" stroke-linecap="round"${o.dash ? ' stroke-dasharray="5 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  }
  // samp(f, a, b, n): n + 1 samples of f(u) for u from a to b
  const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  // rotate a symbol drawn horizontally about (x, y) to vertical (top → bottom; a = -90 turns it the other way)
  const vert = (s, x, y, v, a = 90) => v ? `<g transform="rotate(${a} ${n1(x)} ${n1(y)})">${s}</g>` : s;

  // a package with pin stubs (shared by mcu and ic): o.pins { l, r, t, b }, each a count or an array of pin labels (l, r top → bottom; t, b left → right)
  const SIDES = ['l', 'r', 't', 'b'];
  function pkgPins(x, y, w, h, o) {
    const pins = o.pins || {}, pitch = o.pitch || 32, len = o.len || 16, out = {};
    for (const sd of SIDES) {
      const v = pins[sd];
      const labs = !v ? [] : typeof v === 'number' ? Array(v).fill('') : v;
      const n = labs.length, vt = sd === 'l' || sd === 'r', step = Math.min(pitch, (vt ? h - 16 : w - 16) / Math.max(n, 1));
      out[sd] = labs.map((lab, i) => {
        const off = (i - (n - 1) / 2) * step;
        if (sd === 'l') return { lab, x0: x, y0: y + h / 2 + off, x1: x - len, y1: y + h / 2 + off };
        if (sd === 'r') return { lab, x0: x + w, y0: y + h / 2 + off, x1: x + w + len, y1: y + h / 2 + off };
        if (sd === 't') return { lab, x0: x + w / 2 + off, y0: y, x1: x + w / 2 + off, y1: y - len };
        return { lab, x0: x + w / 2 + off, y0: y + h, x1: x + w / 2 + off, y1: y + h + len };
      });
    }
    return out;
  }
  function pkg(x, y, w, h, o) {
    const pins = pkgPins(x, y, w, h, o), hi = o.hi || {};
    let s = '';
    for (const sd of SIDES) for (const p of pins[sd]) {
      const C = hi[p.lab] || 'cu', vt = sd === 'l' || sd === 'r', pw = hi[p.lab] ? 7 : 6;
      s += vt ? R_(Math.min(p.x0, p.x1), p.y0 - pw / 2, Math.abs(p.x1 - p.x0), pw, C, 0.9, { rx: 1.5, sw: 0 })
              : R_(p.x0 - pw / 2, Math.min(p.y0, p.y1), pw, Math.abs(p.y1 - p.y0), C, 0.9, { rx: 1.5, sw: 0 });
    }
    s += R_(x, y, w, h, o.c || 's', o.fo != null ? o.fo : 0.14, { rx: o.rx != null ? o.rx : 8, sw: 2.5 }) + C_(x + 13, y + 13, 4, o.c || 's', 0.7, { sw: 0 });
    const ps = o.ps || 13;
    for (const sd of SIDES) for (const p of pins[sd]) {
      if (!p.lab) continue;
      const C = hi[p.lab] || o.pc || 'cu';
      if (sd === 'l') s += t(x + 9, p.y0 + ps * 0.36, p.lab, { s: ps, m: 1, c: C, w: 600 });
      else if (sd === 'r') s += t(x + w - 9, p.y0 + ps * 0.36, p.lab, { s: ps, m: 1, c: C, w: 600, a: 'end' });
      else if (sd === 't') s += t(p.x0, y + ps + 7, p.lab, { s: ps, m: 1, c: C, w: 600, a: 'middle' });
      else s += t(p.x0, y + h - 9, p.lab, { s: ps, m: 1, c: C, w: 600, a: 'middle' });
    }
    if (o.l) s += t(x + w / 2, y + h / 2 + (o.ls || 20) * 0.36 - (o.sub ? 9 : 0), o.l, { a: 'middle', s: o.ls || 20, c: o.lc || 'p', w: 800 });
    if (o.sub) s += t(x + w / 2, y + h / 2 + (o.ls || 20) * 0.36 + 12, o.sub, { a: 'middle', s: 13, c: 'd', m: o.sm });
    return s;
  }
  const mcuSize = (o = {}) => {
    const P_ = o.pins || {}, n = k => !P_[k] ? 0 : typeof P_[k] === 'number' ? P_[k] : P_[k].length, pitch = o.pitch || 32;
    return { w: o.w || Math.max(220, Math.max(n('t'), n('b')) * pitch + 40), h: o.h || Math.max(130, Math.max(n('l'), n('r')) * pitch + 24) };
  };
  // mcu(x, y, o): the board's microcontroller, (x, y) its top-left corner. A slate body labelled o.l (default 'MCU') and o.sub,
  // copper pins o.pins { l: ['P1.0', …], r, t, b } with their labels inside the body; o.hi { 'P1.0': 'a' } colours a pin; o: w, h, pitch, len, ls
  const mcu = (x, y, o = {}) => { const { w, h } = mcuSize(o); return pkg(x, y, w, h, { l: 'MCU', ...o }); };
  mcu.size = mcuSize;
  // mcu.pin(x, y, o, side, i) → [x, y] of the outer tip of pin i on side 'l' | 'r' | 't' | 'b' (or give the pin's label as i)
  mcu.pin = (x, y, o, side, i) => { const { w, h } = mcuSize(o); const ps = pkgPins(x, y, w, h, o)[side]; const p = typeof i === 'string' ? ps.find(q => q.lab === i) : ps[i]; return [n1(p.x1), n1(p.y1)]; };
  // ic(x, y, w, h, label, o): a peripheral chip (flash, sensor, ADC) with pin stubs; o.pins as for mcu (default 3 unlabelled a side), o.sub, o.c
  const ic = (x, y, w, h, label, o = {}) => pkg(x, y, w, h, { pins: { l: 3, r: 3 }, ls: 17, pitch: 22, len: 12, ...o, l: label });
  // ic.pin(x, y, w, h, o, side, i) → [x, y] of a pin tip
  ic.pin = (x, y, w, h, o, side, i) => { const ps = pkgPins(x, y, w, h, { pins: { l: 3, r: 3 }, pitch: 22, len: 12, ...o })[side]; const p = typeof i === 'string' ? ps.find(q => q.lab === i) : ps[i]; return [n1(p.x1), n1(p.y1)]; };

  // wire(pts, o): a copper polyline through [x, y] points; o: c (e.g. 'a' while it carries a signal), sw, dash, op, j [[x, y], …] junction dots, ends (dots at both ends)
  function wire(pts, o = {}) {
    const c = o.c || 'cu';
    const dots = [...(o.j || []), ...(o.ends ? [pts[0], pts[pts.length - 1]] : [])];
    return pl(pts, c, { sw: o.sw || 2.5, dash: o.dash, op: o.op }) + dots.map(([x, y]) => C_(x, y, 4.2, c, 1, { sw: 0 })).join('');
  }
  // elbow(a, b, first) → points for a right-angled wire from a to b; first 'h' (default: across, then up/down) or 'v'
  const elbow = (a, b, first = 'h') => first === 'h' ? [a, [b[0], a[1]], b] : [a, [a[0], b[1]], b];

  // two-terminal parts are drawn about their centre (x, y), horizontal, ends at x ± len/2 (default 64); o.v draws them vertical (ends at y ± len/2).
  // X.ends(x, y, o) → [[x1, y1], [x2, y2]] for wiring (left/top first).
  const ends = (x, y, o = {}) => { const L = (o.len || 64) / 2; return o.v ? [[x, y - L], [x, y + L]] : [[x - L, y], [x + L, y]]; };
  const lead = (x, y, L, a, b) => line(x - L, y, x - a, y, 'cu', { sw: 2.5 }) + line(x + b, y, x + L, y, 'cu', { sw: 2.5 });
  const lab2 = (x, y, o, dy = 30, dx = 22) => o.l ? (o.v ? t(x + (o.lx || dx), y + 5, o.l, { s: o.ls || 14, m: o.lm !== false, c: o.lc || 'p', w: 600 }) : t(x, y - (o.ly || dy), o.l, { a: 'middle', s: o.ls || 14, m: o.lm !== false, c: o.lc || 'p', w: 600 })) : '';

  // led(x, y, o): an LED symbol, anode left (top when o.v); o: on, c (default 'r'), len, l label, v
  function led(x, y, o = {}) {
    const L = (o.len || 64) / 2, c = o.c || 'r', on = !!o.on;
    const sym = lead(x, y, L, 12, 10) +
      `<polygon points="${n1(x - 12)},${n1(y - 12)} ${n1(x - 12)},${n1(y + 12)} ${n1(x + 9)},${y}" fill="${col(on ? c : 's')}" fill-opacity="${on ? 0.9 : 0.1}" stroke="${col(on ? c : 's')}" stroke-width="2.2" stroke-linejoin="round"/>` +
      line(x + 10, y - 12, x + 10, y + 12, on ? c : 's', { sw: 2.6 });
    // two light arrows, up and to the right of the symbol, whichever way it points
    const ax = o.v ? x + 12 : x - 2, ay = o.v ? y + 2 : y - 14, AC = on ? c : 'd';
    const rays = [0, 1].map(k => arr(ax + k * (o.v ? 0 : 9), ay + k * (o.v ? 9 : 0), ax + k * (o.v ? 0 : 9) + 11, ay + k * (o.v ? 9 : 0) - 11, AC, { sw: 1.8, h: 6, op: on ? 1 : 0.5 })).join('');
    return (on ? C_(x, y, 30, c, 0.13, { sw: 0 }) : '') + vert(sym, x, y, o.v) + rays + lab2(x, y, o, 32, 36);
  }
  led.ends = ends;

  // button(x, y, o): a push button, contacts open (released) or bridged (o.pressed); o: len, l, v, c (bar colour when pressed, default 'cu')
  function button(x, y, o = {}) {
    const L = (o.len || 64) / 2, pr = !!o.pressed, by = pr ? y - 4 : y - 15, C = pr ? (o.c || 'cu') : 's';
    const sym = lead(x, y, L, 16, 16) + C_(x - 16, y, 3.6, 'cu', 1, { sw: 0 }) + C_(x + 16, y, 3.6, 'cu', 1, { sw: 0 }) +
      line(x - 22, by, x + 22, by, C, { sw: 3 }) + line(x, by, x, by - 11, 's', { sw: 2.5 }) + R_(x - 11, by - 17, 22, 6, 's', 0.6, { rx: 2, sw: 1.5 });
    return vert(sym, x, y, o.v, -90) + lab2(x, y, o, 40);
  }
  button.ends = ends;

  // res(x, y, o): a resistor (zigzag); o: len, l (e.g. '330 Ω'), v
  function res(x, y, o = {}) {
    const L = (o.len || 64) / 2, a = 18, z = [[x - a, y]];
    for (let i = 0; i < 6; i++) z.push([x - a + (i + 0.5) * (2 * a / 6), y + (i % 2 ? 8 : -8)]);
    z.push([x + a, y]);
    return vert(lead(x, y, L, a, a) + pl(z, 's', { sw: 2.4 }), x, y, o.v) + lab2(x, y, o, 18);
  }
  res.ends = ends;

  // cap(x, y, o): a capacitor (two plates); o: len, l, v
  function cap(x, y, o = {}) {
    const L = (o.len || 64) / 2;
    return vert(lead(x, y, L, 5, 5) + line(x - 5, y - 13, x - 5, y + 13, 's', { sw: 3 }) + line(x + 5, y - 13, x + 5, y + 13, 's', { sw: 3 }), x, y, o.v) + lab2(x, y, o, 22);
  }
  cap.ends = ends;

  // gnd(x, y, o): ground, its terminal at (x, y), the symbol below; o.l a label to the right
  const gnd = (x, y, o = {}) => line(x, y, x, y + 12, 'cu', { sw: 2.5 }) + line(x - 14, y + 12, x + 14, y + 12, 's', { sw: 2.5 }) +
    line(x - 9, y + 18, x + 9, y + 18, 's', { sw: 2.5 }) + line(x - 4, y + 24, x + 4, y + 24, 's', { sw: 2.5 }) +
    (o.l ? t(x + 20, y + 20, o.l, { s: 13, m: 1, c: 'd', w: 600 }) : '');
  // vcc(x, y, o): a supply rail, its terminal at (x, y), a bar and label (default 'VCC', e.g. '3.3 V') above
  const vcc = (x, y, o = {}) => line(x, y, x, y - 12, 'cu', { sw: 2.5 }) + line(x - 13, y - 12, x + 13, y - 12, 's', { sw: 2.8 }) +
    t(x, y - 20, o.l || 'VCC', { a: 'middle', s: 13, m: 1, c: o.lc || 'p', w: 600 });

  // motor(x, y, o): a DC motor, centre (x, y); o: r, c (default 's'), dir 1 / -1 adds a spin arrow (gold), l
  function motor(x, y, o = {}) {
    const r = o.r || 26, c = o.c || 's', rad = d => d * Math.PI / 180;
    let s = line(x + r, y, x + r + 18, y, c, { sw: 5 }) + C_(x, y, r, c, 0.16, { sw: 2.5 }) + t(x, y + 7, 'M', { a: 'middle', s: 20, c: 'p', w: 800 });
    if (o.dir) {
      const R = r + 10, a1 = o.dir > 0 ? 200 : -20, a2 = o.dir > 0 ? 320 : 100;
      const p = a => [x + R * Math.cos(rad(a)), y - R * Math.sin(rad(a))];
      const [x1, y1] = p(a1), [x2, y2] = p(a2), [x0, y0] = p(a2 - 8 * Math.sign(a2 - a1));
      s += `<path d="M${n1(x1)} ${n1(y1)} A${R} ${R} 0 0 ${o.dir > 0 ? 0 : 1} ${n1(x2)} ${n1(y2)}" fill="none" stroke="${col('a')}" stroke-width="3"/>` + arr(x0, y0, x2 + (x2 - x0), y2 + (y2 - y0), 'a', { sw: 0.1, h: 12 });
    }
    return s + (o.l ? t(x, y + r + 24, o.l, { a: 'middle', s: 13, c: 'd', w: 600 }) : '');
  }
  // battery(x, y, o): a battery, top-left (x, y), 78 × 36; o: c (default 'g'), l
  const battery = (x, y, o = {}) => { const c = o.c || 'g'; return R_(x, y, 70, 36, c, 0.12, { rx: 6 }) + R_(x + 70, y + 11, 8, 14, c, 0.5, { rx: 2 }) + R_(x + 6, y + 6, 40, 24, c, 0.5, { rx: 3, sw: 0 }) + (o.l ? t(x + 39, y + 56, o.l, { a: 'middle', s: 13, c: 'd', w: 600 }) : ''); };

  /* ================= registers and bits ================= */
  // hex(v, n) → '0x2C' (n bits, default 8); bin(v, n, o) → '0b00101100'; o.pre false drops '0b', o.g 4 puts a space every 4 bits
  const hex = (v, n = 8) => '0x' + (v >>> 0).toString(16).toUpperCase().padStart(Math.ceil(n / 4), '0');
  const bin = (v, n = 8, o = {}) => { let s = (v >>> 0).toString(2).padStart(n, '0').slice(-n); if (o.g) s = s.replace(new RegExp(`(?=(?:.{${o.g}})+$)`, 'g'), ' ').trim(); return (o.pre === false ? '' : '0b') + s; };
  // a register's bits as an array indexed by bit number: from a number, a string written MSB first ('00101100'), or an array MSB first
  const regBits = (v, n) => {
    if (v == null) return Array(n).fill(0);
    if (typeof v === 'number') return Array.from({ length: n }, (_, i) => n > 31 && i === 31 ? (v >>> 31) & 1 : (v >>> i) & 1);
    const a = typeof v === 'string' ? [...v.replace(/[^01]/g, '')].map(Number) : v.map(Number);
    return Array.from({ length: n }, (_, i) => a[a.length - 1 - i] || 0);
  };
  const regGeo = (o = {}) => {
    const n = o.n || 8;
    const cw = o.cw || (n <= 8 ? 46 : n <= 16 ? 36 : 22), ch = o.ch || (n <= 16 ? 40 : 34), gap = o.gap != null ? o.gap : (n <= 16 ? 3 : 2), ng = o.ng != null ? o.ng : (n <= 32 ? 7 : 0);
    // x offset of bit b's cell (bit n-1 at the left); an extra ng gap between nibbles
    const bx = b => { const i = n - 1 - b; return i * (cw + gap) + Math.floor(i / 4) * ng; };
    return { n, cw, ch, bx, w: bx(0) + cw };
  };
  // reg(x, y, o): a register as a row of bit cells, (x, y) the top-left of the leftmost cell (bit n-1); bit 0 at the right.
  // o: n 8 | 16 | 32, bits (number, or string/array MSB first), name (to the left; o.np 'top' puts it above), hi [bits] or { bit: colour }
  //    (default colour 'a'), lab per-bit labels (array MSB first, or { bit: text }), fields [{ hi, lo, l, c }] brackets under the cells,
  //    idx false hides the bit numbers, vals false hides the 0/1 digits, val true writes '= 0x…' to the right, c (default 'sp'),
  //    only [bits] draws just those cells on an opaque ground (an overlay for the next state), f { bit: step } puts a cell in a step
  function reg(x, y, o = {}) {
    const { n, cw, ch, bx, w } = regGeo(o), bits = regBits(o.bits, n), c = o.c || 'sp';
    const hi = Array.isArray(o.hi) ? Object.fromEntries(o.hi.map(b => [b, o.hc || 'a'])) : (o.hi || {});
    const ds = o.ds || Math.max(13, Math.min(18, Math.round(cw * 0.5)));
    let s = '';
    if (!o.only) {
      if (o.name) s += o.np === 'top' ? t(x, y - (o.idx === false ? 10 : 30), o.name, { s: o.ns || 16, m: 1, c, w: 700 })
                                    : t(x - 14, y + ch / 2 + (o.ns || 16) * 0.36, o.name, { a: 'end', s: o.ns || 16, m: 1, c, w: 700 });
      if (o.idx !== false) for (let b = 0; b < n; b++) s += t(x + bx(b) + cw / 2, y - 8, String(b), { a: 'middle', s: 13, m: 1, c: hi[b] ? hi[b] : 'd', w: hi[b] ? 700 : 500 });
    }
    for (let b = n - 1; b >= 0; b--) {
      if (o.only && !o.only.includes(b)) continue;
      const cx = x + bx(b), on = bits[b], H = hi[b];
      let cell = (o.only ? R_(cx, y, cw, ch, BG, 1, { rx: 5, sw: 0 }) : '') +
        R_(cx, y, cw, ch, H || c, on ? 0.5 : 0.06, { rx: 5, sw: H ? 2.8 : 1.5, fill: c });
      if (o.vals !== false) cell += t(cx + cw / 2, y + ch / 2 + ds * 0.36, String(on), { a: 'middle', s: ds, m: 1, c: on ? 'i' : 'd', w: on ? 700 : 500 });
      s += o.f && o.f[b] ? frag(o.f[b], cell) : cell;
    }
    if (o.only) return s;
    const labs = o.lab ? (Array.isArray(o.lab) ? Object.fromEntries(o.lab.map((l, i) => [n - 1 - i, l])) : o.lab) : {};
    for (const b in labs) if (labs[b]) s += t(x + bx(+b) + cw / 2, y + ch + 20, labs[b], { a: 'middle', s: o.lsz || 13, m: 1, c: hi[b] || 'p', w: 600 });
    for (const f of o.fields || []) {
      const x1 = x + bx(f.hi) + 2, x2 = x + bx(f.lo) + cw - 2, yy = y + ch + 8, C = f.c || 'p';
      s += PA(`M${n1(x1)} ${n1(yy - 4)} V${n1(yy)} H${n1(x2)} V${n1(yy - 4)}`, C, { sw: 1.8 }) + t((x1 + x2) / 2, yy + 18, f.l, { a: 'middle', s: f.s || 13, m: 1, c: C, w: 600 });
    }
    if (o.val) s += t(x + w + 16, y + ch / 2 + 6, '= ' + hex(bits.reduce((a, v, i) => a + v * 2 ** i, 0), n), { s: o.vs || 17, m: 1, c, w: 700 });
    return s;
  }
  // reg.w(o) total width · reg.h(o) cell height · reg.cx(x, o, bit) centre x of a bit's cell · reg.bits(v, n) → array by bit number
  reg.w = o => regGeo(o).w;
  reg.h = o => regGeo(o).ch;
  reg.cx = (x, o, b) => { const G_ = regGeo(o); return n1(x + G_.bx(b) + G_.cw / 2); };
  reg.bits = regBits;

  /* ================= signals: the scope, waves and traces ================= */
  // scope(x, y, w, h, o): a dark scope screen with a faint grid (o.nx × o.ny divisions, default 10 × 8) and centre graticule;
  // o: t time/div label and v volts/div label (under the screen), ch a channel tag inside the top-left (gold), c tag colour
  function scope(x, y, w, h, o = {}) {
    const nx = o.nx || 10, ny = o.ny || 8;
    let grid = '', ctr = '';
    for (let i = 1; i < nx; i++) grid += `M${n1(x + i * w / nx)} ${n1(y)} V${n1(y + h)} `;
    for (let j = 1; j < ny; j++) grid += `M${n1(x)} ${n1(y + j * h / ny)} H${n1(x + w)} `;
    const cx = x + w / 2, cy = y + h / 2;
    ctr = `M${n1(x)} ${n1(cy)} H${n1(x + w)} M${n1(cx)} ${n1(y)} V${n1(y + h)} `;
    for (let i = 1; i < nx * 5; i++) ctr += `M${n1(x + i * w / (nx * 5))} ${n1(cy - 3)} V${n1(cy + 3)} `;
    for (let j = 1; j < ny * 5; j++) ctr += `M${n1(cx - 3)} ${n1(y + j * h / (ny * 5))} H${n1(cx + 3)} `;
    let s = R_(x - 8, y - 8, w + 16, h + 16, 's', 0.08, { rx: 12, sw: 1.5, op: 0.9 }) + `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="4" fill="#0a0c10"/>` +
      `<path d="${grid}" fill="none" stroke="#2a313d" stroke-width="1" stroke-dasharray="2 4"/>` + `<path d="${ctr}" fill="none" stroke="#3b4453" stroke-width="1.2"/>`;
    if (o.ch) s += t(x + 10, y + 20, o.ch, { s: 13, m: 1, c: o.c || 'a', w: 700 });
    if (o.v) s += t(x, y + h + 26, o.v, { s: 13, m: 1, c: 'd' });
    if (o.t) s += t(x + w, y + h + 26, o.t, { s: 13, m: 1, c: 'd', a: 'end' });
    return s;
  }
  // scope.map(x, y, w, h) → (u, v) → [px, py] with u, v from 0 to 1 across the screen (v = 0 at the bottom)
  scope.map = (x, y, w, h) => (u, v) => [n1(x + u * w), n1(y + h - v * h)];
  // a level list [[t, level], …] (t from 0 to 1) from a spec string of equal slots ('0011101') or an edge list
  const levels = spec => {
    if (typeof spec === 'string') { const s = spec.replace(/[^01]/g, ''); return [...s].map((ch, i) => [i / s.length, +ch]).filter((p, i, a) => !i || p[1] !== a[i - 1][1]); }
    return spec.map(([u, v]) => [u, +v]);
  };
  // wave(x, y, w, h, spec, o): a digital waveform in the box (x, y, w, h), high at the top. spec: '0011101' (equal slots) or an
  // edge list [[t, level], …] with t from 0 to 1. o: c (default 'a'), sw, lab a label at the left (o.lc its colour), slope px per edge,
  // bounce n (true = 4) chatter pulses after each edge (o.bounceAt 'rise' | 'fall' | 'both'; o.bw chatter width px),
  // duty d or [d, …] draws PWM (spec ignored; o.periods, default 4) with each period's high share shaded, shade true shades every high part
  function wave(x, y, w, h, spec, o = {}) {
    const c = o.c || 'a', Y = v => v ? y : y + h;
    let L, shade = [];
    if (o.duty != null) {
      const np = o.periods || (Array.isArray(o.duty) ? o.duty.length : 4), D = j => Array.isArray(o.duty) ? o.duty[j % o.duty.length] : o.duty;
      L = [];
      for (let j = 0; j < np; j++) {
        const d = D(j);
        if (d > 0) L.push([j / np, 1]);
        if (d < 1) L.push([(j + d) / np, 0]);
        shade.push([j / np, (j + d) / np]);
      }
      L = L.filter((p, i, a) => !i || p[1] !== a[i - 1][1]);
    } else {
      L = levels(spec);
      if (o.shade) L.forEach(([u, v], i) => { if (v) shade.push([u, i + 1 < L.length ? L[i + 1][0] : 1]); });
    }
    const sl = o.slope || 0, nb = o.bounce === true ? 4 : o.bounce || 0, at = o.bounceAt || 'both';
    const pts = [[x, Y(L[0][1])]];
    for (let i = 1; i < L.length; i++) {
      const xe = x + L[i][0] * w, from = L[i - 1][1], to = L[i][1];
      pts.push([xe - sl / 2, Y(from)], [xe + sl / 2, Y(to)]);
      if (nb && (at === 'both' || (at === 'rise') === !!to)) {
        const next = i + 1 < L.length ? x + L[i + 1][0] * w : x + w, bw = Math.min(o.bw || 46, (next - xe) * 0.7);
        let xx = xe + sl / 2, k = 0;
        const steps = [];
        for (let j = 0; j < nb; j++) steps.push(0.68 ** j);
        const tot = steps.reduce((a, b) => a + b, 0) * 2;
        for (let j = 0; j < nb; j++) {
          const dw = bw * steps[j] / tot, amp = 1 - j / (nb + 0.6);
          const back = Y(to) + (Y(from) - Y(to)) * amp;
          xx += dw; pts.push([xx, Y(to)], [xx, back]);
          xx += dw; pts.push([xx, back], [xx, Y(to)]); k++;
        }
      }
    }
    pts.push([x + w, Y(L[L.length - 1][1])]);
    let s = shade.map(([u1, u2]) => u2 > u1 ? `<rect x="${n1(x + u1 * w)}" y="${n1(y)}" width="${n1((u2 - u1) * w)}" height="${n1(h)}" fill="${col(o.sc || c)}" fill-opacity="${o.so || 0.16}"/>` : '').join('');
    s += pl(pts, c, { sw: o.sw || 2.5, op: o.op });
    if (o.lab) s += t(x - 12, y + h / 2 + 5, o.lab, { a: 'end', s: o.ls || 14, m: 1, c: o.lc || c, w: 600 });
    return s;
  }
  // wave.x(x, w, spec, i) → x of the i-th slot boundary of a slot spec string ('0011101')
  wave.x = (x, w, spec, i) => n1(x + i * w / spec.replace(/[^01]/g, '').length);
  // analog(x, y, w, h, f, o): an analog trace y = f(u), u from 0 to 1 across the box; f returns -1 … 1 (centred), or 0 … 1 with o.uni.
  // o: c (default 'a'), sw, n samples, lab, op, dash
  function analog(x, y, w, h, f, o = {}) {
    const pts = samp(u => [x + u * w, o.uni ? y + h - f(u) * h : y + h / 2 - f(u) * h / 2], 0, 1, o.n || 160);
    return pl(pts, o.c || 'a', { sw: o.sw || 2.2, op: o.op, dash: o.dash }) + (o.lab ? t(x - 12, y + h / 2 + 5, o.lab, { a: 'end', s: o.ls || 14, m: 1, c: o.lc || o.c || 'a', w: 600 }) : '');
  }
  // tplot(x, y, w, h, o): bare time-plot axes (dim) with o.xl / o.yl labels; tplot.map = scope.map
  function tplot(x, y, w, h, o = {}) {
    return arr(x, y + h, x + w + 10, y + h, 'd', { sw: 1.8, h: 8 }) + arr(x, y + h, x, y - 10, 'd', { sw: 1.8, h: 8 }) +
      (o.xl ? t(x + w + 8, y + h + 20, o.xl, { a: 'end', s: 13, c: 'd', it: 1 }) : '') + (o.yl ? t(x + 8, y - 4, o.yl, { s: 13, c: 'd', it: 1 }) : '');
  }
  tplot.map = scope.map;

  /* ================= software structure ================= */
  const ROLE = { app: 'ex', if: 'pf', hw: 's', reg: 'sp', isr: 'rd', sig: 'a' };
  // mod(x, y, w, h, label, o): a module box in its role colour; o: c ('ex' default, or a role: app, if, hw, reg, isr), sub (a mono line
  // under the label, e.g. 'led.c'), ls, fo, dash (a module still to come)
  function mod(x, y, w, h, label, o = {}) {
    const c = ROLE[o.c] || o.c || 'ex', ls = o.ls || 17;
    return box(x, y, w, h, c, { fo: o.fo != null ? o.fo : 0.14, rx: 8, dash: o.dash, sw: 2 }) +
      t(x + w / 2, y + h / 2 + ls * 0.36 - (o.sub ? 9 : 0), label, { a: 'middle', s: ls, c: o.lc || (c === 's' ? 'p' : c), w: 700, m: o.lm }) +
      (o.sub ? t(x + w / 2, y + h / 2 + ls * 0.36 + 11, o.sub, { a: 'middle', s: 13, m: 1, c: 'd' }) : '');
  }
  // layers(x, y, w, names, o): a layering diagram, names listed top to bottom (application first, hardware last). Each name may be
  // 'key|Name' to set its colour, or { l, c, sub, h }. Default colours: the top layer blue, the bottom slate, the ones between teal
  // (drawn as thinner interface bars). o: h layer height (52), ih interface height (38), gap (8), ls, f [step per layer]
  function layers(x, y, w, names, o = {}) {
    const N = names.length, gap = o.gap != null ? o.gap : 8;
    let yy = y, s = '';
    names.forEach((nm, i) => {
      let L = typeof nm === 'string' ? { l: nm } : { ...nm };
      const m = /^([a-z]{1,2})\|(.*)$/.exec(L.l); if (m && P[m[1]]) { L.c = m[1]; L.l = m[2]; }
      const c = L.c || (i === N - 1 ? 's' : i === 0 ? 'ex' : 'pf');
      const h = L.h || (c === 'pf' ? (o.ih || 38) : (o.h || 52));
      const ls = o.ls || (c === 'pf' ? 15 : 17);
      let b = box(x, yy, w, h, c, { fo: c === 'pf' ? 0.2 : 0.13, rx: c === 'pf' ? 6 : 8 }) +
        t(x + w / 2, yy + h / 2 + ls * 0.36, L.l, { a: 'middle', s: ls, c: c === 's' ? 'p' : c, w: 700 }) +
        (L.sub ? t(x + w - 12, yy + h / 2 + 5, L.sub, { a: 'end', s: 13, m: 1, c: 'd' }) : '');
      s += o.f && o.f[i] ? frag(o.f[i], b) : b;
      yy += h + gap;
    });
    return s;
  }
  // layers.h(names, o) → total height
  layers.h = (names, o = {}) => names.reduce((a, nm, i) => {
    const L = typeof nm === 'string' ? { l: nm } : nm, m = /^([a-z]{1,2})\|/.exec(L.l);
    const c = (m && m[1]) || L.c || (i === names.length - 1 ? 's' : i === 0 ? 'ex' : 'pf');
    return a + (L.h || (c === 'pf' ? (o.ih || 38) : (o.h || 52))) + (i ? (o.gap != null ? o.gap : 8) : 0);
  }, 0);

  // lifeline(x, y, h, label, o): a sequence-diagram participant centred on x: a head box at y, a dashed line down to y + h.
  // o: c (role colour, default 'p'), w head width, act [[y1, y2], …] activation bars, ls
  function lifeline(x, y, h, label, o = {}) {
    const ls = o.ls || 15, c = ROLE[o.c] || o.c || 'p', w = o.w || Math.max(90, label.length * ls * 0.58 + 28), hh = 34;
    return line(x, y + hh, x, y + h, c, { sw: 1.6, dash: true, op: 0.7 }) +
      (o.act || []).map(([a, b]) => R_(x - 6, a, 12, b - a, c, 0.4, { rx: 2, sw: 1.5 })).join('') +
      box(x - w / 2, y, w, hh, c, { fo: 0.16, rx: 8, l: label, ls, lc: c === 's' ? 'p' : c, lw: 700 });
  }
  // msg(x1, x2, y, label, o): a message arrow from lifeline x1 to x2 at y, its label above; x1 === x2 draws a call to itself.
  // o: c (default 'p'), lc, dash (a reply), m mono label, ls, at (label position along the arrow, 0 … 1, default 0.5), gap (clearance from activation bars, default 7)
  function msg(x1, x2, y, label, o = {}) {
    const c = ROLE[o.c] || o.c || 'p', gp = o.gap != null ? o.gap : 7, ls = o.ls || 14;
    if (x1 === x2) return PA(`M${n1(x1 + gp)} ${n1(y - 10)} H${n1(x1 + 40)} V${n1(y + 10)} H${n1(x1 + gp + 8)}`, c, { sw: 2 }) + arr(x1 + gp + 9, y + 10, x1 + gp, y + 10, c, { sw: 2, h: 9 }) +
      (label ? t(x1 + 48, y + 5, label, { s: ls, c: o.lc || c, m: o.m, w: 600 }) : '');
    const d = Math.sign(x2 - x1);
    return arr(x1 + d * gp, y, x2 - d * gp, y, c, { sw: 2, h: 10, dash: o.dash }) + (label ? t(x1 + (x2 - x1) * (o.at != null ? o.at : 0.5), y - 8, label, { a: 'middle', s: ls, c: o.lc || c, m: o.m, w: 600 }) : '');
  }

  // vtable(x, y, rows, o): a vector table; rows [[index, name, address], …]; o: hi row index highlighted (rose), cw [col widths] (default
  // [64, 210, 136]), rh row height (30), head [3 headers] (false: none), title, s font size, only i draws just row i on an opaque
  // ground (with hi: i, an overlay that lights a row at a step)
  function vtable(x, y, rows, o = {}) {
    const cw = o.cw || [64, 210, 136], rh = o.rh || 30, W = cw[0] + cw[1] + cw[2], fs = o.s || 14;
    const head = o.head === false ? null : (o.head || ['#', 'vector', 'handler address']), y0 = y + (head ? rh : 0);
    let s = '';
    if (o.only == null) {
      s += o.title ? t(x, y - 10, o.title, { s: 14, c: 'rd', w: 700 }) : '';
      s += R_(x, y, W, (head ? rh : 0) + rows.length * rh, 'rd', 0.04, { rx: 6, sw: 1.6 });
      if (head) s += R_(x, y, W, rh, 'rd', 0.14, { rx: 6, sw: 0 }) + head.map((hd, j) => t(x + cw.slice(0, j).reduce((a, b) => a + b, 0) + 12, y + rh / 2 + 5, hd, { s: 13, c: 'rd', w: 700 })).join('');
    }
    rows.forEach((r, i) => {
      if (o.only != null && o.only !== i) return;
      const ry = y0 + i * rh, on = o.hi === i;
      if (o.only != null) s += R_(x + 2, ry + 1, W - 4, rh - 2, BG, 1, { rx: 4, sw: 0 });
      if (on) s += R_(x + 2, ry + 1, W - 4, rh - 2, 'rd', 0.28, { rx: 4, sw: 2 });
      else if (i) s += line(x + 8, ry, x + W - 8, ry, 'k', { sw: 1 });
      [0, 1, 2].forEach(j => {
        const cx = x + cw.slice(0, j).reduce((a, b) => a + b, 0) + 12;
        s += t(cx, ry + rh / 2 + fs * 0.36, String(r[j] == null ? '' : r[j]), { s: fs, m: 1, c: on ? 'i' : j === 1 ? 'p' : 'd', w: on || j === 1 ? 600 : 500 });
      });
    });
    return s;
  }
  // vtable.y(y, i, o) → centre y of row i · vtable.w(o) → width · vtable.h(n, o) → height for n rows
  vtable.y = (y, i, o = {}) => n1(y + (o.head === false ? 0 : (o.rh || 30)) + i * (o.rh || 30) + (o.rh || 30) / 2);
  vtable.w = (o = {}) => (o.cw || [64, 210, 136]).reduce((a, b) => a + b, 0);
  vtable.h = (n, o = {}) => (o.head === false ? 0 : (o.rh || 30)) + n * (o.rh || 30);

  /* ================= flat icons ================= */
  // every icon is drawn about its centre (x, y), about 90 px wide at k = 1; o: c colour, k scale, l label under it, ls, lc, op
  const ico = (body, x, y, o, lh = 52) => g(body, { x, y, k: o.k || 1, op: o.op }) + (o.l ? t(x, y + lh * (o.k || 1), o.l, { a: 'middle', s: o.ls || 14, c: o.lc || 'd', w: 600 }) : '');
  const FL = (C, fo = 0.18, sw = 2.5) => `fill="${C}" fill-opacity="${fo}" stroke="${C}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"`;
  // person(x, y, o): a plain figure, head and shoulders (paper)
  function person(x, y, o = {}) {
    const C = col(o.c || 'p');
    return ico(`<circle cx="0" cy="-20" r="12" fill="${C}" fill-opacity=".85"/><path d="M-22 26 Q-23 -2 0 -3 Q23 -2 22 26 Z" ${FL(C, 0.5, 2)}/>`, x, y, o, 46);
  }
  // an opaque ground under a translucent shape, so what is behind it does not show through
  const UND = sh => sh.replace(/<(circle|rect|ellipse|path)\b/, '<$1 class="und"').replace(/fill="[^"]*" fill-opacity="[^"]*" stroke="[^"]*" stroke-width="[^"]*"/, 'fill="#16181d" stroke="none"');
  const SOL = (tag, attrs, C, fo, sw = 2.5) => { const sh = `<${tag} ${attrs} ${FL(C, fo, sw)}/>`; return UND(sh) + sh; };
  // toy(x, y, o): a bear-like robot toy: round ears, a visor with two LED eyes (o.on lights them gold), a belly button (rose)
  function toy(x, y, o = {}) {
    const C = col(o.c || 'ty'), E = col(o.on ? 'a' : 'd');
    return ico(SOL('circle', 'cx="-17" cy="-48" r="8"', C, 0.3) + SOL('circle', 'cx="17" cy="-48" r="8"', C, 0.3) +
      SOL('rect', 'x="-32" y="-11" width="10" height="27" rx="5" transform="rotate(12 -27 -11)"', C, 0.25) + SOL('rect', 'x="22" y="-11" width="10" height="27" rx="5" transform="rotate(-12 27 -11)"', C, 0.25) +
      SOL('rect', 'x="-17" y="16" width="13" height="19" rx="5"', C, 0.25) + SOL('rect', 'x="4" y="16" width="13" height="19" rx="5"', C, 0.25) +
      SOL('rect', 'x="-21" y="-15" width="42" height="36" rx="12"', C, 0.22) + `<circle cx="0" cy="3" r="5.5" fill="${P.rd}" fill-opacity=".85" stroke="${P.rd}" stroke-width="1.5"/>` +
      SOL('circle', 'cx="0" cy="-36" r="20"', C, 0.24) + `<rect x="-13" y="-44" width="26" height="12" rx="6" fill="#16181d" stroke="${C}" stroke-width="1.5"/>` +
      (o.on ? `<circle cx="-6" cy="-38" r="6.5" fill="${P.a}" fill-opacity=".3"/><circle cx="6" cy="-38" r="6.5" fill="${P.a}" fill-opacity=".3"/>` : '') +
      `<circle cx="-6" cy="-38" r="3" fill="${E}"/><circle cx="6" cy="-38" r="3" fill="${E}"/>` +
      `<path d="M-5 -25 Q0 -22 5 -25" fill="none" stroke="${C}" stroke-width="2" stroke-linecap="round"/>`, x, y, o, 54);
  }
  // chicken(x, y, o): a plain chicken (paper), red comb, gold beak and legs
  function chicken(x, y, o = {}) {
    const C = col(o.c || 'p');
    return ico([-52, -28, -6].map(a => `<ellipse cx="-31" cy="-10" rx="14" ry="5.5" transform="rotate(${a} -24 -2)" ${FL(C, 0.35, 2)}/>`).join('') +
      `<path d="M-6 20 L-8 33 M8 20 L10 33 M-14 34 H-2 M4 34 H16" fill="none" stroke="${P.a}" stroke-width="2.5" stroke-linecap="round"/>` +
      SOL('ellipse', 'cx="0" cy="4" rx="30" ry="19"', C, 0.3) + `<path d="M-12 0 Q0 12 13 2" fill="none" stroke="${C}" stroke-width="2" stroke-linecap="round" opacity=".7"/>` +
      `<path d="M14 -29 Q15 -40 21 -32 Q24 -42 28 -32 Q34 -38 32 -27" fill="${P.r}" fill-opacity=".85" stroke="${P.r}" stroke-width="2" stroke-linejoin="round"/>` +
      SOL('circle', 'cx="22" cy="-18" r="12.5"', C, 0.32) +
      `<polygon points="33,-21 44,-16 33,-12" fill="${P.a}" stroke="${P.a}" stroke-width="1.5" stroke-linejoin="round"/>` +
      `<path d="M31 -10 Q35 -2 29 -4" fill="${P.r}" fill-opacity=".85" stroke="${P.r}" stroke-width="1.5"/><circle cx="25" cy="-20" r="2.3" fill="#16181d"/>`, x, y, o, 54);
  }
  // cow(x, y, o): a plain cow (paper) with dark patches, side view facing right
  function cow(x, y, o = {}) {
    const C = col(o.c || 'p');
    return ico(`<path d="M-38 -8 Q-48 2 -44 16" fill="none" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/>` +
      [-30, -20, 14, 24].map(lx => SOL('rect', `x="${lx}" y="10" width="7" height="24" rx="3"`, C, 0.35, 2)).join('') +
      SOL('rect', 'x="-38" y="-16" width="72" height="34" rx="14"', C, 0.28) +
      `<path d="M-24 -14 Q-14 -6 -21 4 Q-30 6 -33 -4 Q-33 -12 -24 -14 Z" fill="#3a3f4a"/><path d="M2 -15 Q15 -12 12 2 Q4 6 0 -4 Z" fill="#3a3f4a"/>` +
      `<path d="M-6 18 Q-1 26 4 18" ${FL(P.rd, 0.4, 1.5)}/>` +
      `<path d="M33 -24 Q30 -34 26 -32 M50 -24 Q54 -34 58 -32" fill="none" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/>` +
      `<ellipse cx="27" cy="-19" rx="6" ry="3.5" ${FL(C, 0.4, 2)}/>` +
      SOL('path', 'd="M30 -24 L48 -24 Q54 -24 54 -16 L52 0 Q51 6 44 6 L36 6 Q30 6 30 0 Z"', C, 0.32) + `<circle cx="45" cy="-14" r="2.4" fill="#16181d"/>` +
      `<rect x="40" y="-4" width="15" height="10" rx="4" fill="${P.rd}" fill-opacity=".35" stroke="${P.rd}" stroke-width="1.5"/>`, x, y, o, 52);
  }
  // cloud(x, y, o): a cloud (the internet, a remote service); default slate
  function cloud(x, y, o = {}) {
    const C = col(o.c || 's');
    return ico(`<path d="M-30 18 Q-46 18 -44 4 Q-42 -8 -28 -8 Q-26 -26 -8 -26 Q8 -30 14 -14 Q20 -22 32 -16 Q42 -10 38 0 Q50 4 46 14 Q42 20 32 18 Z" ${FL(C, 0.16)}/>`, x, y, o, 42);
  }
  // server(x, y, o): a rack of three units with status lights
  function server(x, y, o = {}) {
    const C = col(o.c || 's');
    return ico([-30, -8, 14].map(yy => `<rect x="-30" y="${yy}" width="60" height="18" rx="4" ${FL(C, 0.16, 2.2)}/><circle cx="-19" cy="${yy + 9}" r="3" fill="${P.g}"/>` +
      `<line x1="-4" y1="${yy + 9}" x2="20" y2="${yy + 9}" stroke="${C}" stroke-width="2" stroke-linecap="round" opacity=".6"/>`).join(''), x, y, o, 50);
  }
  // phone(x, y, o): a phone (an app on the other end)
  function phone(x, y, o = {}) {
    const C = col(o.c || 's');
    return ico(`<rect x="-19" y="-34" width="38" height="68" rx="7" ${FL(C, 0.14)}/><rect x="-14" y="-26" width="28" height="46" rx="3" fill="${P.ex}" fill-opacity=".18" stroke="${P.ex}" stroke-width="1.2"/>` +
      `<circle cx="0" cy="27" r="3" fill="${C}"/>`, x, y, o, 52);
  }
  // sensor(x, y, o): a small sensor board: a round element on a slate board with three copper pins
  function sensor(x, y, o = {}) {
    const C = col(o.c || 's');
    return ico([-12, 0, 12].map(px => `<rect x="${px - 2.5}" y="18" width="5" height="12" rx="1" fill="${P.cu}"/>`).join('') +
      `<rect x="-26" y="-22" width="52" height="42" rx="5" ${FL(C, 0.16)}/><circle cx="0" cy="-2" r="11" ${FL(P.pf, 0.25, 2)}/><circle cx="0" cy="-2" r="4" fill="${P.pf}"/>` +
      `<circle cx="-19" cy="-15" r="2.5" fill="${C}"/><circle cx="19" cy="-15" r="2.5" fill="${C}"/>`, x, y, o, 50);
  }
  // scopeIcon(x, y, o): an oscilloscope: a screen with a gold trace, knobs at the right
  function scopeIcon(x, y, o = {}) {
    const C = col(o.c || 's');
    return ico(`<rect x="-44" y="-30" width="88" height="58" rx="6" ${FL(C, 0.14)}/><rect x="-37" y="-23" width="52" height="40" rx="3" fill="#0a0c10" stroke="${C}" stroke-width="1.5"/>` +
      `<polyline points="-33,6 -26,6 -26,-12 -16,-12 -16,6 -6,6 -6,-12 4,-12 4,6 11,6" fill="none" stroke="${P.a}" stroke-width="2" stroke-linejoin="round"/>` +
      `<circle cx="30" cy="-12" r="6" ${FL(C, 0.3, 2)}/><circle cx="30" cy="8" r="6" ${FL(C, 0.3, 2)}/>` + `<line x1="-30" y1="28" x2="-30" y2="34" stroke="${C}" stroke-width="3"/><line x1="30" y1="28" x2="30" y2="34" stroke="${C}" stroke-width="3"/>`, x, y, o, 54);
  }
  // meter(x, y, o): a multimeter: a display (o.v, default '3.30'), a dial, two probe leads (red, dim)
  function meter(x, y, o = {}) {
    const C = col(o.c || 's');
    return ico(`<path d="M-10 34 Q-22 46 -40 42" fill="none" stroke="${P.r}" stroke-width="2.5" stroke-linecap="round"/><path d="M10 34 Q22 46 40 42" fill="none" stroke="${P.d}" stroke-width="2.5" stroke-linecap="round"/>` +
      `<rect x="-28" y="-40" width="56" height="78" rx="8" ${FL(C, 0.14)}/><rect x="-21" y="-33" width="42" height="20" rx="3" fill="#0a0c10" stroke="${C}" stroke-width="1.5"/>` +
      `<text x="0" y="-18" font-size="13" text-anchor="middle" fill="${P.a}" font-weight="700" class="mono" xml:space="preserve">${e(o.v || '3.30')}</text>` +
      `<circle cx="0" cy="8" r="12" ${FL(C, 0.25, 2)}/><line x1="0" y1="8" x2="7" y2="0" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/>` +
      `<circle cx="-10" cy="30" r="3" fill="${P.r}"/><circle cx="10" cy="30" r="3" fill="${P.d}"/>`, x, y, o, 62);
  }

  G.SB_DRAW = { P, col, e, n1, BG, t, box, pill, arr, line, g, frag, fragOut, stamp, ring, check, cross, spark,
    hl, GUT, cc, rs, code, tty, panel, note, banner, cells, sw, ST, chip, verdict,
    R_, C_, PA, pl, samp, mcu, ic, wire, elbow, led, button, res, cap, gnd, vcc, motor, battery,
    hex, bin, reg, scope, wave, analog, tplot, ROLE, mod, layers, lifeline, msg, vtable,
    person, toy, chicken, cow, cloud, server, phone, sensor, scopeIcon, meter };
})(typeof window !== 'undefined' ? window : globalThis);
