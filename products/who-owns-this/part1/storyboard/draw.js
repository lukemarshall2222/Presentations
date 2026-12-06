/* Drawing helpers for storyboard frame sketches (vector kit from Arrows and Angles / Close Enough / Built for the Unknown / From Chip to Grip, plus a Lean kit (from the Everything Evaluates series; Rust In, Proof Out adds import/by/require/from/package as keywords; Forward and Back adds F* keywords type/val/assert and colours Return gold, Fail rose, ListCons/ListNil lilac; Read, Spec, Step adds partial_fixpoint/termination_by/decreasing_by, tactics in blue, cont blue, done green, div dim): highlighted Lean code, the infoview, "Lean says no" cards, rewrite ladders, type tags, constructor boxes, pattern stencils, Nat beads, cons chains, character tiles, curried machines).
   Every helper returns an SVG string in a 1000 x 562.5 viewBox.
   Pure functions: no DOM access, so they can be tested in Node. */
(function (G) {
  const P = {
    b: '#6aa9ff',  // vectors: arrows and points
    a: '#ffbf5e',  // scalars and coefficients
    c: '#5fd3e0',  // measurement: norms, dot products, angles, normals
    v: '#b39dff',  // linear functions and matrices (machines)
    l: '#e8c35a',  // the determinant, positive orientation
    r: '#ff6b6b',  // dependence, negative orientation, failure
    g: '#5fd99a',  // checked answers, the takeaway banner
    p: '#c9ced6',  // paper: plain numbers
    i: '#ebe7e0',  // ink
    d: '#8b919c',  // dim ink
    k: '#343a46',  // hairline
    s: '#9aa3b5',  // slate: grids, cards
  };
  const col = c => P[c] || c || P.i;
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const n1 = v => Math.round(v * 10) / 10;

  // text; '\n' makes extra lines; o.m: monospace
  function t(x, y, s, o = {}) {
    const size = o.s || 18;
    const lines = String(s).split('\n');
    // inline colour markup (single line): '{a|c}U = ({a|c}u₁…' tints "c" amber
    const mk = str => str.split(/(\{[a-z]{1,2}\|[^}]*\})/).map(p => { const m = /^\{([a-z]{1,2})\|([^}]*)\}$/.exec(p); return m ? `<tspan fill="${col(m[1])}">${e(m[2])}</tspan>` : e(p); }).join('');
    const body = lines.length === 1 ? mk(s) : lines.map((l, i) => `<tspan x="${x}" dy="${i ? size * 1.25 : 0}">${mk(l)}</tspan>`).join('');
    return `<text x="${n1(x)}" y="${n1(y)}" font-size="${size}" fill="${col(o.c)}" text-anchor="${o.a || 'start'}" font-weight="${o.w || 500}"` +
      `${o.m ? ' class="mono" xml:space="preserve"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}` +
      `${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}${o.it ? ' font-style="italic"' : ''}>${body}</text>`;
  }
  // a formula: monospace text
  const fm = (x, y, s, o = {}) => t(x, y, s, { s: 20, m: 1, ...o });

  function box(x, y, w, h, c = 'k', o = {}) {
    const C = col(c);
    const lc = o.lc || (c === 'k' || c === 'd' ? 'i' : c);
    const ls = o.ls || 18;
    return `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx != null ? o.rx : 10}" fill="${o.fill || C}" fill-opacity="${o.fo != null ? o.fo : 0.14}" stroke="${C}" stroke-width="${o.sw || 2}"${o.dash ? ' stroke-dasharray="6 5"' : ''}/>` +
      (o.l != null ? t(x + w / 2, y + h / 2 + ls * 0.36, o.l, { a: 'middle', c: lc, s: ls, w: o.lw || 600, m: o.lm }) : '');
  }

  function pill(x, y, label, c = 'a', o = {}) {
    const s = o.s || 14;
    const w = o.w || label.length * s * 0.56 + 26;
    return box(x, y, w, o.h || 32, c, { rx: (o.h || 32) / 2, l: label, ls: s, fo: o.fo, lw: 600 });
  }

  function arr(x1, y1, x2, y2, c = 'd', o = {}) {
    const C = col(c), a = Math.atan2(y2 - y1, x2 - x1), h = o.h || 11;
    const p = [[x2, y2], [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)], [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)]];
    return `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2 - 7 * Math.cos(a))}" y2="${n1(y2 - 7 * Math.sin(a))}" stroke="${C}" stroke-width="${o.sw || 2.5}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>` +
      `<polygon points="${p.map(q => q.map(n1).join(',')).join(' ')}" fill="${C}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  }

  function line(x1, y1, x2, y2, c = 'k', o = {}) {
    return `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${col(c)}" stroke-width="${o.sw || 2}" stroke-linecap="round"${o.dash ? ' stroke-dasharray="5 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  }

  function g(inner, o = {}) {
    const tr = [];
    if (o.x != null || o.y != null) tr.push(`translate(${o.x || 0} ${o.y || 0})`);
    if (o.k) tr.push(`scale(${o.k})`);
    return `<g${tr.length ? ` transform="${tr.join(' ')}"` : ''}${o.op != null ? ` opacity="${o.op}"` : ''}>${inner}</g>`;
  }

  // in the storyboard, a reveal.js fragment; in the deck (G.SB_DECK), a plain group tagged with its step: <g class="sf" data-f="i">, fade-outs also .sf-out
  const frag = (i, inner, cls = '') => G.SB_DECK
    ? `<g class="sf${cls === 'fade-out' ? ' sf-out' : ''}" data-f="${i}">${inner}</g>`
    : `<g class="fragment${cls ? ' ' + cls : ''}" data-fragment-index="${i}">${inner}</g>`;
  const fragOut = (i, inner) => frag(i, inner, 'fade-out');

  function stamp(x, y, s, c = 'g', o = {}) {
    const size = o.s || 22, w = s.length * size * 0.66 + 34, h = size * 1.9;
    return `<g transform="rotate(${o.r != null ? o.r : -7} ${x} ${y})"><rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${n1(h)}" rx="6" fill="#111318" fill-opacity=".6" stroke="${col(c)}" stroke-width="3.5"/>` +
      t(x, n1(y + size * 0.36), s, { a: 'middle', c, s: size, w: 800 }) + '</g>';
  }

  // info card; body lines in mono unless o.sans
  function card(x, y, w, h, title, body = [], c = 'a', o = {}) {
    return box(x, y, w, h, c, { fo: o.fo != null ? o.fo : 0.11, fill: o.fill }) +
      t(x + 14, y + 26, title, { c: o.tc || c, s: o.ts || 15, w: 700 }) +
      body.map((b, i) => t(x + 14, y + 50 + i * (o.lh || 20), b, { s: o.bs || 13, m: !o.sans, c: o.bc || 'i' })).join('');
  }
  // a result card: a statement in a box, labelled
  function result(x, y, w, text, o = {}) {
    const lines = String(text).split('\n').length, h = o.h || 30 + lines * (o.s || 17) * 1.3;
    return box(x, y, w, h, o.c || 'p', { fo: 0.07 }) + t(x + 14, y + 20, o.label || 'result', { s: 12, c: o.c || 'd', w: 700 }) +
      t(x + 14, y + 44, text, { s: o.s || 17, c: 'i', w: 600 });
  }

  function check(x, y, c = 'g', s = 22) { return t(x, y, '✓', { a: 'middle', s, c, w: 800 }); }
  function cross(x, y, c = 'r', s = 22) { return t(x, y, '✗', { a: 'middle', s, c, w: 800 }); }
  function strike(x1, y, x2, c = 'r') { return line(x1, y, x2, y, c, { sw: 3 }); }

  // the countdown ring (pause beats)
  function ring(x, y, n = 4, o = {}) {
    const r = o.r || 28;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3a3f4a" stroke-width="5"/>` +
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.a}" stroke-width="5" stroke-dasharray="${n1(2 * Math.PI * r * 0.66)} 999" transform="rotate(-90 ${x} ${y})" stroke-linecap="round"/>` +
      t(x, n1(y + 9), String(n), { a: 'middle', s: 26, c: 'a', w: 800 }) + (o.l ? t(x, n1(y + r + 20), o.l, { a: 'middle', s: 13, c: 'a' }) : '');
  }

  /* ---------------- 2-D coordinates ---------------- */
  // a coordinate frame: origin at (ox, oy) px, u px per unit; M(x, y) gives screen [sx, sy]
  function plane(ox, oy, u) {
    const M = (x, y) => [n1(ox + x * u), n1(oy - y * u)];
    M.u = u; M.ox = ox; M.oy = oy;
    return M;
  }
  // faint grid, axes, optional tick labels (o.ticks: step) and axis names
  function grid(M, x0, x1, y0, y1, o = {}) {
    let s = '';
    const st = o.step || 1;
    if (!o.nogrid) {
      for (let x = Math.ceil(x0 / st) * st; x <= x1 + 1e-9; x += st) { const [a, b] = M(x, y0), [c, d] = M(x, y1); s += line(a, b, c, d, '#262b34', { sw: 1 }); }
      for (let y = Math.ceil(y0 / st) * st; y <= y1 + 1e-9; y += st) { const [a, b] = M(x0, y), [c, d] = M(x1, y); s += line(a, b, c, d, '#262b34', { sw: 1 }); }
    }
    const [ax, ay] = M(x0, 0), [bx, by] = M(x1, 0), [cx, cy] = M(0, y0), [dx, dy] = M(0, y1);
    s += line(ax, ay, bx, by, '#4a505c', { sw: 1.5 }) + line(cx, cy, dx, dy, '#4a505c', { sw: 1.5 });
    if (o.ticks) {
      for (let x = Math.ceil(x0 / o.ticks) * o.ticks; x <= x1; x += o.ticks) if (x) { const [a, b] = M(x, 0); s += t(a, b + 16, String(x), { a: 'middle', s: 11, c: 'd' }); }
      for (let y = Math.ceil(y0 / o.ticks) * o.ticks; y <= y1; y += o.ticks) if (y) { const [a, b] = M(0, y); s += t(a - 8, b + 4, String(y), { a: 'end', s: 11, c: 'd' }); }
    }
    if (o.xl) { const [a, b] = M(x1, 0); s += t(a + 6, b + 5, o.xl, { s: 14, c: 'd', it: 1 }); }
    if (o.yl) { const [a, b] = M(0, y1); s += t(a + 6, b + 4, o.yl, { s: 14, c: 'd', it: 1 }); }
    return s;
  }
  // arrow from math point a to math point b; o.l label near the tip, o.lo [dx, dy] offset
  function vec(M, a, b, c = 'b', o = {}) {
    const [x1, y1] = M(...a), [x2, y2] = M(...b);
    const lo = o.lo || [8, -8];
    return arr(x1, y1, x2, y2, c, { sw: o.sw || 3, h: o.h || 13, dash: o.dash, op: o.op }) +
      (o.l ? t(x2 + lo[0], y2 + lo[1], o.l, { s: o.ls || 17, c: o.lc || c, w: 700, a: o.la, m: o.lm }) : '');
  }
  function dot(M, p, c = 'b', o = {}) {
    const [x, y] = M(...p), lo = o.lo || [9, -9];
    return `<circle cx="${x}" cy="${y}" r="${o.r || 5}" fill="${col(c)}"/>` + (o.l ? t(x + lo[0], y + lo[1], o.l, { s: o.ls || 15, c: o.lc || c, w: 600, a: o.la, m: o.lm }) : '');
  }
  function poly(M, pts, c = 'b', o = {}) {
    const p = pts.map(q => M(...q).join(',')).join(' ');
    return `<polygon points="${p}" fill="${col(c)}" fill-opacity="${o.fo != null ? o.fo : 0.16}" stroke="${col(c)}" stroke-width="${o.sw || 2}"${o.dash ? ' stroke-dasharray="6 5"' : ''} stroke-linejoin="round"/>`;
  }
  // a segment between math points
  function seg(M, a, b, c = 'd', o = {}) { const [x1, y1] = M(...a), [x2, y2] = M(...b); return line(x1, y1, x2, y2, c, o); }
  // angle arc at math point `at`, from direction angle a1 to a2 (radians, counterclockwise in math), radius r px
  function arc(M, at, a1, a2, r = 34, c = 'c', o = {}) {
    const [x, y] = M(...at);
    const p = a => [n1(x + r * Math.cos(a)), n1(y - r * Math.sin(a))];
    const [x1, y1] = p(a1), [x2, y2] = p(a2), big = Math.abs(a2 - a1) > Math.PI ? 1 : 0, sweep = a2 > a1 ? 0 : 1;
    const m = p((a1 + a2) / 2), lm = [x + (r + 16) * Math.cos((a1 + a2) / 2), y - (r + 16) * Math.sin((a1 + a2) / 2)];
    return `<path d="M${x1} ${y1} A${r} ${r} 0 ${big} ${sweep} ${x2} ${y2}" fill="none" stroke="${col(c)}" stroke-width="${o.sw || 2.5}"/>` +
      (o.l ? t(lm[0], lm[1] + 5, o.l, { a: 'middle', s: o.ls || 16, c, w: 700 }) : '') + (o.mid ? m : '');
  }
  // right-angle mark at `at` between math directions d1 and d2 (unit-ish), size s px
  function rmark(M, at, d1, d2, s = 12, c = 'c') {
    const [x, y] = M(...at), n = d => { const l = Math.hypot(d[0], d[1]); return [d[0] / l, -d[1] / l]; };
    const u = n(d1), v = n(d2);
    const p1 = [x + s * u[0], y + s * u[1]], p2 = [x + s * (u[0] + v[0]), y + s * (u[1] + v[1])], p3 = [x + s * v[0], y + s * v[1]];
    return `<polyline points="${[p1, p2, p3].map(q => q.map(n1).join(',')).join(' ')}" fill="none" stroke="${col(c)}" stroke-width="2"/>`;
  }
  // the skewed grid laid down by C and D: lines k·C + s·D and s·C + k·D for |k| <= n, clipped to a px rect
  let clipN = 0;
  function skew(M, C, D, n = 6, c = 's', o = {}) {
    const id = 'sk' + (++clipN) + (o.id || '');
    const [cx, cy, cw, ch] = o.clip || [0, 0, 1000, 562.5];
    let s = '';
    for (let k = -n; k <= n; k++) {
      s += seg(M, [k * C[0] - n * D[0], k * C[1] - n * D[1]], [k * C[0] + n * D[0], k * C[1] + n * D[1]], c, { sw: 1.2, op: o.op || 0.55 });
      s += seg(M, [k * D[0] - n * C[0], k * D[1] - n * C[1]], [k * D[0] + n * C[0], k * D[1] + n * C[1]], c, { sw: 1.2, op: o.op || 0.55 });
    }
    return `<clipPath id="${id}"><rect x="${cx}" y="${cy}" width="${cw}" height="${ch}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  }

  /* ---------------- 3-D (oblique projection) ---------------- */
  // x axis comes toward the viewer (drawn down-left), y to the right, z up
  function iso(ox, oy, u, o = {}) {
    const kx = o.kx != null ? o.kx : 0.48, ky = o.ky != null ? o.ky : 0.3;
    const M = (x, y, z) => [n1(ox + u * (y - kx * x)), n1(oy - u * (z - ky * x))];
    M.u = u;
    return M;
  }
  function axes3(M, L = [3, 3, 3], o = {}) {
    const ax = [[[L[0], 0, 0], 'x'], [[0, L[1], 0], 'y'], [[0, 0, L[2]], 'z']];
    const [ox, oy] = M(0, 0, 0);
    return ax.map(([p, n]) => { const [x, y] = M(...p); return arr(ox, oy, x, y, '#4a505c', { sw: 1.5, h: 8 }) + t(x + (n === 'x' ? -14 : 8), y + (n === 'z' ? -4 : 14), n, { s: 14, c: 'd', it: 1 }); }).join('');
  }
  function vec3(M, a, b, c = 'b', o = {}) { const [x1, y1] = M(...a), [x2, y2] = M(...b), lo = o.lo || [8, -8]; return arr(x1, y1, x2, y2, c, { sw: o.sw || 3, h: 12, dash: o.dash }) + (o.l ? t(x2 + lo[0], y2 + lo[1], o.l, { s: o.ls || 16, c: o.lc || c, w: 700, m: o.lm }) : ''); }
  function poly3(M, pts, c = 'b', o = {}) {
    return `<polygon points="${pts.map(q => M(...q).join(',')).join(' ')}" fill="${col(c)}" fill-opacity="${o.fo != null ? o.fo : 0.14}" stroke="${col(c)}" stroke-width="${o.sw || 1.8}"${o.dash ? ' stroke-dasharray="5 5"' : ''} stroke-linejoin="round"/>`;
  }
  function seg3(M, a, b, c = 'd', o = {}) { const [x1, y1] = M(...a), [x2, y2] = M(...b); return line(x1, y1, x2, y2, c, o); }

  /* ---------------- numbers ---------------- */
  // a row (or, with o.vert, a column) of number cells; o.hi: { index: colour } for cell borders; o.tc: { index: colour } for text
  function cells(x, y, vals, o = {}) {
    const w = o.w || 46, h = o.h || 40, gap = o.gap != null ? o.gap : 4, c = o.c || 'b';
    return vals.map((v, i) => {
      const cx = o.vert ? x : x + i * (w + gap), cy = o.vert ? y + i * (h + gap) : y;
      const cc = (o.hi && o.hi[i]) || c;
      return box(cx, cy, w, h, cc, { fo: o.fo != null ? o.fo : 0.1, rx: 6, sw: 1.6 }) +
        t(cx + w / 2, cy + h / 2 + (o.s || 18) * 0.36, String(v), { a: 'middle', s: o.s || 18, m: 1, c: (o.tc && o.tc[i]) || o.tcol || 'i', w: 600 });
    }).join('');
  }
  cells.w = (n, o = {}) => n * (o.w || 46) + (n - 1) * (o.gap != null ? o.gap : 4);
  // a matrix with square brackets; rows: arrays of strings. o.hr / o.hc: highlighted row / column (colour o.hcol)
  function mat(x, y, rows, o = {}) {
    const cw = o.cw || 46, rh = o.rh || 36, s = o.s || 19, nr = rows.length, nc = rows[0].length;
    const W = nc * cw + 16, H = nr * rh + 10, hc = col(o.hcol || 'a');
    let out = '';
    if (o.hr != null) out += `<rect x="${x + 4}" y="${y + 5 + o.hr * rh}" width="${W - 8}" height="${rh}" rx="6" fill="${hc}" fill-opacity=".16" stroke="${hc}" stroke-width="1.5"/>`;
    if (o.hc != null) out += `<rect x="${x + 8 + o.hc * cw}" y="${y + 3}" width="${cw}" height="${H - 6}" rx="6" fill="${hc}" fill-opacity=".16" stroke="${hc}" stroke-width="1.5"/>`;
    rows.forEach((r, i) => r.forEach((v, j) => {
      const cc = (o.colc && o.colc[j]) || o.c || 'i';
      out += t(x + 8 + j * cw + cw / 2, y + 5 + i * rh + rh / 2 + s * 0.36, String(v), { a: 'middle', s, m: 1, c: cc, w: 600 });
    }));
    const bc = col(o.bc || 'p');
    out += `<path d="M${x + 8} ${y} H${x} V${y + H} H${x + 8}" fill="none" stroke="${bc}" stroke-width="2.2"/>` +
      `<path d="M${x + W - 8} ${y} H${x + W} V${y + H} H${x + W - 8}" fill="none" stroke="${bc}" stroke-width="2.2"/>`;
    return out;
  }
  mat.size = (rows, o = {}) => ({ w: rows[0].length * (o.cw || 46) + 16, h: rows.length * (o.rh || 36) + 10 });

  /* ---------------- machines and cards ---------------- */
  // the Linear Machine: a lilac box with an input notch on the left (two with o.two) and an output spout on the right
  function machine(x, y, o = {}) {
    const w = o.w || 150, h = o.h || 96, C = col(o.c || 'v');
    const ins = o.two ? [y + h * 0.32, y + h * 0.68] : [y + h / 2];
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${C}" fill-opacity=".14" stroke="${C}" stroke-width="2.5"/>`;
    ins.forEach(iy => { s += `<path d="M${x - 16} ${iy - 9} H${x} V${iy + 9} H${x - 16}" fill="none" stroke="${C}" stroke-width="2.5"/>`; });
    s += `<path d="M${x + w} ${y + h / 2 - 9} H${x + w + 16} V${y + h / 2 + 9} H${x + w}" fill="${C}" fill-opacity=".3" stroke="${C}" stroke-width="2.5"/>`;
    if (o.l) s += t(x + w / 2, y + h / 2 + (o.ls || 30) * 0.36, o.l, { a: 'middle', s: o.ls || 30, c: o.c || 'v', w: 700, it: o.it, m: o.lm });
    if (o.sub) s += t(x + w / 2, y + h - 12, o.sub, { a: 'middle', s: 12, c: 'd' });
    return s;
  }
  // the Three Rules card (gold)
  const RULES = ['(i)  linear in each vector', '(ii)  two equal vectors give 0', '(iii)  det(E₁, …, Eₙ) = 1'];
  function rules3(x, y, o = {}) {
    const w = o.w || 330, s = o.s || 16, lh = s * 1.75, c = o.c || 'l';
    return box(x, y, w, 46 + RULES.length * lh, c, { fo: 0.1 }) + t(x + 16, y + 26, o.title || 'Three rules', { s: 15, c, w: 700 }) +
      RULES.map((r, i) => t(x + 16, y + 54 + i * lh, r, { s, c: 'i', w: 600 })).join('');
  }
  // a takeaway banner across the bottom
  function banner(text, o = {}) {
    return box(24, o.y || 500, 952, 46, 'g', { fo: 0.08 }) + t(44, (o.y || 500) + 29, o.label || 'In plain words', { s: 14, c: 'g', w: 700 }) + t(168, (o.y || 500) + 29, text, { s: 16 });
  }

  /* ---------------- surfaces, fields and sets (Close Enough) ---------------- */
  // a polyline through screen points; o.fill closes it as a filled shape
  function pl(pts, c = 'd', o = {}) {
    const tag = o.fill ? 'polygon' : 'polyline';
    return `<${tag} points="${pts.map(q => q.map(n1).join(',')).join(' ')}" fill="${o.fill ? col(o.fill) : 'none'}"${o.fill ? ` fill-opacity="${o.fo != null ? o.fo : 0.14}"` : ''} stroke="${col(c)}" stroke-width="${o.sw || 1.6}" stroke-linejoin="round" stroke-linecap="round"${o.dash ? ' stroke-dasharray="5 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  }
  // sample a parametric f(t) for t from a to b in n steps
  const samp = (f, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  // a curve through math points (2-D M(x, y) or 3-D M(x, y, z))
  const curve = (M, pts, c = 'd', o = {}) => pl(pts.map(p => M(...p)), c, o);
  // a polar wireframe surface z = f(r, θ) in an iso frame: rings at o.rings, o.spokes spokes from o.r0 to o.r1, heights scaled by o.zk
  function wire(M, f, o = {}) {
    const rs = o.rings || [0.5, 1, 1.5, 2], r0 = o.r0 || 0, r1 = o.r1 || 2, ns = o.spokes || 24, c = o.c || 'a', zk = o.zk || 1;
    let s = '';
    for (let k = 0; k < ns; k++) { const th = 2 * Math.PI * k / ns; s += curve(M, samp(r => [r * Math.cos(th), r * Math.sin(th), zk * f(r, th)], r0, r1, 12), c, { sw: 1.1, op: o.op || 0.5 }); }
    rs.forEach(r => { s += curve(M, samp(th => [r * Math.cos(th), r * Math.sin(th), zk * f(r, th)], 0, 2 * Math.PI, 96), c, { sw: 1.5, op: o.op2 || 0.9 }); });
    return s;
  }
  // a horizontal circle of radius r at height z about (cx, cy) in an iso frame
  const ring3 = (M, r, z = 0, c = 'a', o = {}) => curve(M, samp(th => [(o.cx || 0) + r * Math.cos(th), (o.cy || 0) + r * Math.sin(th), z], o.a1 || 0, o.a2 != null ? o.a2 : 2 * Math.PI, 72), c, o);
  // a sphere sketch in an iso frame: outline circle plus a dashed equator
  function sph(M, ctr, r, c = 'c', o = {}) {
    const [x, y] = M(...ctr);
    return `<circle cx="${x}" cy="${y}" r="${n1(r * M.u)}" fill="${col(c)}" fill-opacity="${o.fo != null ? o.fo : 0.06}" stroke="${col(c)}" stroke-width="${o.sw || 1.8}"${o.dash ? ' stroke-dasharray="5 6"' : ''}/>` +
      ring3(M, r, ctr[2], c, { cx: ctr[0], cy: ctr[1], dash: 1, sw: 1.2, op: 0.7 });
  }
  // a disk / ball in a 2-D frame: o.dash for a dotted (not included) edge
  function circ(M, ctr, r, c = 'b', o = {}) {
    const [x, y] = M(...ctr);
    return `<circle cx="${x}" cy="${y}" r="${n1(r * M.u)}" fill="${o.nofill ? 'none' : col(c)}" fill-opacity="${o.fo != null ? o.fo : 0.12}" stroke="${col(c)}" stroke-width="${o.sw || 2}"${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  }
  // a hollow point (left out of a set)
  function hole(M, p, c = 'r', o = {}) { const [x, y] = M(...p); return `<circle cx="${x}" cy="${y}" r="${o.r || 6}" fill="#111318" stroke="${col(c)}" stroke-width="2.2"/>`; }
  // an arrow field: at each math point p, an arrow from p to p + k·F(p)
  function field(M, F, pts, c = 'b', o = {}) {
    const k = o.k || 0.3;
    return pts.map(p => { const v = F(p); if (!v) return ''; const q = p.map((x, i) => x + k * v[i]); const [x1, y1] = M(...p), [x2, y2] = M(...q); return Math.hypot(x2 - x1, y2 - y1) < 3 ? '' : arr(x1, y1, x2, y2, c, { sw: o.sw || 1.8, h: o.h || 7, op: o.op }); }).join('');
  }
  // a sector of an annulus r1..r2, angles a1..a2 (radians) in a 2-D frame
  const sector = (M, r1, r2, a1, a2, c = 'b', o = {}) =>
    pl([...samp(a => M(r2 * Math.cos(a), r2 * Math.sin(a)), a1, a2, 40), ...samp(a => M(r1 * Math.cos(a), r1 * Math.sin(a)), a2, a1, 40)], c, { fill: c, fo: o.fo != null ? o.fo : 0.18, sw: o.sw || 2, dash: o.dash });
  // a solid ring piece r1..r2, angles a1..a2, heights z1..z2 in an iso frame (wireframe)
  function ringSolid(M, r1, r2, a1, a2, z1, z2, c = 'b', o = {}) {
    const P = (r, a, z) => [r * Math.cos(a), r * Math.sin(a), z];
    let s = '';
    [z1, z2].forEach((z, i) => { s += pl([...samp(a => M(...P(r2, a, z)), a1, a2, 40), ...samp(a => M(...P(r1, a, z)), a2, a1, 40)], c, { fill: c, fo: i ? 0.2 : 0.08, sw: 1.8 }); });
    [[r1, a1], [r2, a1], [r1, a2], [r2, a2]].forEach(([r, a]) => { s += seg3(M, P(r, a, z1), P(r, a, z2), c, { sw: 1.6 }); });
    return s;
  }
  // a machine with n input slots and m output spouts
  function machineN(x, y, nIn, nOut, o = {}) {
    const w = o.w || 150, h = o.h || 110, C = col(o.c || 'v');
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${C}" fill-opacity=".14" stroke="${C}" stroke-width="2.5"/>`;
    for (let i = 0; i < nIn; i++) { const iy = y + h * (i + 1) / (nIn + 1); s += `<path d="M${x - 14} ${n1(iy - 7)} H${x} V${n1(iy + 7)} H${x - 14}" fill="none" stroke="${col(o.ci || 'b')}" stroke-width="2.2"/>`; }
    for (let i = 0; i < nOut; i++) { const iy = y + h * (i + 1) / (nOut + 1); s += `<path d="M${x + w} ${n1(iy - 7)} H${x + w + 14} V${n1(iy + 7)} H${x + w}" fill="${col(o.co || 'a')}" fill-opacity=".3" stroke="${col(o.co || 'a')}" stroke-width="2.2"/>`; }
    if (o.l) s += t(x + w / 2, y + h / 2 + (o.ls || 30) * 0.36, o.l, { a: 'middle', s: o.ls || 30, c: o.c || 'v', w: 700, it: o.it, m: o.lm });
    if (o.sub) s += t(x + w / 2, y + h - 12, o.sub, { a: 'middle', s: 12, c: 'd' });
    return s;
  }

  /* ---------------- machines, people and trust diagrams (Built for the Unknown) ---------------- */
  // every icon is drawn about its centre (x, y), ~90 px wide at k = 1; o.c colour (default blue), o.k scale, o.l label under it
  const ico = (body, x, y, o, lh = 52) => g(body, { x, y, k: o.k || 1, op: o.op }) + (o.l ? t(x, y + lh * (o.k || 1), o.l, { a: 'middle', s: o.ls || 14, c: o.lc || 'd', w: 600 }) : '');
  const F_ = (C, fo = 0.18) => `fill="${C}" fill-opacity="${fo}" stroke="${C}" stroke-width="2.5" stroke-linejoin="round"`;
  // a ground rover: box body, three wheels, a sensor mast
  function rover(x, y, o = {}) {
    const C = col(o.c || 'b');
    return ico(`<rect x="-36" y="-20" width="72" height="30" rx="9" ${F_(C)}/>` +
      [-23, 0, 23].map(wx => `<circle cx="${wx}" cy="14" r="9" fill="#16181d" stroke="${C}" stroke-width="2.5"/>`).join('') +
      `<line x1="16" y1="-20" x2="16" y2="-38" stroke="${C}" stroke-width="2.5"/><circle cx="16" cy="-42" r="5" fill="${C}"/>`, x, y, o, 44);
  }
  // a car, side view
  function car(x, y, o = {}) {
    const C = col(o.c || 'b');
    return ico(`<path d="M-48 8 V-6 Q-46 -14 -34 -16 L-20 -30 Q-16 -34 -8 -34 H14 Q22 -34 27 -28 L37 -16 Q48 -14 48 -4 V8 Z" ${F_(C)}/>` +
      `<path d="M-16 -17 L-6 -28 H12 L20 -17 Z" fill="${C}" fill-opacity=".35"/>` +
      [-27, 27].map(wx => `<circle cx="${wx}" cy="10" r="10" fill="#16181d" stroke="${C}" stroke-width="2.5"/>`).join(''), x, y, o, 42);
  }
  // a quadcopter, side view
  function drone(x, y, o = {}) {
    const C = col(o.c || 'b');
    return ico(`<rect x="-16" y="-10" width="32" height="18" rx="6" ${F_(C)}/>` +
      `<line x1="-40" y1="-4" x2="40" y2="-4" stroke="${C}" stroke-width="2.5"/>` +
      [-40, 40].map(rx => `<line x1="${rx}" y1="-4" x2="${rx}" y2="-14" stroke="${C}" stroke-width="2.5"/><ellipse cx="${rx}" cy="-16" rx="20" ry="4" fill="${C}" fill-opacity=".35" stroke="${C}" stroke-width="2"/>`).join('') +
      `<path d="M-10 8 L-16 20 M10 8 L16 20" stroke="${C}" stroke-width="2.5" stroke-linecap="round"/>`, x, y, o, 42);
  }
  // an autonomous underwater vehicle: torpedo, fins, propeller
  function auv(x, y, o = {}) {
    const C = col(o.c || 'b');
    return ico(`<path d="M-52 0 Q-52 -13 -36 -13 H36 L48 -5 V5 L36 13 H-36 Q-52 13 -52 0 Z" ${F_(C)}/>` +
      `<path d="M30 -13 L40 -24 H46 L42 -9 Z M30 13 L40 24 H46 L42 9 Z" fill="${C}" fill-opacity=".5" stroke="${C}" stroke-width="2"/>` +
      `<ellipse cx="54" cy="0" rx="3" ry="11" fill="${C}"/><circle cx="-38" cy="0" r="4" fill="${C}"/>`, x, y, o, 44);
  }
  // a satellite: body, two solar panels, a dish
  function sat(x, y, o = {}) {
    const C = col(o.c || 'b');
    const panel = px => `<rect x="${px}" y="-13" width="40" height="26" rx="3" fill="${C}" fill-opacity=".22" stroke="${C}" stroke-width="2"/>` +
      `<line x1="${px + 13}" y1="-13" x2="${px + 13}" y2="13" stroke="${C}" stroke-width="1.2"/><line x1="${px + 27}" y1="-13" x2="${px + 27}" y2="13" stroke="${C}" stroke-width="1.2"/>`;
    return ico(panel(-64) + panel(24) + `<line x1="-24" y1="0" x2="24" y2="0" stroke="${C}" stroke-width="2"/>` +
      `<rect x="-15" y="-17" width="30" height="34" rx="5" ${F_(C, 0.3)}/><path d="M-9 -17 Q0 -34 9 -17" fill="none" stroke="${C}" stroke-width="2.5"/><line x1="0" y1="-24" x2="0" y2="-32" stroke="${C}" stroke-width="2"/>`, x, y, o, 44);
  }
  // a robot arm: base, two links, a gripper (o.open: jaws apart)
  function arm(x, y, o = {}) {
    const C = col(o.c || 'b');
    return ico(`<rect x="-30" y="22" width="60" height="12" rx="4" ${F_(C)}/><circle cx="-6" cy="14" r="9" ${F_(C, 0.3)}/>` +
      `<line x1="-6" y1="14" x2="-18" y2="-30" stroke="${C}" stroke-width="8" stroke-linecap="round" opacity=".85"/><circle cx="-18" cy="-30" r="7" ${F_(C, 0.3)}/>` +
      `<line x1="-18" y1="-30" x2="28" y2="-38" stroke="${C}" stroke-width="7" stroke-linecap="round" opacity=".85"/>` +
      `<path d="M30 -38 L40 ${o.open ? -50 : -44} M30 -38 L40 ${o.open ? -26 : -32}" stroke="${C}" stroke-width="3.5" stroke-linecap="round"/>`, x, y, o, 54);
  }
  // a robot vacuum, top view
  function vacuum(x, y, o = {}) {
    const C = col(o.c || 'b');
    return ico(`<circle r="30" ${F_(C)}/><circle r="10" fill="none" stroke="${C}" stroke-width="2"/><path d="M-24 -18 A30 30 0 0 1 24 -18" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round"/>`, x, y, o, 48);
  }
  // a walking robot (four legs), side view; o.stride bends the legs
  function walker(x, y, o = {}) {
    const C = col(o.c || 'b');
    const leg = (hx, a) => `<path d="M${hx} -4 L${hx + a} 12 L${hx} 28" fill="none" stroke="${C}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
    return ico(`<rect x="-36" y="-22" width="64" height="22" rx="8" ${F_(C)}/><rect x="28" y="-30" width="18" height="16" rx="5" ${F_(C, 0.3)}/>` +
      leg(-28, o.stride ? -10 : 8) + leg(-16, 8) + leg(12, o.stride ? 12 : 8) + leg(22, 8), x, y, o, 46);
  }
  // an immobot: a stationary box with a screen and a dial, giving off small waves (it changes its surroundings)
  function immobot(x, y, o = {}) {
    const C = col(o.c || 'b');
    return ico(`<rect x="-30" y="-30" width="60" height="60" rx="10" ${F_(C)}/><rect x="-20" y="-20" width="40" height="18" rx="3" fill="${C}" fill-opacity=".35"/>` +
      `<circle cx="0" cy="14" r="8" fill="none" stroke="${C}" stroke-width="2.5"/><line x1="0" y1="14" x2="5" y2="9" stroke="${C}" stroke-width="2.5"/>` +
      [40, 50].map(r => `<path d="M${r} -12 Q${r + 6} 0 ${r} 12" fill="none" stroke="${C}" stroke-width="2" opacity=".6"/>`).join(''), x, y, o, 50);
  }
  // a person: head and shoulders; paper grey unless told otherwise
  function person(x, y, o = {}) {
    const C = col(o.c || 'p');
    return ico(`<circle cx="0" cy="-22" r="10" fill="${C}" fill-opacity=".85"/><path d="M-18 16 Q-19 -6 0 -7 Q19 -6 18 16 Z" fill="${C}" fill-opacity=".55" stroke="${C}" stroke-width="2"/>`, x, y, o, 38);
  }
  // a power switch: o.on true (green, knob right) or false (grey, knob left)
  function pswitch(x, y, on, o = {}) {
    const C = col(on ? 'g' : 'd');
    return `<rect x="${x - 22}" y="${y - 12}" width="44" height="24" rx="12" fill="${C}" fill-opacity=".25" stroke="${C}" stroke-width="2"/>` +
      `<circle cx="${on ? x + 10 : x - 10}" cy="${y}" r="8" fill="${C}"/>` + (o.l !== false ? t(x + 32, y + 5, on ? 'ON' : 'OFF', { s: 13, c: on ? 'g' : 'd', w: 700 }) : '');
  }
  // a spec sheet: lilac paper with a folded corner, a title and ruled lines (or given text lines)
  function doc(x, y, w, h, title, lines = null, o = {}) {
    const C = col(o.c || 'v'), f = 16;
    let s = `<path d="M${x} ${y} H${x + w - f} L${x + w} ${y + f} V${y + h} H${x} Z" fill="${C}" fill-opacity="${o.fo != null ? o.fo : 0.14}" stroke="${C}" stroke-width="2.2" stroke-linejoin="round"/>` +
      `<path d="M${x + w - f} ${y} V${y + f} H${x + w}" fill="none" stroke="${C}" stroke-width="1.8"/>`;
    if (title) s += t(x + 14, y + 26, title, { s: o.ts || 15, c: o.tc || (o.c || 'v'), w: 700 });
    if (lines) s += lines.map((l, i) => t(x + 14, y + 52 + i * (o.lh || 22), l, { s: o.bs || 14, c: 'i' })).join('');
    else for (let yy = y + 44; yy < y + h - 10; yy += 14) s += `<line x1="${x + 14}" y1="${yy}" x2="${x + w - 18 - ((yy * 7) % 30)}" y2="${yy}" stroke="${C}" stroke-width="3" stroke-linecap="round" opacity=".45"/>`;
    return s;
  }
  // a soft blob: the cloud of situations (amber unless told otherwise)
  function cloud(cx, cy, rx, ry, o = {}) {
    const C = col(o.c || 'a'), ph = o.ph || 0;
    const pts = samp(a => { const r = 1 + 0.07 * Math.sin(5 * a + ph) + 0.05 * Math.sin(3 * a + 1 + ph); return [cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a)]; }, 0, 2 * Math.PI, 90);
    return pl(pts, o.c || 'a', { fill: o.c || 'a', fo: o.fo != null ? o.fo : 0.1, sw: o.sw || 2, dash: o.dash });
  }
  // scattered dots inside an ellipse (deterministic), e.g. test cases or observations
  function dots(cx, cy, rx, ry, n, c = 'c', o = {}) {
    let s = '', seed = o.seed || 7;
    const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (let i = 0; i < n; i++) { const a = rnd() * 2 * Math.PI, r = Math.sqrt(rnd()); s += `<circle cx="${n1(cx + rx * r * Math.cos(a))}" cy="${n1(cy + ry * r * Math.sin(a))}" r="${o.r || 4.5}" fill="${col(c)}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`; }
    return s;
  }


  /* ---------------- robot kit (From Chip to Grip) ---------------- */
  const R_ = (x, y, w, h, c, fo = 0.18, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx != null ? o.rx : 4}" fill="${col(o.fill || c)}" fill-opacity="${fo}" stroke="${col(c)}" stroke-width="${o.sw != null ? o.sw : 2}"${o.dash ? ' stroke-dasharray="5 5"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const C_ = (x, y, r, c, fo = 0.18, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${o.fill === 'none' ? 'none' : col(o.fill || c)}" fill-opacity="${fo}" stroke="${col(c)}" stroke-width="${o.sw != null ? o.sw : 2}"${o.dash ? ' stroke-dasharray="5 5"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const PA = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const rad = d => d * Math.PI / 180;

  // an IC package: body with o.pins pins per side, label and sublabel (blue by default)
  function chip(x, y, w, h, o = {}) {
    const c = o.c || 'b', np = o.pins || 6;
    let s = '';
    for (let i = 0; i < np; i++) {
      const py = y + h * (i + 0.5) / np;
      s += line(x - 10, py, x, py, c, { sw: 3 }) + line(x + w, py, x + w + 10, py, c, { sw: 3 });
    }
    s += R_(x, y, w, h, c, o.fo != null ? o.fo : 0.16, { rx: 6, sw: 2.5 }) + C_(x + 12, y + 12, 4, c, 0.8, { sw: 0 });
    if (o.l) s += t(x + w / 2, y + h / 2 + (o.ls || 18) * 0.36 - (o.sub ? 8 : 0), o.l, { a: 'middle', s: o.ls || 18, c, w: 700, m: o.lm });
    if (o.sub) s += t(x + w / 2, y + h / 2 + 18, o.sub, { a: 'middle', s: 12, c: 'd' });
    return s;
  }
  // an LED: o.on lights it (colour o.c, default amber) with a glow
  function led(x, y, on, o = {}) {
    const c = o.c || 'a', r = o.r || 14;
    return (on ? C_(x, y, r * 2.2, c, 0.12, { sw: 0 }) : '') + C_(x, y, r, on ? c : 'd', on ? 0.9 : 0.12, { sw: 2 }) +
      line(x - 6, y + r, x - 6, y + r + 16, 'd', { sw: 2 }) + line(x + 6, y + r, x + 6, y + r + 12, 'd', { sw: 2 }) +
      (o.l ? t(x, y + r + 34, o.l, { a: 'middle', s: 13, c: 'd' }) : '');
  }
  // a DC motor: circle with an M, a shaft to the right; o.dir 1 (counter-clockwise) / -1 (clockwise) adds a spin arrow
  function motor(x, y, o = {}) {
    const r = o.r || 26, c = o.c || 'v';
    let s = line(x + r, y, x + r + 18, y, c, { sw: 5 }) + C_(x, y, r, c, 0.16, { sw: 2.5 }) + t(x, y + 7, 'M', { a: 'middle', s: 20, c, w: 800 });
    if (o.dir) {
      const R = r + 10, a1 = o.dir > 0 ? 200 : -20, a2 = o.dir > 0 ? 320 : 100;
      const p = a => [x + R * Math.cos(rad(a)), y - R * Math.sin(rad(a))];
      const [x1, y1] = p(a1), [x2, y2] = p(a2), [x0, y0] = p(a2 - 8 * Math.sign(a2 - a1));
      s += `<path d="M${n1(x1)} ${n1(y1)} A${R} ${R} 0 0 ${o.dir > 0 ? 0 : 1} ${n1(x2)} ${n1(y2)}" fill="none" stroke="${col(o.dc || 'a')}" stroke-width="3"/>` + arr(x0, y0, x2 + (x2 - x0), y2 + (y2 - y0), o.dc || 'a', { sw: 0.1, h: 12 });
    }
    if (o.l) s += t(x, y + r + 24, o.l, { a: 'middle', s: 13, c: 'd', w: 600 });
    return s;
  }
  // a switch between (x, y) and (x, y + len), drawn vertically; closed: a straight bar
  function swv(x, y, len, closed, o = {}) {
    const c = closed ? (o.c || 'a') : 'd';
    return C_(x, y, 4, c, 1, { sw: 0 }) + C_(x, y + len, 4, c, 1, { sw: 0 }) +
      (closed ? line(x, y, x, y + len, c, { sw: 4 }) : line(x, y + len, x - len * 0.55, y + len * 0.2, c, { sw: 3 })) +
      (o.l ? t(x + (o.lr ? 12 : -12), y + len / 2 + 5, o.l, { a: o.lr ? 'start' : 'end', s: 14, c: closed ? (o.c || 'a') : 'd', w: 700 }) : '');
  }
  // the H-bridge: rails at y and y + 220, legs at x and x + 240, motor in the middle.
  // state: 'off' | 'fwd' (S1 + S4: current left → right through the motor) | 'rev' (S3 + S2) | 'short' (S1 + S2: shoot-through)
  function hbridge(x, y, state = 'off', o = {}) {
    const W = 240, H = 220, my = y + H / 2, on = { off: [], fwd: [1, 4], rev: [3, 2], short: [1, 2] }[state];
    const S = i => on.includes(i);
    let s = line(x - 30, y, x + W + 30, y, 'r', { sw: 3 }) + t(x - 34, y + 5, '+V', { a: 'end', s: 15, c: 'r', w: 700 }) +
      line(x - 30, y + H, x + W + 30, y + H, 'd', { sw: 3 }) + t(x - 34, y + H + 5, 'GND', { a: 'end', s: 15, c: 'd', w: 700 });
    s += line(x, y, x, y + 20, 'd') + swv(x, y + 20, 60, S(1), { l: 'S1' }) + line(x, y + 80, x, y + 140, 'd') + swv(x, y + 140, 60, S(2), { l: 'S2', c: state === 'short' ? 'r' : 'a' }) + line(x, y + 200, x, y + H, 'd');
    s += line(x + W, y, x + W, y + 20, 'd') + swv(x + W, y + 20, 60, S(3), { l: 'S3', lr: 1 }) + line(x + W, y + 80, x + W, y + 140, 'd') + swv(x + W, y + 140, 60, S(4), { l: 'S4', lr: 1 }) + line(x + W, y + 200, x + W, y + H, 'd');
    s += line(x, my, x + W / 2 - 30, my, 'd') + line(x + W / 2 + 48, my, x + W, my, 'd') + motor(x + W / 2, my, { r: 26, dir: state === 'fwd' ? -1 : state === 'rev' ? 1 : 0 });
    if (state === 'fwd' || state === 'rev') {
      const L = state === 'fwd' ? x : x + W, Rr = state === 'fwd' ? x + W : x;
      s += PA(`M${L + (state === 'fwd' ? 14 : -14)} ${y + 8} V${my - 14} H${Rr + (state === 'fwd' ? -14 : 14)} V${y + H - 8}`, 'a', { sw: 3, dash: 1, op: 0.85 }) +
        arr(Rr + (state === 'fwd' ? -14 : 14), y + H - 40, Rr + (state === 'fwd' ? -14 : 14), y + H - 10, 'a', { sw: 3 });
    }
    if (state === 'short') s += PA(`M${x + 14} ${y + 8} V${y + H - 8}`, 'r', { sw: 4, dash: 1 }) + t(x + 24, my + 40, 'short circuit!', { s: 16, c: 'r', w: 800 });
    return s;
  }
  // the robot loop: sensor (amber) → controller (blue) → actuator (lilac), power below; o.lit: subset of 'sca p' to emphasise; o.k scale
  function loopD(x0, y0, o = {}) {
    if (o.k) return g(loopD(0, 0, { ...o, k: 0 }), { x: x0, y: y0, k: o.k });
    const x = x0, y = y0, w = o.w || 170, h = o.h || 70, gap = o.gap || 70, dim = k => (o.lit && !o.lit.includes(k) ? 0.35 : 1);
    const L = o.labels || ['sensor', 'controller', 'actuator'];
    let s = g(box(x, y, w, h, 'a', { l: L[0], ls: 20 }), { op: dim('s') }) +
      g(box(x + w + gap, y, w, h, 'b', { l: L[1], ls: 20 }), { op: dim('c') }) +
      g(box(x + 2 * (w + gap), y, w, h, 'v', { l: L[2], ls: 20 }), { op: dim('a') }) +
      arr(x + w + 4, y + h / 2, x + w + gap - 4, y + h / 2, 'd', { sw: 3 }) + arr(x + 2 * w + gap + 4, y + h / 2, x + 2 * (w + gap) - 4, y + h / 2, 'd', { sw: 3 });
    if (o.power !== false) {
      const px = x + w + gap, py = y + h + 60;
      s += g(box(px, py, w, 46, 'p', { l: 'power', ls: 16, fo: 0.06 }) +
        PA(`M${px} ${py + 23} H${x + w / 2} V${y + h + 4}`, 'p', { sw: 1.8, dash: 1 }) + PA(`M${px + w} ${py + 23} H${x + 2 * (w + gap) + w / 2} V${y + h + 4}`, 'p', { sw: 1.8, dash: 1 }) +
        line(px + w / 2, py, px + w / 2, y + h + 4, 'p', { sw: 1.8, dash: 1 }), { op: dim('p') });
    }
    if (o.back) s += PA(`M${x + 2 * (w + gap) + w / 2} ${y - 4} V${y - 46} H${x + w / 2} V${y - 8}`, o.back, { sw: 2.5, dash: 1 }) + arr(x + w / 2, y - 30, x + w / 2, y - 4, o.back, { sw: 2.5 }) +
      t(x + w + gap + w / 2, y - 54, o.backl || 'the world changes', { a: 'middle', s: 14, c: o.back, w: 600 });
    return s;
  }
  loopD.width = (o = {}) => 3 * (o.w || 170) + 2 * (o.gap || 70);
  // a planar two-link arm in screen px: base at (x0, y0), link lengths L1, L2 px, joint angles th1, th2 in degrees (maths sense, counter-clockwise)
  function arm2(x0, y0, L1, L2, th1, th2, o = {}) {
    const c = o.c || 'v', sw = o.sw || 12, op = o.op;
    const [ex, ey] = [x0 + L1 * Math.cos(rad(th1)), y0 - L1 * Math.sin(rad(th1))];
    const [tx, ty] = [ex + L2 * Math.cos(rad(th1 + th2)), ey - L2 * Math.sin(rad(th1 + th2))];
    const lk = (a, b, cc, d) => `<line x1="${n1(a[0])}" y1="${n1(a[1])}" x2="${n1(b[0])}" y2="${n1(b[1])}" stroke="${col(cc)}" stroke-width="${sw}" stroke-linecap="round" opacity="${d ? 0.5 : 0.85}"${d ? ' stroke-dasharray="3 9"' : ''}/>`;
    let s = '';
    if (!o.nobase) s += R_(x0 - 30, y0 + 10, 60, 14, 'p', 0.25, { rx: 3 }) + line(x0, y0, x0, y0 + 10, 'p', { sw: 6 });
    s += lk([x0, y0], [ex, ey], c, o.ghost) + lk([ex, ey], [tx, ty], c, o.ghost) + C_(x0, y0, sw * 0.8, c, 0.4, { sw: 2.5 }) + C_(ex, ey, sw * 0.7, c, 0.4, { sw: 2.5 });
    if (!o.nogrip) {
      const a = rad(th1 + th2), px = -Math.sin(a), py = -Math.cos(a), gw = o.open ? 14 : 9, gl = 18;
      s += `<path d="M${n1(tx + px * gw)} ${n1(ty + py * gw)} L${n1(tx - px * gw)} ${n1(ty - py * gw)} M${n1(tx + px * gw)} ${n1(ty + py * gw)} l${n1(gl * Math.cos(a))} ${n1(-gl * Math.sin(a))} M${n1(tx - px * gw)} ${n1(ty - py * gw)} l${n1(gl * Math.cos(a))} ${n1(-gl * Math.sin(a))}" fill="none" stroke="${col(c)}" stroke-width="4" stroke-linecap="round"${o.ghost ? ' opacity=".5"' : ''}/>`;
    }
    return op != null ? g(s, { op }) : s;
  }
  arm2.pts = (x0, y0, L1, L2, th1, th2) => { const e = [x0 + L1 * Math.cos(rad(th1)), y0 - L1 * Math.sin(rad(th1))]; return { e, t: [e[0] + L2 * Math.cos(rad(th1 + th2)), e[1] - L2 * Math.sin(rad(th1 + th2))] }; };
  // a 2-D coordinate frame: origin (x, y), rotated ang degrees (counter-clockwise), arrow length len; o.n names ['x', 'y']
  function frame2(x, y, ang, len = 60, o = {}) {
    const c = o.c || 'c', n = o.n || ['x', 'y'], a = rad(ang);
    const X = [x + len * Math.cos(a), y - len * Math.sin(a)], Y = [x - len * Math.sin(a), y - len * Math.cos(a)];
    return arr(x, y, X[0], X[1], c, { sw: o.sw || 2.5, h: 10 }) + arr(x, y, Y[0], Y[1], c, { sw: o.sw || 2.5, h: 10 }) +
      t(X[0] + 8 * Math.cos(a) + 2, X[1] - 8 * Math.sin(a) + 5, n[0], { s: o.s || 15, c, w: 700, it: 1 }) + t(Y[0] - 8 * Math.sin(a) - 4, Y[1] - 8 * Math.cos(a), n[1], { s: o.s || 15, c, w: 700, it: 1 }) +
      C_(x, y, 4, c, 1, { sw: 0 }) + (o.l ? t(x - 10, y + 20, o.l, { a: 'end', s: 14, c, w: 700 }) : '');
  }
  // a hobby servo, side view: box, output horn on top; o.open shows motor, gears, pot and driver inside
  function servo(x, y, o = {}) {
    const c = o.c || 'v', w = o.w || 200, h = o.h || 120;
    let s = R_(x, y, w, h, c, 0.1, { rx: 10, sw: 2.5 }) + C_(x + w * 0.72, y - 8, 16, c, 0.3) + R_(x + w * 0.72 - 40, y - 14, 80, 10, c, 0.4, { rx: 5 });
    s += [['b', 'signal'], ['r', '+'], ['d', '−']].map(([cc, l], i) => line(x, y + h * 0.35 + i * 14, x - 50, y + h * 0.35 + i * 14, cc, { sw: 3 }) + t(x - 56, y + h * 0.35 + i * 14 + 4, l, { a: 'end', s: 12, c: cc, w: 600 })).join('');
    if (o.open) {
      s += motor(x + 46, y + h * 0.62, { r: 22, c }) + gear(x + w * 0.72, y + h * 0.45, 24, c) + gear(x + w * 0.5, y + h * 0.58, 15, c) +
        R_(x + w * 0.66, y + h * 0.72, 54, 26, 'a', 0.2) + t(x + w * 0.66 + 27, y + h * 0.72 + 18, 'pot', { a: 'middle', s: 12, c: 'a', w: 700 }) +
        R_(x + 14, y + 12, 58, 26, 'b', 0.2) + t(x + 43, y + 30, 'driver', { a: 'middle', s: 12, c: 'b', w: 700 });
    }
    return s;
  }
  // a gear: n teeth around radius r
  function gear(x, y, r, c = 'v', o = {}) {
    const n = o.n || Math.max(8, Math.round(r / 2.6)), pts = [];
    for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n, rr = i % 2 ? r : r * 0.8; pts.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]); }
    return pl(pts, c, { fill: c, fo: 0.16, sw: 1.8 }) + C_(x, y, r * 0.22, c, 0.5, { sw: 1.5 });
  }
  // a stepper motor, end view: rotor arrow at rot degrees, 4 stator coils (N, E, S, W); o.lit index 0..3 glows
  function stepper(x, y, rot = 90, o = {}) {
    const r = o.r || 70, c = o.c || 'v';
    let s = C_(x, y, r, c, 0.06, { sw: 2.5 });
    [90, 0, 270, 180].forEach((a, i) => {
      const cx = x + (r - 14) * Math.cos(rad(a)), cy = y - (r - 14) * Math.sin(rad(a)), lit = o.lit === i;
      s += `<rect x="${n1(cx - 13)}" y="${n1(cy - 13)}" width="26" height="26" rx="5" fill="${col(lit ? 'a' : 'd')}" fill-opacity="${lit ? 0.8 : 0.2}" stroke="${col(lit ? 'a' : 'd')}" stroke-width="2"/>`;
    });
    const ex = x + (r - 34) * Math.cos(rad(rot)), ey = y - (r - 34) * Math.sin(rad(rot));
    return s + C_(x, y, 9, c, 0.6) + arr(x - (ex - x) * 0.4, y - (ey - y) * 0.4, ex, ey, c, { sw: 6, h: 14 });
  }
  // a cylinder with a piston rod: body at (x, y) w × h, rod sticks out to the right by ext px; o.c fluid colour
  function piston(x, y, w, h, ext, o = {}) {
    const c = o.c || 'v', f = o.fluid;
    return (f ? R_(x + 4, y + 4, w * 0.45, h - 8, f, 0.35, { sw: 0 }) : '') + R_(x, y, w, h, c, 0.06, { rx: 6, sw: 2.5 }) +
      R_(x + w * 0.45, y + 4, 14, h - 8, c, 0.5, { rx: 2 }) + R_(x + w * 0.45 + 14, y + h / 2 - 7, w * 0.55 + ext - 14, 14, c, 0.35, { rx: 4 }) +
      (o.l ? t(x + w / 2, y + h + 22, o.l, { a: 'middle', s: 14, c: 'd', w: 600 }) : '');
  }
  // a row of lamps for a binary word; bits: string like '10110010'
  function lamps(x, y, bits, o = {}) {
    const d = o.d || 44, c = o.c || 'a';
    return [...bits].map((b, i) => C_(x + i * d, y, d * 0.36, b === '1' ? c : 'd', b === '1' ? 0.85 : 0.1, { sw: 2 }) +
      (o.w ? t(x + i * d, y + d * 0.36 + 20, String(2 ** (bits.length - 1 - i)), { a: 'middle', s: 12, c: 'd', m: 1 }) : '')).join('');
  }
  // a signal trace: y = f(u), u from 0..1, drawn in a w × h box at (x, y); f returns -1..1
  function trace(x, y, w, h, f, c = 'a', o = {}) {
    const n = o.n || 200;
    return pl(samp(u => [x + u * w, y + h / 2 - f(u) * h / 2], 0, 1, n), c, { sw: o.sw || 2, op: o.op });
  }
  // a code card: lines of code in mono; o.hi: index of a highlighted line (colour o.hc); o.title
  function code(x, y, w, lines, o = {}) {
    const lh = o.lh || 24, s = o.s || 16, top = o.title ? 34 : 14, h = top + lines.length * lh + 10;
    let out = R_(x, y, w, h, o.c || 's', 0.06, { rx: 10, sw: 1.6 });
    if (o.title) out += t(x + 14, y + 23, o.title, { s: 13, c: o.c || 'd', w: 700 });
    if (o.hi != null) out += R_(x + 6, y + top + o.hi * lh - 2, w - 12, lh, o.hc || 'a', 0.16, { rx: 4, sw: 1.2 });
    lines.forEach((l, i) => { out += t(x + 16, y + top + i * lh + lh * 0.72, l, { s, m: 1, c: (o.lc && o.lc[i]) || 'i' }); });
    return out;
  }
  code.h = (n, o = {}) => (o.title ? 34 : 14) + n * (o.lh || 24) + 10;
  // a hand, palm towards the viewer; o.closed curls the fingers; grey unless o.c
  function hand(x, y, o = {}) {
    const c = o.c || 'p', k = o.k || 1, cl = o.closed;
    const fing = [[-27, 0], [-9, -8], [9, -6], [26, 2]].map(([fx, lift], i) => cl
      ? `<rect x="${fx - 8}" y="${-34}" width="17" height="24" rx="8" ${'fill="' + col(c) + '" fill-opacity=".35" stroke="' + col(c) + '" stroke-width="2"'}/>`
      : `<rect x="${fx - 8}" y="${-92 + lift + (i === 3 ? 10 : 0)}" width="17" height="${62 - lift - (i === 3 ? 10 : 0)}" rx="8" fill="${col(c)}" fill-opacity=".35" stroke="${col(c)}" stroke-width="2"/>`).join('');
    const thumb = cl ? `<rect x="-52" y="-22" width="34" height="16" rx="8" transform="rotate(-20 -40 -14)" fill="${col(c)}" fill-opacity=".35" stroke="${col(c)}" stroke-width="2"/>`
      : `<rect x="-62" y="-30" width="18" height="48" rx="9" transform="rotate(-35 -53 -6)" fill="${col(c)}" fill-opacity=".35" stroke="${col(c)}" stroke-width="2"/>`;
    return g(fing + thumb + `<rect x="-38" y="-34" width="76" height="70" rx="22" fill="${col(c)}" fill-opacity=".25" stroke="${col(c)}" stroke-width="2.5"/>` + R_(-24, 36, 48, 40, c, 0.15, { rx: 8 }), { x, y, k, op: o.op });
  }
  // a battery: o.l label
  function battery(x, y, o = {}) {
    const c = o.c || 'g';
    return R_(x, y, 70, 36, c, 0.12, { rx: 6 }) + R_(x + 70, y + 11, 8, 14, c, 0.5, { rx: 2 }) + R_(x + 6, y + 6, 40, 24, c, 0.5, { rx: 3, sw: 0 }) +
      (o.l ? t(x + 39, y + 56, o.l, { a: 'middle', s: 13, c: 'd', w: 600 }) : '');
  }
  // an ultrasonic module: two transducer cans on a board (amber)
  function sonar(x, y, o = {}) {
    const c = o.c || 'a';
    return R_(x - 50, y - 22, 100, 44, c, 0.1, { rx: 6 }) + C_(x - 24, y, 17, c, 0.25) + C_(x + 24, y, 17, c, 0.25) + C_(x - 24, y, 7, c, 0.5, { sw: 0 }) + C_(x + 24, y, 7, c, 0.5, { sw: 0 });
  }
  // a time-plot frame: axes at (x, y) w × h, optional labels; returns the axes; T(u, v) maps u 0..1, v 0..1 to px
  function tplot(x, y, w, h, o = {}) {
    return arr(x, y + h, x + w + 10, y + h, 'd', { sw: 1.8, h: 8 }) + arr(x, y + h, x, y - 10, 'd', { sw: 1.8, h: 8 }) +
      (o.xl ? t(x + w + 8, y + h + 20, o.xl, { a: 'end', s: 13, c: 'd', it: 1 }) : '') + (o.yl ? t(x + 8, y - 4, o.yl, { s: 13, c: 'd', it: 1 }) : '');
  }
  const tmap = (x, y, w, h) => (u, v) => [x + u * w, y + h - v * h];


  /* ---------------- Lean kit (Everything Evaluates series) ----------------
     colour language: gold a = values · teal c = types · lilac v = constructors, keywords, data shapes ·
     blue b = functions and commands · rose r = errors · green g = checked answers, sharing · grey d/p = unknowns, other languages */
  const MW = 0.6; // JetBrains Mono advance, in em
  const KW = new Set(['def', 'fun', 'match', 'with', 'structure', 'inductive', 'where', 'if', 'then', 'else', 'let', 'rec', 'abbrev', 'namespace', 'open', 'in', 'end', 'deriving', 'do', 'return', 'example', 'theorem', 'λ', 'import', 'by', 'require', 'from', 'package', 'type', 'val', 'assert', 'massert', 'not', 'partial_fixpoint', 'termination_by', 'decreasing_by', 'mut']);
  const TAC = new Set(['unfold', 'step', 'simp', 'simp_all', 'split', 'scalar_tac', 'scalar_decr_tac', 'agrind', 'intro', 'induction']);
  const IDC = { Return: 'a', Fail: 'r', ListCons: 'v', ListNil: 'v', Cons: 'v', Nil: 'v', Some: 'v', None: 'v', ok: 'a', fail: 'r', div: 'd', cont: 'b', done: 'g' };
  const TOK = /((?<!<)--(?!>).*$)|("(?:[^"\\]|\\.)*")|('(?:[^'\\]|\\.)')|(#[a-z]+)|([A-Za-zα-ωΑ-Ω_][\w'?!α-ω]*(?:\.[\w'?!]+)*)|(\d+(?:\.\d+)?)|(\s+)|(.)/g;
  // one line of Lean, coloured token by token; o.s size, o.c base colour, o.op, o.a anchor
  function lc(x, y, src, o = {}) {
    // ⦃ ⦄ are not in the mono font: leave their cells blank and draw each one, centred in its cell, from a math font
    if (/[⦃⦄]/.test(String(src)) && !o.a) {
      const cs = [...String(src)], s = o.s || 18;
      const over = cs.map((ch, i) => ch === '⦃' || ch === '⦄' ? `<text x="${n1(x + (i + 0.5) * s * MW)}" y="${n1(y + s * 0.04)}" font-size="${n1(s * 1.12)}" fill="${col(o.c || 'i')}" text-anchor="middle" font-family="'Noto Sans Math','STIX Two Math','Cambria Math',serif"${o.op != null ? ` opacity="${o.op}"` : ''}>${ch}</text>` : '').join('');
      return lc(x, y, cs.map(ch => ch === '⦃' || ch === '⦄' ? ' ' : ch).join(''), o) + over;
    }
    let out = '', m;
    TOK.lastIndex = 0;
    const S = String(src);
    while ((m = TOK.exec(S)) && m[0] !== '') {
      const [tok, com, str, chr, cmd, id, num] = m;
      let c = null;
      if (com) c = 'd';
      else if (str || chr || num) c = 'a';
      else if (cmd) c = 'b';
      else if (id) {
        if (IDC[id]) c = IDC[id];
        else if (KW.has(id)) c = 'v';
        else if (TAC.has(id)) c = 'b';
        else if (/^[A-Z]/.test(id) && id.split('.').every(p => /^[A-Z]/.test(p))) c = 'c';
        else if (/^(Type|Prop)$/.test(id)) c = 'c';
      }
      out += c ? `<tspan fill="${col(c)}">${e(tok)}</tspan>` : e(tok);
      if (TOK.lastIndex >= S.length) break;
    }
    return `<text x="${n1(x)}" y="${n1(y)}" font-size="${o.s || 18}" fill="${col(o.c || 'i')}" class="mono" xml:space="preserve"${o.a ? ` text-anchor="${o.a}"` : ''}${o.op != null ? ` opacity="${o.op}"` : ''} font-weight="${o.w || 500}">${out}</text>`;
  }
  lc.w = (src, s = 18) => String(src).length * s * MW;
  // a code panel: lines of Lean; o.title, o.hi index (o.hc colour), o.s, o.lh, o.h fixed height
  function codeL(x, y, w, lines, o = {}) {
    const s = o.s || 18, lh = o.lh || s * 1.45, top = o.title ? 36 : 16, h = o.h || top + lines.length * lh + 12;
    let out = R_(x, y, w, h, o.c || 's', 0.06, { rx: 10, sw: 1.6 });
    if (o.title) out += t(x + 14, y + 24, o.title, { s: 13, c: o.tc || 'd', w: 700 });
    if (o.hi != null) [].concat(o.hi).forEach(k => { out += R_(x + 6, y + top + k * lh - 2, w - 12, lh, o.hc || 'a', 0.14, { rx: 4, sw: 1.2 }); });
    lines.forEach((l, i) => { out += lc(x + 16, y + top + i * lh + lh * 0.7, l, { s }); });
    return out;
  }
  codeL.h = (n, o = {}) => (o.title ? 36 : 16) + n * (o.lh || (o.s || 18) * 1.45) + 12;
  // the infoview: what Lean replies. lines in mono; o.err makes it an error (rose), o.title overrides the header
  function info(x, y, w, lines, o = {}) {
    const s = o.s || 18, lh = o.lh || s * 1.4, h = o.h || 40 + lines.length * lh, c = o.err ? 'r' : (o.c || 'c');
    let out = R_(x, y, w, h, c, 0.07, { rx: 10, sw: 1.8 }) + t(x + 14, y + 24, o.title || (o.err ? 'Lean: error' : 'Lean says'), { s: 13, c, w: 700 });
    lines.forEach((l, i) => { out += t(x + 16, y + 40 + i * lh + s * 0.55, l, { s, m: 1, c: o.lc || (o.err ? 'i' : 'a'), w: 500 }); });
    return out;
  }
  info.h = (n, o = {}) => 40 + n * (o.lh || (o.s || 18) * 1.4);
  // "Lean says no": a rose card, the message cut to a few mono lines, then a plain reading in sans
  function nope(x, y, w, msg, plain, o = {}) {
    const s = o.s || 15, lh = s * 1.4, ph = plain ? 46 : 0, h = 42 + msg.length * lh + ph;
    let out = R_(x, y, w, h, 'r', 0.08, { rx: 10, sw: 2 }) + t(x + 14, y + 24, o.title || 'Lean says no', { s: 13, c: 'r', w: 800 });
    msg.forEach((l, i) => { out += t(x + 16, y + 44 + i * lh, l, { s, m: 1, c: 'p' }); });
    if (plain) out += line(x + 14, y + h - ph + 4, x + w - 14, y + h - ph + 4, 'r', { sw: 1, op: 0.4 }) + t(x + 16, y + h - 15, plain, { s: o.ps || 17, c: 'i', w: 600 });
    return out;
  }
  nope.h = (n, plain = true, s = 15) => 42 + n * s * 1.4 + (plain ? 46 : 0);
  // a rewrite-ladder row: ⇒ then a code line; ⟦…⟧ marks the part about to be replaced (a gold glow behind it)
  function rung(x, y, src, o = {}) {
    const s = o.s || 20, S = String(src), i0 = S.indexOf('⟦'), i1 = S.indexOf('⟧');
    const plain = S.replace(/[⟦⟧]/g, '');
    let out = '';
    if (i0 >= 0 && i1 > i0) {
      const hx = x + i0 * s * MW, hw = (i1 - i0 - 1) * s * MW;
      out += R_(hx - 4, y - s * 0.95, hw + 8, s * 1.3, o.hc || 'a', 0.2, { rx: 5, sw: 1.5 });
    }
    out += (o.arrow !== false ? t(x - 14, y, '⇒', { a: 'end', s, c: 'd', w: 700 }) : '') + lc(x, y, plain, { s });
    return out;
  }
  // a whole ladder; o.steps[k]: step index for row k (null: opening state); o.gap row spacing
  function ladder(x, y, rows, o = {}) {
    const gap = o.gap || (o.s || 20) * 1.9;
    return rows.map((r, k) => {
      const row = rung(x, y + k * gap, r, { s: o.s, arrow: k > 0, hc: o.hc });
      const st = o.steps && o.steps[k];
      return st ? frag(st, row) : row;
    }).join('');
  }
  // a type tag: a small teal chip, ": Nat"
  function ttag(x, y, label, o = {}) {
    const s = o.s || 15, w = label.length * s * MW + 20, c = o.c || 'c';
    return R_(x, y - s, w, s * 1.6, c, 0.16, { rx: s * 0.8, sw: 1.6 }) + t(x + 10, y + s * 0.25, label, { s, m: 1, c, w: 600 });
  }
  ttag.w = (label, s = 15) => label.length * s * MW + 20;
  // a constructor box: a lilac tab with the constructor's name, a body of slots { n: field name, v: contents, c: colour, w: width }
  function cbox(x, y, ctor, fields = [], o = {}) {
    const c = o.c || 'v', h = o.h || 58, pad = 10, gap = 8, s = o.s || 18;
    const ws = fields.map(f => f.w || Math.max(54, String(f.v).length * s * MW + 22, String(f.n || '').length * 12 * 0.6 + 16));
    const W = o.w || Math.max(ctor.length * 15 * MW + 30, pad * 2 + ws.reduce((a, b) => a + b, 0) + gap * Math.max(0, fields.length - 1));
    const tw = ctor.length * 15 * MW + 22;
    let out = R_(x, y - 24, tw, 26, c, 0.3, { rx: 6, sw: 1.8 }) + t(x + 11, y - 6, ctor, { s: 15, m: 1, c: 'i', w: 600 }) +
      R_(x, y, W, h, c, o.fo != null ? o.fo : 0.1, { rx: 8, sw: 2.2, dash: o.dash });
    let cx = x + pad;
    fields.forEach((f, i) => {
      const fc = f.c || 'a';
      out += R_(cx, y + 10, ws[i], h - 20, fc, f.empty ? 0 : 0.14, { rx: 5, sw: 1.5, dash: f.empty });
      if (f.v !== '' && f.v != null) out += t(cx + ws[i] / 2, y + h / 2 + s * 0.36, String(f.v), { a: 'middle', s, m: 1, c: f.tc || 'i', w: 600 });
      if (f.n) out += t(cx + ws[i] / 2, y + h + 17, f.n, { a: 'middle', s: 12, c: 'd', m: 1 });
      cx += ws[i] + gap;
    });
    return out;
  }
  cbox.w = (ctor, fields = [], o = {}) => {
    const s = o.s || 18, ws = fields.map(f => f.w || Math.max(54, String(f.v).length * s * MW + 22, String(f.n || '').length * 12 * 0.6 + 16));
    return o.w || Math.max(ctor.length * 15 * MW + 30, 20 + ws.reduce((a, b) => a + b, 0) + 8 * Math.max(0, fields.length - 1));
  };
  // a pattern stencil: a dashed cut-out shape with the pattern in mono; o.fit glows green, o.miss dims
  function stencil(x, y, w, h, pat, o = {}) {
    const c = o.fit ? 'g' : o.c || 'v';
    return `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="10" fill="${col(c)}" fill-opacity="${o.fit ? 0.14 : 0.04}" stroke="${col(c)}" stroke-width="2.2" stroke-dasharray="7 5"${o.miss ? ' opacity=".4"' : ''}/>` +
      lc(x + w / 2 - pat.length * (o.s || 17) * MW / 2, y + h / 2 + (o.s || 17) * 0.36, pat, { s: o.s || 17, op: o.miss ? 0.4 : null });
  }
  // the Nat bead-string: n succ beads strung left to right, ending in a zero cap. o.peel: beads (from the left) shown as dashed ghosts;
  // o.r bead radius, o.d spacing, o.lab: 'succ' under each bead, o.zl label on the cap, o.c colour, o.cargo: values hanging under beads (a list)
  function beads(x, y, n, o = {}) {
    const r = o.r || 16, d = o.d || r * 2.6, c = o.c || 'v', peel = o.peel || 0;
    let out = line(x, y, x + n * d + r * 0.4, y, c, { sw: 2, op: 0.6 });
    for (let i = 0; i < n; i++) {
      const bx = x + r + i * d, gh = i < peel;
      out += `<circle cx="${n1(bx)}" cy="${n1(y)}" r="${r}" fill="${col(c)}" fill-opacity="${gh ? 0 : 0.35}" stroke="${col(c)}" stroke-width="2.2"${gh ? ' stroke-dasharray="4 4" opacity=".45"' : ''}/>`;
      if (o.lab) out += t(bx, y + r + 16, 'succ', { a: 'middle', s: 11, c: 'd', m: 1 });
      if (o.cargo && o.cargo[i] != null) out += line(bx, y + r, bx, y + r + 22, 'a', { sw: 1.5 }) + box(bx - 30, y + r + 22, 60, 30, 'a', { l: String(o.cargo[i]), ls: 14, lm: 1, fo: 0.12, rx: 6 });
    }
    const zx = x + n * d + r * 0.4;
    out += R_(zx, y - r, r * 1.2, r * 2, c, 0.6, { rx: 4 }) + (o.zl !== false ? t(zx + r * 0.6, y + r + 16, o.zl || 'zero', { a: 'middle', s: 11, c: 'd', m: 1 }) : '');
    return out;
  }
  beads.w = (n, o = {}) => { const r = o.r || 16, d = o.d || r * 2.6; return n * d + r * 1.6; };
  // a cons chain: one cell per value (value slot gold, next slot with an arrow), ending in a nil cap. o.w cell width, o.h, o.ghost: indexes drawn dashed
  function cons(x, y, vals, o = {}) {
    const w = o.w || 92, h = o.h || 44, gap = o.gap || 34, c = o.c || 'v', vw = w * 0.62, s = o.s || 17;
    let out = '';
    vals.forEach((v, i) => {
      const cx = x + i * (w + gap), gh = o.ghost && o.ghost.includes(i);
      out += `<g${gh ? ' opacity=".35"' : ''}>` + R_(cx, y, w, h, c, 0.1, { rx: 7, sw: 2, dash: gh }) + R_(cx + 5, y + 5, vw - 5, h - 10, 'a', 0.16, { rx: 5, sw: 1.4 }) +
        t(cx + vw / 2 + 2, y + h / 2 + s * 0.36, String(v), { a: 'middle', s, m: 1, w: 600 }) + C_(cx + vw + (w - vw) / 2, y + h / 2, 4, c, 1, { sw: 0 }) +
        arr(cx + vw + (w - vw) / 2, y + h / 2, cx + w + gap - 2, y + h / 2, c, { sw: 2, h: 9 }) + '</g>';
      if (o.lab) out += t(cx + w / 2, y - 8, 'cons', { a: 'middle', s: 11, c: 'd', m: 1 });
    });
    const nx = x + vals.length * (w + gap);
    out += box(nx, y + 4, 52, h - 8, c, { l: 'nil', ls: 14, lm: 1, fo: 0.3, rx: 6 });
    return out;
  }
  cons.w = (n, o = {}) => n * ((o.w || 92) + (o.gap || 34)) + 52;
  // character tiles: one tile per character; o.win [i0, i1) draws a slice window (green brackets) and dims the rest; o.w tile width
  function tiles(x, y, str, o = {}) {
    const w = o.w || 30, h = o.h || 40, chars = [...String(str)], wi = o.win;
    let out = '';
    chars.forEach((ch, i) => {
      const inside = !wi || (i >= wi[0] && i < wi[1]);
      out += R_(x + i * w, y, w - 3, h, o.c || 'a', inside ? 0.16 : 0.04, { rx: 5, sw: 1.4, op: inside ? null : 0.45 }) +
        t(x + i * w + (w - 3) / 2, y + h / 2 + 7, ch === ' ' ? '·' : ch, { a: 'middle', s: 19, m: 1, c: ch === ' ' ? 'd' : 'i', w: 600, op: inside ? null : 0.45 });
    });
    if (wi) {
      const L = x + wi[0] * w - 5, Rr = x + wi[1] * w + 2, gc = o.wc || 'g';
      out += PA(`M${L + 10} ${y - 9} H${L} V${y + h + 9} H${L + 10}`, gc, { sw: 3.5 }) + PA(`M${Rr - 10} ${y - 9} H${Rr} V${y + h + 9} H${Rr - 10}`, gc, { sw: 3.5 });
    }
    return out;
  }
  tiles.w = (str, o = {}) => [...String(str)].length * (o.w || 30);
  // a curried machine: a blue box with one input slot and an output spout; o.l label (mono), o.sub type under it
  function fmach(x, y, o = {}) {
    return machine(x, y, { c: o.c || 'b', w: o.w || 170, h: o.h || 90, l: o.l, ls: o.ls || 20, lm: 1, sub: o.sub });
  }
  // the editor frame: a dark window with a tab name, used behind code panels
  function editor(x, y, w, h, name = 'Main.lean', o = {}) {
    return R_(x, y, w, h, 's', 0.04, { rx: 12, sw: 1.6 }) + R_(x, y, w, 30, 's', 0.1, { rx: 12, sw: 0 }) +
      [0, 1, 2].map(i => C_(x + 18 + i * 16, y + 15, 5, 'd', 0.6, { sw: 0 })).join('') + t(x + 72, y + 20, name, { s: 13, c: 'd', m: 1 });
  }

  G.SB_DRAW = { P, col, e, n1, t, fm, box, pill, arr, line, g, frag, fragOut, stamp, card, result, check, cross, strike, ring,
    plane, grid, vec, dot, poly, seg, arc, rmark, skew, iso, axes3, vec3, poly3, seg3, cells, mat, machine, rules3, banner,
    pl, samp, curve, wire, ring3, sph, circ, hole, field, sector, ringSolid, machineN,
    rover, car, drone, auv, sat, arm, vacuum, walker, immobot, person, pswitch, doc, cloud, dots,
    R_, C_, PA, rad, chip, led, motor, swv, hbridge, loopD, arm2, frame2, servo, gear, stepper, piston, lamps, trace, code, hand, battery, sonar, tplot, tmap,
    lc, codeL, info, nope, rung, ladder, ttag, cbox, stencil, beads, cons, tiles, fmach, editor, MW };
})(typeof window !== 'undefined' ? window : globalThis);
