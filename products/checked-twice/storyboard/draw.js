/* Drawing helpers for the Checked Twice storyboard frame sketches (the Never Late kit, plus the
   Ladder of Levels, tool badges, Evidence Cards, Rig Reports, bound bars, the mutant and the padlock).
   Every helper returns an SVG string in a 1000 x 562.5 viewBox.
   Pure functions: no DOM access, so they can be tested in Node. */
(function (G) {
  const P = {
    ru: '#e08a5b', // the Kernel: privileged code, its rung, intake, Kernel-owned mailboxes
    a: '#ffbf5e',  // time: Releases, deadlines, Budgets, the clock
    l: '#b39dff',  // the declaration and everything generated from it
    pa: '#6aa9ff', // Partition part0 (level A)
    pb: '#ee8fd8', // Partition part2 (level B)
    pc: '#cdb98f', // Partition part1 (level C)
    s: '#9aa3b5',  // hardware, terminals
    g: '#5fd99a',  // schedulable, ✓, slack, passing checks
    r: '#ff6b6b',  // misses, overruns, faults, errors
    i: '#ebe7e0',  // ink
    d: '#8b919c',  // dim ink
    p: '#c9ced6',  // paper
    k: '#343a46',  // hairline
    kw: '#8fb4d9', // Rust keywords
    st: '#e3c4a8', // Rust strings and chars
    ve: '#5ec4b6', // Verus
    ln: '#8a9cff', // Aeneas → Lean
    cr: '#d58fe0', // Creusot
    ka: '#f0a35e', // Kani
    tr: '#f2d16b', // trusted / assumed (the padlock)
  };
  const col = c => P[c] || c || P.i;
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const n1 = v => Math.round(v * 10) / 10;

  // text; '\n' makes extra lines
  function t(x, y, s, o = {}) {
    const size = o.s || 18;
    const lines = String(s).split('\n');
    const body = lines.length === 1 ? e(s) : lines.map((l, i) => `<tspan x="${x}" dy="${i ? n1(size * (o.lh || 1.25)) : 0}">${e(l)}</tspan>`).join('');
    return `<text x="${x}" y="${y}" font-size="${size}" fill="${col(o.c)}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 500}"` +
      `${o.m ? ' class="mono" xml:space="preserve"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}` +
      `${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}${o.it ? ' font-style="italic"' : ''}>${body}</text>`;
  }

  function box(x, y, w, h, c = 'k', o = {}) {
    const C = col(c);
    const lc = o.lc || (c === 'k' || c === 'd' ? 'i' : c);
    const ls = o.ls || 18;
    return `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx != null ? o.rx : 10}" fill="${o.fill || C}" fill-opacity="${o.fo != null ? o.fo : 0.14}" stroke="${C}" stroke-width="${o.sw || 2}"${o.dash ? ' stroke-dasharray="6 5"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>` +
      (o.l != null ? t(n1(x + w / 2), n1(y + h / 2 + ls * 0.36), o.l, { a: 'middle', c: lc, s: ls, w: o.lw || 600, m: o.lm, op: o.op }) : '');
  }

  function pill(x, y, label, c = 'a', o = {}) {
    const s = o.s || 14;
    const w = o.w || pill.width(label, s, o.m);
    return box(x, y, w, o.h || 30, c, { rx: (o.h || 30) / 2, l: label, ls: s, fo: o.fo, lw: 600, lm: o.m, op: o.op, dash: o.dash });
  }
  pill.width = (label, s = 14, m) => label.length * s * (m ? 0.6 : 0.56) + 26;

  function arr(x1, y1, x2, y2, c = 'd', o = {}) {
    const C = col(c), a = Math.atan2(y2 - y1, x2 - x1), h = o.h || 11;
    const p = [[x2, y2], [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)]];
    return `<g${o.op != null ? ` opacity="${o.op}"` : ''}><line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2 - 7 * Math.cos(a))}" y2="${n1(y2 - 7 * Math.sin(a))}" stroke="${C}" stroke-width="${o.sw || 2.5}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>` +
      `<polygon points="${p.map(q => q.map(n1).join(',')).join(' ')}" fill="${C}"/></g>`;
  }

  function line(x1, y1, x2, y2, c = 'k', o = {}) {
    return `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${col(c)}" stroke-width="${o.sw || 2}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="5 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  }

  function g(inner, o = {}) {
    const tr = [];
    if (o.x != null || o.y != null) tr.push(`translate(${o.x || 0} ${o.y || 0})`);
    if (o.k) tr.push(`scale(${o.k})`);
    return `<g${o.id ? ` id="${o.id}"` : ''}${o.cls ? ` class="${o.cls}"` : ''}${tr.length ? ` transform="${tr.join(' ')}"` : ''}${o.op != null ? ` opacity="${o.op}"` : ''}>${inner}</g>`;
  }

  // in the storyboard, a reveal.js fragment; in the deck (G.SB_DECK), a plain group tagged with its step: <g class="sf" data-f="i">, fade-outs also .sf-out
  // step 0 means "on screen from the start": no wrapper
  const frag = (i, inner, cls = '') => !i ? inner : G.SB_DECK
    ? `<g class="sf${cls === 'fade-out' ? ' sf-out' : ''}" data-f="${i}">${inner}</g>`
    : `<g class="fragment${cls ? ' ' + cls : ''}" data-fragment-index="${i}">${inner}</g>`;
  const fragOut = (i, inner) => frag(i, inner, 'fade-out');

  function stamp(x, y, s, c = 'g', o = {}) {
    const size = o.s || 22, w = s.length * size * 0.66 + 34, h = size * 1.9;
    return `<g class="stamp" transform="rotate(${o.r != null ? o.r : -7} ${x} ${y})"><rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${n1(h)}" rx="6" fill="#111318" fill-opacity=".7" stroke="${col(c)}" stroke-width="3.5"/>` +
      t(x, n1(y + size * 0.36), s, { a: 'middle', c, s: size, w: 800 }) + '</g>';
  }

  // the countdown ring for a pause-and-try beat (amber), showing a number
  // in the deck it starts full; the countdown verb drains .arc (stroke-dashoffset 0 → data-c) and steps .num
  function ring(x, y, n = 4, o = {}) {
    const r = o.r || 28, C = n1(2 * Math.PI * r), frac = o.frac != null ? o.frac : G.SB_DECK ? 1 : 0.66;
    return `<g class="cring" data-x="${x}" data-y="${y}" data-c="${C}"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3a3f4a" stroke-width="5"/>` +
      `<circle class="arc" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.a}" stroke-width="5" stroke-dasharray="${C} ${C}" stroke-dashoffset="${n1(C * (1 - frac))}" transform="rotate(-90 ${x} ${y})" stroke-linecap="round"/>` +
      `<text class="num" x="${x}" y="${n1(y + 9)}" font-size="26" fill="${P.a}" text-anchor="middle" font-weight="800">${n}</text>` + (o.l ? t(x, n1(y + r + 20), o.l, { a: 'middle', s: 13, c: 'a' }) : '') + '</g>';
  }

  const check = (x, y, c = 'g', s = 22) => `<g class="ck">${t(x, y, '✓', { a: 'middle', s, c, w: 800 })}</g>`;
  const cross = (x, y, c = 'r', s = 22) => `<g class="x">${t(x, y, '✗', { a: 'middle', s, c, w: 800 })}</g>`;
  function spark(x, y, c = 'r', r = 10) {
    return '<g class="spark">' + [0, 45, 90, 135, 180, 225, 270, 315].map(d => {
      const a = d * Math.PI / 180;
      return line(x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, x + Math.cos(a) * r, y + Math.sin(a) * r, c, { sw: 2.5 });
    }).join('') + `<circle cx="${x}" cy="${y}" r="${n1(r * 0.28)}" fill="${col(c)}"/></g>`;
  }

  /* ---------- Rust code card ----------
     line prefixes: "+N" fragment index; then "X|" with X a palette key colours the whole line (no highlighting) */
  const KW = /^(fn|pub|let|mut|match|if|else|while|use|mod|const|return|loop|as|for|in|impl|struct|static|async|break|crate|self|unsafe|true|false)$/;
  const UNIT = /^\.(cycles|ticks|ns|us|ms|s|min|h|B|KiB|MiB)\(\)$/;
  function hl(src) {
    const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*"|b'.'|'.')|('[a-z_]+)|(\.[A-Za-z]+\(\))|([A-Za-z_][A-Za-z0-9_]*!)|([A-Za-z_][A-Za-z0-9_]*)|([0-9][0-9_xa-fA-F]*)|(\s+|.)/g;
    let out = '', m;
    const span = (s, c, x = '') => `<tspan fill="${col(c)}"${x}>${e(s)}</tspan>`;
    while ((m = re.exec(src))) {
      if (m[1]) out += span(m[1], 'd', ' font-style="italic"');
      else if (m[2]) out += span(m[2], 'st');
      else if (m[3]) out += span(m[3], 'd');
      else if (m[4]) out += UNIT.test(m[4]) ? span(m[4], 'a') : e(m[4]);
      else if (m[5]) out += span(m[5], 'l');
      else if (m[6]) out += KW.test(m[6]) ? span(m[6], 'kw') : e(m[6]);
      else if (m[7]) out += span(m[7], 'p');
      else out += e(m[8]);
    }
    return out;
  }
  function rs(x, y, lines, o = {}) {
    const fs = o.s || 14, lh = fs * 1.5, cw = fs * 0.6;
    const L = lines.map(l => {
      let s = l, f = null, c = null;
      const fm = /^\+(\d+)/.exec(s);
      if (fm) { f = +fm[1]; s = s.slice(fm[0].length); }
      const cm = /^([a-z]{1,2})\|/.exec(s);
      if (cm && P[cm[1]]) { c = cm[1]; s = s.slice(cm[0].length); }
      return { s, f, c };
    });
    const w = o.w || Math.max(...L.map(l => l.s.length)) * cw + 32;
    const h = L.length * lh + 18;
    // only the highlight bars for o.hl (to step a highlight through a card already on screen)
    if (o.only === 'hl') return (o.hl || []).map(i => `<rect class="rhl" data-i="${i}" x="${n1(x + 6)}" y="${n1(y + 9 + i * lh - 1)}" width="${n1(w - 12)}" height="${n1(lh)}" rx="4" fill="${col(o.hc || 'a')}" fill-opacity=".16"/>`).join('');
    let out = o.title ? t(x + 2, y - 8, o.title, { s: 13, c: o.tc || 'd' }) : '';
    out += `<rect class="rsbg" x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="10" fill="#1b1f27" stroke="${col(o.bc || 'k')}" stroke-width="1.5"/>`;
    L.forEach((l, i) => {
      const ly = n1(y + 9 + fs + i * lh);
      let row = `<g class="rl" data-i="${i}">`;
      if (o.hl && o.hl.includes(i)) row += `<rect class="rhl" data-i="${i}" x="${n1(x + 6)}" y="${n1(ly - fs - 1)}" width="${n1(w - 12)}" height="${n1(lh)}" rx="4" fill="${col(o.hc || 'a')}" fill-opacity=".14"/>`;
      row += `<text x="${n1(x + 16)}" y="${ly}" font-size="${fs}" class="mono" xml:space="preserve" fill="${col(l.c || 'i')}"${o.dim && o.dim.includes(i) ? ' opacity=".4"' : ''}>${l.c ? e(l.s) : hl(l.s)}</text></g>`;
      out += l.f ? frag(l.f, row) : row;
    });
    return out;
  }
  rs.size = (lines, s = 14) => {
    const L = lines.map(l => l.replace(/^\+\d+/, '').replace(/^[a-z]{1,2}\|/, ''));
    return { w: Math.max(...L.map(l => l.length)) * s * 0.6 + 32, h: lines.length * s * 1.5 + 18 };
  };

  /* ---------- the Terminal ----------
     rows: strings, or arrays of [text, colour] segments */
  function tty(x, y, w, h, rows, o = {}) {
    const fs = o.s || 14, lh = fs * 1.45;
    let out = `<rect class="ttybg" x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#0d0f13" stroke="${P.s}" stroke-opacity=".6" stroke-width="1.5"/>` +
      [0, 1, 2].map(i => `<circle cx="${x + 16 + i * 14}" cy="${y + 13}" r="4" fill="${P.s}" opacity=".45"/>`).join('') +
      (o.title ? t(x + w / 2, y + 17, o.title, { a: 'middle', s: 11, c: 'd', m: 1 }) : '');
    rows.forEach((r, i) => {
      const ry = n1(y + 30 + fs + i * lh);
      let body;
      if (Array.isArray(r)) body = r.map(([s, c]) => `<tspan fill="${col(c || 'p')}">${e(s)}</tspan>`).join('');
      else body = e(r);
      const row = `<g class="tr" data-i="${i}"><text x="${x + 14}" y="${ry}" font-size="${fs}" class="mono" xml:space="preserve" fill="${P.p}">${body}</text></g>`;
      out += o.f && o.f[i] ? frag(o.f[i], row) : row;
    });
    return out;
  }
  // colour each debug letter of a run by its Task
  const LETTER = { A: 'pa', E: 'pa', B: 'pa', D: 'pc', C: 'pc', F: 'pb', G: 'pb', T: 'pa', s: 'pc', S: 'pc' };
  const letters = s => [...s].map(ch => [ch, LETTER[ch] || 'p']);

  /* ---------- the Timeline ----------
     o: { x, y, w, t0, t1, lanes: [[name, colour], ...], lh, lw, tick, unit } */
  function TL(o) {
    const lw = o.lw != null ? o.lw : 92, lh = o.lh || 40, x0 = o.x + lw, W = o.w - lw;
    const X = v => n1(x0 + (v - o.t0) / (o.t1 - o.t0) * W);
    const Y = i => o.y + i * lh;
    const bh = Math.min(22, lh * 0.5);
    const by = i => Y(i) + lh - bh - 8;
    const lc = i => o.lanes[i][1];
    return {
      X, Y, by, bh,
      bottom: o.y + o.lanes.length * lh,
      axis(op = {}) {
        let s = '<g class="axis">';
        o.lanes.forEach(([name, c], i) => {
          s += t(o.x, n1(Y(i) + lh - 13), name, { s: op.s || 14, c, w: 700, m: 1 }) + line(x0, Y(i) + lh - 8, x0 + W, Y(i) + lh - 8, 'k', { sw: 1.5 });
        });
        const yb = o.y + o.lanes.length * lh + 2;
        if (o.tick) for (let v = o.t0; v <= o.t1 + 1e-9; v += o.tick) {
          s += line(X(v), yb - 4, X(v), yb + 2, 'd', { sw: 1.5 }) + t(X(v), yb + 17, `${v}`, { a: 'middle', s: 11, c: 'd' });
        }
        s += t(x0 + W, yb + 32, op.unit || o.unit || 'ms', { a: 'end', s: 11, c: 'd' });
        return s + '</g>';
      },
      job(i, a, b, op = {}) {
        const c = col(op.c || lc(i));
        return `<g class="job" data-lane="${i}" data-a="${a}" data-b="${b}" data-x="${X(a)}" data-y="${n1(by(i) + bh / 2)}"><rect x="${X(a)}" y="${n1(by(i))}" width="${n1(Math.max(2, X(b) - X(a)))}" height="${bh}" rx="3" fill="${c}" fill-opacity="${op.fo != null ? op.fo : 0.75}" stroke="${c}" stroke-width="1.5"${op.dash ? ' stroke-dasharray="4 3"' : ''}${op.op != null ? ` opacity="${op.op}"` : ''}/>` +
          (op.l ? t(n1((X(a) + X(b)) / 2), n1(by(i) + bh * 0.72), op.l, { a: 'middle', s: op.ls || 11, c: '#111318', w: 800 }) : '') +
          (op.cs ? `<rect class="cs" x="${X(op.cs[0])}" y="${n1(by(i) - 3)}" width="${n1(X(op.cs[1]) - X(op.cs[0]))}" height="${bh + 6}" rx="3" fill="none" stroke="${P.ru}" stroke-width="2.5"/>` : '') + '</g>';
      },
      rel(i, v, c = 'a') { return '<g class="rel">' + arr(X(v), Y(i) + lh - 6, X(v), Y(i) + lh * 0.2, c, { sw: 2, h: 7 }) + '</g>'; },
      dl(i, v, c = 'a') {
        const x = X(v), y0 = Y(i) + 4;
        return '<g class="dl">' + line(x, y0, x, Y(i) + lh - 8, c, { sw: 1.5, dash: 1 }) + `<polygon points="${x - 5},${y0} ${x + 5},${y0} ${x},${y0 + 8}" fill="${col(c)}"/></g>`;
      },
      miss(i, v) { return cross(X(v) + 9, Y(i) + 18, 'r', 16); },
      brk(i, a, b, c = 'd') { const yy = n1(by(i) - 5); return `<path class="brk" d="M${X(a)} ${yy + 4} V${yy} H${X(b)} V${yy + 4}" fill="none" stroke="${col(c)}" stroke-width="1.5" stroke-dasharray="3 3"/>`; },
      span(a, b, label, c = 'a', dy = 0) {
        const yy = o.y + o.lanes.length * lh + 44 + dy;
        return `<g class="span"><path d="M${X(a)} ${yy - 5} V${yy} H${X(b)} V${yy - 5}" fill="none" stroke="${col(c)}" stroke-width="2"/>` + t(n1((X(a) + X(b)) / 2), yy + 16, label, { a: 'middle', s: 12, c, w: 700 }) + '</g>';
      },
      win(i, a, b, c = 'a', fo = 0.12) { return `<rect class="win" x="${X(a)}" y="${Y(i) + 2}" width="${n1(X(b) - X(a))}" height="${lh - 6}" rx="4" fill="${col(c)}" fill-opacity="${fo}" stroke="${col(c)}" stroke-width="1.5" stroke-dasharray="5 4"/>`; },
      vline(v, c = 'a', label) { return '<g class="vl">' + line(X(v), o.y - 4, X(v), o.y + o.lanes.length * lh - 4, c, { sw: 1.5, dash: 1 }) + (label ? t(X(v), o.y - 9, label, { a: 'middle', s: 11, c, w: 700 }) : '') + '</g>'; },
    };
  }

  /* ---------- the Priority Ladder ----------
     o: { h: rung spacing, w, tasks: { level: [label, colour] }, ceil: level, cl: bar label, pend: [levels], kernel: true } */
  function ladder(x, y, o = {}) {
    const h = o.h || 34, w = o.w || 220;
    const Yr = L => y + (8 - L) * h;
    let s = '<g class="ladder">' + line(x, y - 8, x, Yr(1) + 8, 's', { sw: 3 }) + line(x + w, y - 8, x + w, Yr(1) + 8, 's', { sw: 3 });
    if (o.ceil) {
      const top = Yr(o.ceil) - h * 0.42;
      s += `<g class="ceil" data-l="${o.ceil}"><rect x="${x - 6}" y="${n1(top)}" width="${w + 12}" height="${n1(Yr(1) + h * 0.42 - top)}" rx="6" fill="${P.ru}" fill-opacity=".16" stroke="${P.ru}" stroke-width="2"/>` +
        line(x - 14, top, x + w + 14, top, 'ru', { sw: 4 }) + t(x + w + 20, n1(top + 5), o.cl || 'System Ceiling', { s: 13, c: 'ru', w: 700 }) + '</g>';
    }
    for (let L = (o.kernel === false ? 7 : 8); L >= 1; L--) {
      const yy = Yr(L), kern = L === 8;
      const grey = o.ceil && L <= o.ceil;
      s += `<g class="rung" data-l="${L}">` + line(x, yy, x + w, yy, kern ? 'ru' : 's', { sw: kern ? 3 : 2, op: grey ? 0.45 : 1 }) +
        t(x - 12, yy + 5, kern ? 'Kernel' : String(L), { a: 'end', s: 13, c: kern ? 'ru' : 'd', w: 700 }) + '</g>';
      if (o.pend && o.pend.includes(L)) s += `<circle class="pend" data-l="${L}" cx="${x + w - 18}" cy="${yy}" r="7" fill="${P.a}"/>`;
      const tk = o.tasks && o.tasks[L];
      if (tk) [].concat(tk[0] instanceof Array ? tk : [tk]).forEach(([lab, c], j) =>
        s += `<g class="tk" data-l="${L}">` + pill(x + 14 + j * 92, yy - 13, lab, c, { s: 12, h: 26, fo: grey ? 0.06 : 0.2, op: grey ? 0.5 : 1 }) + '</g>');
    }
    return s + '</g>';
  }
  ladder.y = (y, L, h = 34) => y + (8 - L) * h;

  // the Budget Meter: a small amber battery, frac in 0..1
  function meter(x, y, frac, o = {}) {
    const w = o.w || 44, h = o.h || 16, c = col(o.c || (frac <= 0 ? 'r' : 'a'));
    return `<g class="meter"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="${c}" stroke-width="1.8"/>` +
      `<rect x="${x + w}" y="${y + h * 0.3}" width="3" height="${n1(h * 0.4)}" fill="${c}"/>` +
      (frac > 0 ? `<rect class="mfill" x="${x + 2.5}" y="${y + 2.5}" width="${n1((w - 5) * Math.min(1, frac))}" height="${h - 5}" rx="1.5" fill="${c}"/>` : '') +
      (o.l ? t(x + w / 2, y + h + 14, o.l, { a: 'middle', s: 11, c: o.lc || 'a' }) : '') + '</g>';
  }

  /* ---------- the Memory Map ----------
     rooms: [{ l, h, c, lit, dim, stack, note }] stacked downwards from y; returns svg; memmap.ys gives each room's top */
  function memmap(x, y, rooms, o = {}) {
    const w = o.w || 200;
    let s = '', yy = y;
    rooms.forEach((r, ri) => {
      if (r.gap) { s += t(x + w / 2, yy + r.gap * 0.65, '⋮', { a: 'middle', s: 14, c: 'd' }); yy += r.gap; return; }
      const op = r.dim ? 0.35 : 1;
      s += `<g class="room" data-i="${ri}">` + box(x, yy, w, r.h, r.c || 'k', { fo: r.lit ? 0.3 : 0.08, sw: r.lit ? 3 : 2, op, rx: 4 }) +
        t(x + 10, yy + Math.min(r.h / 2 + 5, 20), r.l, { s: r.s || 12, c: r.c || 'i', w: 700, op });
      if (r.stack) s += `<rect x="${x + 4}" y="${yy + r.h - 14}" width="${w - 8}" height="10" rx="2" fill="${col(r.c)}" opacity="${0.45 * op}"/>` + t(x + w - 8, yy + r.h - 16, 'stack', { a: 'end', s: 10, c: r.c, op });
      if (r.note) s += t(x + w + 10, yy + r.h / 2 + 4, r.note, { s: 11, c: 'd' });
      s += '</g>';
      yy += r.h;
    });
    return s;
  }
  memmap.ys = (y, rooms) => { const out = []; let yy = y; rooms.forEach(r => { out.push(yy); yy += r.gap || r.h; }); return out; };

  // the Mailbox: a Kernel-owned box with cap slots, n of them filled
  function mailbox(x, y, cap, n, o = {}) {
    const sw = o.sw || 34, w = cap * (sw + 6) + 18, h = 58;
    let s = box(x, y, w, h, 'ru', { fo: 0.12, sw: 2.5 }) + t(x + w / 2, y - 8, o.l || 'Kernel-owned', { a: 'middle', s: 12, c: 'ru', w: 700 });
    for (let i = 0; i < cap; i++) {
      const sx = x + 12 + i * (sw + 6);
      s += i < n ? `<g class="mslot" data-i="${i}"><rect x="${sx}" y="${y + 12}" width="${sw}" height="34" rx="4" fill="${col(o.c || 'pa')}" fill-opacity=".35" stroke="${col(o.c || 'pa')}" stroke-width="1.5"/>` +
        (o.lab ? t(sx + sw / 2, y + 34, o.lab[i] || '', { a: 'middle', s: 11, c: 'i', w: 700 }) : '') + '</g>'
        : `<rect class="eslot" data-i="${i}" x="${sx}" y="${y + 12}" width="${sw}" height="34" rx="4" fill="none" stroke="${P.d}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
    }
    return s;
  }
  mailbox.w = (cap, sw = 34) => cap * (sw + 6) + 18;

  // a typestate card: title + one button per method; null leaves a blank dashed slot
  function scard(x, y, name, methods, o = {}) {
    const w = o.w || 190, h = 46 + methods.length * 36;
    let s = box(x, y, w, h, o.c || 'l', { fo: 0.08 }) + t(x + 14, y + 26, name, { s: 17, c: o.c || 'l', w: 800, m: 1 });
    methods.forEach((m, i) => {
      const by = y + 40 + i * 36;
      s += m ? `<g class="meth" data-i="${i}">` + pill(x + 14, by, m, o.mc || 'i', { s: 12, h: 28, m: 1, w: w - 28 }) + '</g>'
        : `<rect class="meth-empty" data-i="${i}" x="${x + 14}" y="${by}" width="${w - 28}" height="28" rx="14" fill="none" stroke="${P.d}" stroke-width="1.2" stroke-dasharray="4 4"/>`;
    });
    return s;
  }

  // a lifeline for the Conversation (sequence chart)
  const life = (x, y, h, name, c = 'l') => { const w = Math.max(44, pill.width(name, 14) - 8); return pill(x - w / 2, y, name, c, { s: 14, h: 28, w }) + line(x, y + 30, x, y + h, c, { sw: 1.5, dash: 1 }); };
  const msg = (x1, x2, y, label, c = 'i') => arr(x1, y, x2, y, c, { sw: 2, h: 9 }) + t((x1 + x2) / 2, y - 7, label, { a: 'middle', s: 13, c, m: 1, w: 600 });

  // a small microcontroller icon
  function chip(x, y, s = 60, o = {}) {
    let p = '';
    for (let i = 0; i < 5; i++) {
      const d = -s / 2 + s * (i + 0.5) / 5;
      p += line(x + d, y - s / 2 - 8, x + d, y - s / 2, 's', { sw: 2 }) + line(x + d, y + s / 2, x + d, y + s / 2 + 8, 's', { sw: 2 }) +
        line(x - s / 2 - 8, y + d, x - s / 2, y + d, 's', { sw: 2 }) + line(x + s / 2, y + d, x + s / 2 + 8, y + d, 's', { sw: 2 });
    }
    return '<g class="chip">' + p + box(x - s / 2, y - s / 2, s, s, 's', { fo: 0.18, rx: 6 }) + (o.l ? t(x, y + 5, o.l, { a: 'middle', s: o.ls || 12, c: 's', w: 700 }) : '') + '</g>';
  }
  // a wheel
  function wheel(x, y, r = 40, c = 's') {
    let s = `<g class="wheel" data-x="${x}" data-y="${y}"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col(c)}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="${r * 0.22}" fill="${col(c)}"/>`;
    for (let i = 0; i < 5; i++) { const a = i * 2 * Math.PI / 5; s += line(x, y, x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85, c, { sw: 3 }); }
    return s + '</g>';
  }
  // a development board (HIL rig)
  const devboard = (x, y, l, o = {}) => box(x, y, o.w || 120, o.h || 70, 's', { fo: 0.1, rx: 6 }) + box(x + 40, y + 18, 34, 34, 's', { fo: 0.35, rx: 3 }) +
    t(x + (o.w || 120) / 2, y + (o.h || 70) + 16, l, { a: 'middle', s: 12, c: 's' });

  // a lilac panel with mono lines (summary.txt, reports)
  function panel(x, y, w, rows, o = {}) {
    const fs = o.s || 13, lh = fs * 1.5, h = rows.length * lh + 22 + (o.title ? 18 : 0);
    let s = box(x, y, w, h, o.c || 'l', { fo: 0.07, rx: 8 }) + (o.title ? t(x + 12, y + 20, o.title, { s: 12, c: o.c || 'l', w: 700, m: 1 }) : '');
    rows.forEach((r, i) => {
      let c = 'p', txt = r, f = null;
      const fm = /^\+(\d+)/.exec(txt); if (fm) { f = +fm[1]; txt = txt.slice(fm[0].length); }
      const m = /^([a-z]{1,2})\|/.exec(txt); if (m && P[m[1]]) { c = m[1]; txt = txt.slice(m[0].length); }
      const row = `<g class="pr" data-i="${i}">` + t(x + 12, n1(y + 12 + (o.title ? 18 : 0) + fs + i * lh), txt, { s: fs, c, m: 1 }) + '</g>';
      s += f ? frag(f, row) : row;
    });
    return s;
  }
  panel.h = (n, s = 13, title) => n * s * 1.5 + 22 + (title ? 18 : 0);

  // a sticky note
  const note = (x, y, w, h, text, c = 'a', o = {}) => box(x, y, w, h, c, { fo: 0.1, rx: 4 }) + t(x + 12, y + 24, text, { s: o.s || 14, c: o.tc || 'i', lh: 1.35 });

  /* ================= Checked Twice additions ================= */

  // tool badges: one letter per method family
  const TOOLS = {
    V: ['Verus', 've'], L: ['Lean', 'ln'], C: ['Creusot', 'cr'], K: ['Kani', 'ka'], X: ['checker', 'l'],
    R: ['rule', 'i'], M: ['mutants', 'r'], H: ['rig', 's'], T: ['test', 'a'],
  };
  function badge(x, y, k, o = {}) {
    const [name, c] = TOOLS[k] || [k, 'd'];
    const s = o.s || 11, h = o.h || 20;
    return `<g class="bdg" data-k="${k}">` + pill(x, y, o.l || name, c, { s, h, fo: 0.22 }) + '</g>';
  }
  badge.w = (k, s = 11, l) => pill.width(l || (TOOLS[k] || [k])[0], s);
  // a row of badges from a string like 'VLK'; returns svg
  function badges(x, y, keys, o = {}) {
    let s = '', xx = x;
    for (const k of keys) { s += badge(xx, y, k, o); xx += badge.w(k, o.s || 11) + 6; }
    return s;
  }
  badges.w = (keys, s = 11) => [...keys].reduce((a, k) => a + badge.w(k, s) + 6, -6);

  // the padlock tag of anything trusted
  function trust(x, y, o = {}) {
    const s = o.s || 1, c = col(o.c || 'tr');
    return `<g class="trust" transform="translate(${x} ${y}) scale(${s})"><path d="M-5 -2 V-6 a5 5 0 0 1 10 0 V-2" fill="none" stroke="${c}" stroke-width="2"/>` +
      `<rect x="-7.5" y="-2" width="15" height="11" rx="2" fill="${c}"/><circle cx="0" cy="3" r="1.6" fill="#111318"/></g>` +
      (o.l ? t(x + 12 * s, y + 6 * s, o.l, { s: o.ls || 12, c: o.c || 'tr', w: 600 }) : '');
  }

  // the mutant: a small red bug
  function mutant(x, y, o = {}) {
    const s = o.s || 1, c = col(o.c || 'r');
    let legs = '';
    [-5, 0, 5].forEach(dy => { legs += `<line x1="-6" y1="${dy}" x2="-12" y2="${dy - 3}" stroke="${c}" stroke-width="1.6"/><line x1="6" y1="${dy}" x2="12" y2="${dy - 3}" stroke="${c}" stroke-width="1.6"/>`; });
    return `<g class="mut" transform="translate(${x} ${y}) scale(${s})">${legs}<ellipse cx="0" cy="2" rx="7" ry="9" fill="${c}"/><circle cx="0" cy="-9" r="4.5" fill="${c}"/>` +
      `<line x1="-2" y1="-12" x2="-6" y2="-18" stroke="${c}" stroke-width="1.4"/><line x1="2" y1="-12" x2="6" y2="-18" stroke="${c}" stroke-width="1.4"/>` +
      `<line x1="0" y1="-5" x2="0" y2="10" stroke="#111318" stroke-width="1.2"/></g>`;
  }

  /* the Ladder of Levels: five shelves, top to bottom
     o: { w, h, lit: [shelf indices], dim: [..], crack: true } */
  const SHELVES = [['Specification', 'i'], ['Source', 've'], ['Compiled code', 'ln'], ['Binary', 's'], ['Chip', 's']];
  function ladder5(x, y, o = {}) {
    const w = o.w || 300, h = o.h || 52;
    let s = '<g class="lv5">';
    SHELVES.forEach(([name, c], i) => {
      const dim = o.dim && o.dim.includes(i), lit = o.lit && o.lit.includes(i);
      s += `<g class="shelf" data-i="${i}">` + box(x, y + i * h + 3, w, h - 6, c, { fo: i === 4 ? 0.22 : lit ? 0.18 : 0.06, rx: 6, sw: lit ? 2.5 : 1.5, op: dim ? 0.35 : 1 }) +
        t(x + 14, y + i * h + h / 2 + 5, name, { s: o.ls || 14, c, w: 700, op: dim ? 0.35 : 1 }) + '</g>';
    });
    if (o.crack) s += ladder5.crack(x, y, w, h);
    return s + '</g>';
  }
  ladder5.Y = (y, i, h = 52) => y + i * h;
  // the crack between Compiled code and Binary (the compiler and linker)
  ladder5.crack = (x, y, w, h = 52, c = 'r') => {
    const yy = y + 3 * h; let d = `M${x + 4} ${yy}`;
    for (let k = 1; k <= 14; k++) d += ` L${n1(x + 4 + k * (w - 8) / 14)} ${yy + (k % 2 ? -4 : 4)}`;
    return `<path class="crack" d="${d}" fill="none" stroke="${col(c)}" stroke-width="2"/>`;
  };
  // a tool's bracket over shelves a..b, drawn at column bx to the right of the ladder
  function bracket(bx, y, a, b, c, label, o = {}) {
    const h = o.h || 52, top = y + a * h + 7, bot = y + (b + 1) * h - 7;
    return `<g class="brkt" data-a="${a}" data-b="${b}"><rect x="${bx}" y="${n1(top)}" width="${o.bw || 12}" height="${n1(bot - top)}" rx="6" fill="${col(c)}" fill-opacity="${o.dash ? 0.15 : 0.75}" stroke="${col(c)}" stroke-width="2"${o.dash ? ' stroke-dasharray="5 4"' : ''}/>` +
      (label ? t(bx + (o.bw || 12) + 8, n1((top + bot) / 2 + 5), label, { s: o.ls || 13, c, w: 700 }) : '') + '</g>';
  }

  /* the Evidence Card: claim (may contain \n), tool badges, optional assumption line */
  function ecard(x, y, w, claim, keys, o = {}) {
    const fs = o.s || 13, n = String(claim).split('\n').length, lh = fs * 1.3;
    const h = ecard.h(claim, o.as, fs);
    let s = `<g class="ec">` + box(x, y, w, h, o.c || 'g', { fo: 0.06, rx: 8, sw: 1.5 }) +
      t(x + 12, y + 8 + fs, claim, { s: fs, c: 'i', w: 600, lh: 1.3 }) +
      badges(x + 12, y + 14 + n * lh, keys, { s: 10.5, h: 18 });
    if (o.as) s += trust(x + 20, y + 14 + n * lh + 30, { s: 0.8 }) + t(x + 32, y + 14 + n * lh + 35, 'assumes: ' + o.as, { s: 11.5, c: 'tr' });
    return s + '</g>';
  }
  ecard.h = (claim, as, fs = 13) => String(claim).split('\n').length * fs * 1.3 + 42 + (as ? 22 : 0);

  /* the Rig Report panel: a terminal card with a verdict stamp and the earlier-binary ribbon
     rows: strings ('+N' fragment prefix, 'g|' colour prefix) */
  function rreport(x, y, w, title, verdict, rows, o = {}) {
    const fs = o.s || 13, lh = fs * 1.55, h = o.h || rreport.h(rows.length, fs);
    let s = `<rect class="ttybg" x="${x}" y="${y}" width="${w}" height="${n1(h)}" rx="10" fill="#0d0f13" stroke="${P.s}" stroke-opacity=".6" stroke-width="1.5"/>` +
      [0, 1, 2].map(i => `<circle cx="${x + 16 + i * 14}" cy="${y + 15}" r="4" fill="${P.s}" opacity=".45"/>`).join('') +
      t(x + 62, y + 20, title, { s: 13, c: 'p', m: 1, w: 700 });
    rows.forEach((r, i) => {
      let c = 'p', txt = r, f = null;
      const fm = /^\+(\d+)/.exec(txt); if (fm) { f = +fm[1]; txt = txt.slice(fm[0].length); }
      const m = /^([a-z]{1,2})\|/.exec(txt); if (m && P[m[1]]) { c = m[1]; txt = txt.slice(m[0].length); }
      const row = `<g class="pr" data-i="${i}">` + t(x + 16, n1(y + 40 + fs + i * lh), txt, { s: fs, c, m: o.mono !== false ? 1 : 0 }) + '</g>';
      s += f ? frag(f, row) : row;
    });
    if (verdict) s += (o.vf ? (inner => frag(o.vf, inner)) : (i => i))(stamp(x + w - 58, y + 26, verdict, verdict === 'PASS' ? 'g' : 'r', { s: 14, r: -6 }));
    if (o.rib !== false) s += ribbon(x + w - 8, y + h - 8, o.date);
    return s;
  }
  rreport.h = (n, fs = 13) => n * fs * 1.55 + 54;
  // "run on an earlier binary", bottom-right anchored
  function ribbon(x, y, date) {
    const label = 'run on an earlier binary' + (date ? ' · ' + date : ''), w = pill.width(label, 10.5);
    return `<g class="rib">` + pill(x - w, y - 20, label, 'r', { s: 10.5, h: 20, fo: 0.18 }) + '</g>';
  }

  // a measured-against-bound bar: grey track = bound, amber fill = measured
  function bound(x, y, w, val, max, o = {}) {
    const f = Math.min(1, val / max);
    return `<g class="bnd"><rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="#2a2f39"/>` +
      `<rect class="bfill" x="${x}" y="${y}" width="${n1(w * f)}" height="10" rx="5" fill="${col(o.c || 'a')}"/>` +
      line(x + w, y - 5, x + w, y + 15, o.bc || 'i', { sw: 2 }) +
      (o.l ? t(x, y - 7, o.l, { s: 12, c: 'd' }) : '') +
      (o.v ? t(x + w * f, y + 26, o.v, { a: f > 0.8 ? 'end' : 'middle', s: 11.5, c: o.c || 'a', w: 700 }) : '') +
      (o.b ? t(x + w + 6, y + 9, o.b, { s: 11.5, c: 'i' }) : '') + '</g>';
  }

  // the 8-channel logic analyzer
  function analyzer(x, y, o = {}) {
    const w = o.w || 130, h = o.h || 64;
    let s = box(x, y, w, h, 's', { fo: 0.12, rx: 6 }) + t(x + w / 2, y + 22, 'logic analyzer', { a: 'middle', s: 12, c: 's', w: 700 }) + t(x + w / 2, y + 38, 'fx2lafw · 8 ch', { a: 'middle', s: 11, c: 'd' });
    for (let i = 0; i < 8; i++) {
      const px = x + 12 + i * ((w - 24) / 7), live = o.live && o.live.includes(i);
      s += `<circle cx="${n1(px)}" cy="${y + h - 12}" r="3.5" fill="${live ? P.a : '#3a3f4a'}"/>`;
    }
    return s;
  }

  // a code card for a non-Rust language: every line in one colour (Lean)
  function code(x, y, lines, c = 'ln', o = {}) {
    return rs(x, y, lines.map(l => { const m = /^(\+\d+)?(.*)$/.exec(l); return (m[1] || '') + (/^[a-z]{1,2}\|/.test(m[2]) ? m[2] : c + '|' + m[2]); }), o);
  }

  G.SB_DRAW = { P, col, e, n1, t, box, pill, arr, line, g, frag, fragOut, stamp, ring, check, cross, spark, hl, rs, tty, letters,
    TL, ladder, meter, memmap, mailbox, scard, life, msg, chip, wheel, devboard, panel, note,
    TOOLS, badge, badges, trust, mutant, ladder5, bracket, ecard, rreport, ribbon, bound, analyzer, code };
})(typeof window !== 'undefined' ? window : globalThis);
