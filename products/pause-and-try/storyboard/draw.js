/* Drawing helpers for storyboard frame sketches.
   Every helper returns an SVG string in a 1000 x 562.5 viewBox.
   Pure functions: no DOM access, so they can be tested in Node. */
(function (G) {
  const P = {
    b: '#6aa9ff',  // abstraction: the λ binder, λ-nodes
    a: '#ffbf5e',  // application nodes, the redex glow
    g: '#5fd99a',  // normal forms, what we gained
    r: '#ff6b6b',  // capture, infinite loops, what went wrong
    p: '#c9ced6',  // ordinary maths (paper)
    i: '#ebe7e0',  // ink
    d: '#8b919c',  // dim ink, free variables
    k: '#343a46',  // hairline
    v: '#b39dff',  // violet (wire hue, renaming section)
    o: '#ff9f6b',  // orange (wire hue, β section)
    s: '#9aa3b5',  // slate: the question card and strip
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

  // in the storyboard, a reveal.js fragment; in the deck (G.SB_DECK), a plain group tagged with its step: <g class="sf" data-f="i">, fade-outs also .sf-out
  const frag = (i, inner, cls = '') => G.SB_DECK
    ? `<g class="sf${cls === 'fade-out' ? ' sf-out' : ''}" data-f="${i}">${inner}</g>`
    : `<g class="fragment${cls ? ' ' + cls : ''}" data-fragment-index="${i}">${inner}</g>`;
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

  function stamp(x, y, s, c = 'g', o = {}) {
    const size = o.s || 22, w = s.length * size * 0.66 + 34, h = size * 1.9;
    return `<g transform="rotate(${o.r != null ? o.r : -7} ${x} ${y})"><rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${n1(h)}" rx="6" fill="#111318" fill-opacity=".6" stroke="${col(c)}" stroke-width="3.5"/>` +
      t(x, n1(y + size * 0.36), s, { a: 'middle', c, s: size, w: 800 }) + '</g>';
  }

  // obligation / info card; body lines in mono unless o.sans
  function card(x, y, w, h, title, body = [], c = 'a', o = {}) {
    return box(x, y, w, h, c, { fo: o.fo != null ? o.fo : 0.11, fill: o.fill }) +
      t(x + 14, y + 26, title, { c: o.tc || c, s: o.ts || 15, w: 700 }) +
      body.map((b, i) => t(x + 14, y + 50 + i * (o.lh || 20), b, { s: o.bs || 13, m: !o.sans, c: o.bc || 'i' })).join('');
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

  function check(x, y, c = 'g', s = 22) { return t(x, y, '✓', { a: 'middle', s, c, w: 800 }); }
  function strike(x1, y, x2, c = 'r') { return line(x1, y, x2, y, c, { sw: 3 }); }

  /* ---------------- λ-terms ---------------- */
  // binding-wire hues: one per binder, in order of appearance
  const HUES = ['#5fd3e0', '#ee8fd8', '#b39dff', '#ff9f6b'];
  // runs of letters that are names, not variables
  const WORDS = /^(sin|cos|add|one|two|zero|mult|true|false|fac|if|then|else|iszero|pred|not|suc)$/;

  // role of every character in a term string.
  // Lowercase single letters are variables; λ binds the letters before its '.',
  // up to the end of its bracket group. Uppercase letters and Greek capitals are metavariables.
  function scan(src, o = {}) {
    const ch = [...src], info = ch.map(c => ({ c, role: 'p' }));
    const scopes = [];
    let depth = 0, hue = o.hue0 || 0;
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i];
      if (c === '(' || c === '[') { depth++; continue; }
      if (c === ')' || c === ']') { depth--; while (scopes.length && scopes[scopes.length - 1].d > depth) scopes.pop(); continue; }
      if (c === 'λ') {
        info[i].role = 'lam';
        let j = i + 1;
        while (j < ch.length && /[a-z]/.test(ch[j])) {
          const h = hue++ % HUES.length;
          info[j] = { c: ch[j], role: 'bind', h };
          scopes.push({ n: ch[j], i: j, d: depth, h });
          j++;
        }
        i = j - 1;
        continue;
      }
      if (/[a-z]/.test(c)) {
        let j = i;
        while (j < ch.length && /[a-z]/.test(ch[j])) j++;
        if (j - i > 1 && WORDS.test(ch.slice(i, j).join(''))) { i = j - 1; continue; }
        for (let k = i; k < j; k++) {
          const sc = [...scopes].reverse().find(s => s.n === ch[k]);
          info[k] = sc ? { c: ch[k], role: 'bound', h: sc.h, to: sc.i } : { c: ch[k], role: 'free' };
        }
        i = j - 1;
      }
    }
    return info;
  }

  // a term in mono, one glyph per cell, with binding wires above it.
  // o: s size, a anchor, wires (default true), free (dangling stubs, default true), hl [[from, to, colour, opacity]],
  //    mark {i: colour} glyph colour, wc {i: colour} wire colour, spark [i], plain [[from, to]], only: 'wires', ink, hue0
  function term(x, y, src, o = {}) {
    const s = o.s || 22, cw = s * 0.6, info = scan(src, o), n = info.length;
    (o.plain || []).forEach(([a, b]) => { for (let i = a; i < b; i++) info[i] = { c: info[i].c, role: 'p' }; });
    const x0 = o.a === 'middle' ? x - n * cw / 2 : o.a === 'end' ? x - n * cw : x;
    const cx = i => n1(x0 + (i + 0.5) * cw), top = n1(y - s * 0.8);
    let bg = '', wires = '', txt = '';
    (o.hl || []).forEach(([a, b, c, fo]) => {
      bg += `<rect class="hl" x="${n1(x0 + a * cw - 3)}" y="${n1(y - s * 0.92)}" width="${n1((b - a) * cw + 6)}" height="${n1(s * 1.25)}" rx="6" fill="${col(c || 'a')}" fill-opacity="${fo != null ? fo : 0.2}" stroke="${col(c || 'a')}" stroke-width="1.5"/>`;
    });
    const wiresOn = o.wires !== false;
    info.forEach((k, i) => {
      let c = o.ink || 'i';
      if (k.role === 'lam') c = 'b';
      else if (k.role === 'bind' || k.role === 'bound') c = wiresOn || o.hues ? HUES[k.h] : (o.ink || 'i');
      else if (k.role === 'free') c = wiresOn ? P.d : (o.ink || 'i');
      else if (/[0-9²√+−·×]/.test(k.c) && !o.ink) c = 'p';
      if (o.mark && o.mark[i]) c = o.mark[i];
      if (k.c !== ' ') txt += `<text x="${k.c === '²' ? n1(cx(i) - cw * 0.3) : cx(i)}" y="${y}" font-size="${s}" fill="${col(c)}" text-anchor="middle" font-weight="${o.w || 500}" class="mono gl" data-i="${i}">${e(k.c)}</text>`;
      if (!wiresOn) return;
      const wc = col((o.wc && o.wc[i]) || (k.role === 'bound' ? HUES[k.h] : P.d));
      if (k.role === 'bound') {
        const x1 = cx(i), x2 = cx(k.to), hh = n1(8 + Math.min(34, Math.abs(x1 - x2) * 0.22) + (o.lift || 0));
        wires += `<path class="wire" data-i="${i}" data-to="${k.to}" d="M${x1} ${top} C${x1} ${n1(top - hh)} ${x2} ${n1(top - hh)} ${x2} ${top}" fill="none" stroke="${wc}" stroke-width="${o.ws || 1.8}" stroke-linecap="round" opacity=".9"/>`;
      } else if (k.role === 'free' && o.free !== false) {
        wires += `<g class="stub" data-i="${i}"><line x1="${cx(i)}" y1="${top}" x2="${cx(i)}" y2="${n1(top - 13)}" stroke="${wc}" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="${cx(i)}" cy="${n1(top - 16)}" r="2.6" fill="none" stroke="${wc}" stroke-width="1.4"/></g>`;
      }
    });
    (o.spark || []).forEach(i => { wires += `<g class="spark">${spark(cx(i), n1(top - 18), 'r', 9)}</g>`; });
    wires = `<g class="wires">${wires}</g>`;
    return o.only === 'wires' ? wires : bg + wires + `<g class="glyphs">${txt}</g>`;
  }
  term.w = (src, s = 22) => [...src].length * s * 0.6;
  // x of the centre of glyph i, for a term drawn with term(x, y, src, {s, a})
  term.at = (x, src, i, s = 22, a) => {
    const n = [...src].length, cw = s * 0.6, x0 = a === 'middle' ? x - n * cw / 2 : a === 'end' ? x - n * cw : x;
    return n1(x0 + (i + 0.5) * cw);
  };

  // red capture spark
  function spark(x, y, c = 'r', r = 9) {
    const pts = [];
    for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? r * 0.42 : r; pts.push(`${n1(x + rr * Math.cos(a))},${n1(y + rr * Math.sin(a))}`); }
    return `<polygon points="${pts.join(' ')}" fill="${col(c)}"/>`;
  }

  /* ---------------- syntax trees ---------------- */
  // parse a λ-term (single-letter variables; uppercase or Greek capitals are whole subterms)
  function parse(src) {
    const ch = [...src.replace(/\s+/g, '')];
    let p = 0;
    const atom = () => {
      if (ch[p] === '(') { p++; const t = term_(); p++; return t; }
      return { k: 'var', v: ch[p++] };
    };
    const term_ = () => {
      if (ch[p] === 'λ') {
        p++;
        const vs = [];
        while (ch[p] !== '.') vs.push(ch[p++]);
        p++;
        let body = term_();
        for (let i = vs.length - 1; i >= 0; i--) body = { k: 'lam', v: vs[i], c: [body] };
        return body;
      }
      let left = atom();
      while (p < ch.length && ch[p] !== ')') {
        if (ch[p] === 'λ') { left = { k: 'app', c: [left, term_()] }; break; }
        left = { k: 'app', c: [left, atom()] };
      }
      return left;
    };
    return term_();
  }

  // lay out a tree; nodes get id (pre-order), x (leaf units), d (depth), h (binding hue or null)
  function layout(src, o = {}) {
    const root = parse(src);
    let leaf = 0, id = 0, hue = o.hue0 || 0, depth = 0;
    const nodes = [];
    (function lay(n, d, env, parent) {
      n.id = id++; n.d = d; n.parent = parent; depth = Math.max(depth, d);
      nodes.push(n);
      if (n.k === 'var') {
        n.x = leaf++;
        const b = /[a-z]/.test(n.v) ? [...env].reverse().find(q => q.v === n.v) : null;
        n.h = b ? b.h : null; n.binder = b ? b.node : null;
      } else if (n.k === 'lam') {
        n.h = hue++ % HUES.length;
        lay(n.c[0], d + 1, env.concat([{ v: n.v, h: n.h, node: n }]), n);
        n.x = n.c[0].x;
      } else {
        lay(n.c[0], d + 1, env, n); lay(n.c[1], d + 1, env, n);
        n.x = (n.c[0].x + n.c[1].x) / 2;
      }
    })(root, 0, [], null);
    return { root, nodes, leaves: leaf, depth };
  }

  // draw a syntax tree, root at (x, y).
  // o: a 'middle', dx, dy, r, hl {id: colour} (glow round a subtree), ring {id: colour}, dim [ids],
  //    paths [[leafIndex, colour, dashed]] (root path from a leaf), only: 'paths' | 'hl', labelA ('a')
  function tree(x, y, src, o = {}) {
    const L = layout(src, o), dx = o.dx || 56, dy = o.dy || 62, r = o.r || 17;
    const x0 = o.a === 'middle' ? x - (L.leaves - 1) * dx / 2 : x;
    const X = n => n1(x0 + n.x * dx), Y = n => n1(y + n.d * dy);
    const dim = new Set(o.dim || []);
    let edges = '', nodes = '', hl = '', paths = '';
    Object.entries(o.hl || {}).forEach(([id, c]) => {
      const sub = [], walk = n => { sub.push(n); (n.c || []).forEach(walk); };
      walk(L.nodes.find(n => n.id === +id));
      const xs = sub.map(X), ys = sub.map(Y), pad = r + 7;
      hl += `<rect class="sub" data-id="${id}" x="${n1(Math.min(...xs) - pad)}" y="${n1(Math.min(...ys) - pad)}" width="${n1(Math.max(...xs) - Math.min(...xs) + 2 * pad)}" height="${n1(Math.max(...ys) - Math.min(...ys) + 2 * pad)}" rx="${pad}" fill="${col(c)}" fill-opacity=".1" stroke="${col(c)}" stroke-width="2" stroke-dasharray="6 4"/>`;
    });
    const leaves = L.nodes.filter(n => n.k === 'var');
    (o.paths || []).forEach(([li, c, dash]) => {
      let n = leaves[li], pts = [];
      while (n) { pts.push(`${X(n)},${Y(n)}`); n = n.parent; }
      paths += `<polyline class="rpath" points="${pts.join(' ')}" fill="none" stroke="${col(c)}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" opacity=".45"${dash ? ' stroke-dasharray="2 10"' : ''}/>`;
    });
    if (o.only === 'paths') return paths;
    if (o.only === 'hl') return hl;
    L.nodes.forEach(n => (n.c || []).forEach(c => {
      edges += `<line class="edge" data-to="${c.id}" x1="${X(n)}" y1="${Y(n)}" x2="${X(c)}" y2="${Y(c)}" stroke="${P.d}" stroke-width="2" opacity="${dim.has(c.id) ? 0.3 : 0.8}"/>`;
    }));
    L.nodes.forEach(n => {
      const op = dim.has(n.id) ? ' opacity=".3"' : '';
      let s = '';
      if (n.k === 'var' && !/[a-z]/.test(n.v)) { // a whole subterm: triangle
        s = `<path d="M${X(n)} ${n1(Y(n) - r)} l${n1(r * 1.25)} ${n1(r * 2.1)} h${n1(-r * 2.5)} z" fill="${P.p}" fill-opacity=".14" stroke="${P.p}" stroke-width="2" stroke-linejoin="round"/>` +
          t(X(n), n1(Y(n) + r * 0.85), n.v, { a: 'middle', s: r * 0.95, c: 'p', w: 700, m: 1 });
      } else if (n.k === 'var') {
        const c = n.h != null ? HUES[n.h] : P.d;
        s = `<circle cx="${X(n)}" cy="${Y(n)}" r="${r}" fill="#111318" stroke="${c}" stroke-width="2.2"${n.h == null ? ' stroke-dasharray="4 3"' : ''}/>` +
          t(X(n), n1(Y(n) + r * 0.36), n.v, { a: 'middle', s: r, c, w: 700, m: 1 });
      } else if (n.k === 'lam') {
        s = `<rect x="${n1(X(n) - r * 1.45)}" y="${n1(Y(n) - r)}" width="${n1(r * 2.9)}" height="${2 * r}" rx="${r}" fill="${P.b}" fill-opacity=".18" stroke="${P.b}" stroke-width="2.2"/>` +
          `<text x="${n1(X(n) - r * 0.35)}" y="${n1(Y(n) + r * 0.36)}" font-size="${r}" text-anchor="middle" fill="${P.b}" font-weight="700" class="mono">λ</text>` +
          `<text x="${n1(X(n) + r * 0.45)}" y="${n1(Y(n) + r * 0.36)}" font-size="${r}" text-anchor="middle" fill="${HUES[n.h]}" font-weight="700" class="mono">${e(n.v)}</text>`;
      } else {
        s = `<circle cx="${X(n)}" cy="${Y(n)}" r="${r}" fill="${P.a}" fill-opacity=".16" stroke="${P.a}" stroke-width="2.2"/>` +
          t(X(n), n1(Y(n) + r * 0.32), o.labelA || 'a', { a: 'middle', s: r * 0.95, c: 'a', w: 700 });
      }
      if (o.ring && o.ring[n.id]) s += `<circle class="ring" cx="${X(n)}" cy="${Y(n)}" r="${n1(r * (n.k === 'lam' ? 1.75 : 1.4))}" fill="none" stroke="${col(o.ring[n.id])}" stroke-width="2.5"/>`;
      nodes += `<g class="nd" data-id="${n.id}" data-k="${n.k}"${op}>${s}</g>`;
    });
    return hl + paths + edges + nodes;
  }
  tree.size = (src, o = {}) => { const L = layout(src, o); return { w: (L.leaves - 1) * (o.dx || 56), h: L.depth * (o.dy || 62), leaves: L.leaves }; };
  // position of a node by pre-order id
  tree.pos = (x, y, src, id, o = {}) => {
    const L = layout(src, o), dx = o.dx || 56, dy = o.dy || 62, x0 = o.a === 'middle' ? x - (L.leaves - 1) * dx / 2 : x;
    const n = L.nodes.find(q => q.id === id);
    return [n1(x0 + n.x * dx), n1(y + n.d * dy)];
  };

  // a whole subterm as a triangle (M, N, P, …)
  function sub(x, y, label, c = 'p', o = {}) {
    const r = o.r || 22, C = col(c);
    return `<path d="M${x} ${n1(y - r)} l${n1(r * 1.25)} ${n1(r * 2.1)} h${n1(-r * 2.5)} z" fill="${C}" fill-opacity=".14" stroke="${C}" stroke-width="2" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="5 4"' : ''}/>` +
      t(x, n1(y + r * 0.8), label, { a: 'middle', s: o.s || r * 0.85, c, w: 700, m: 1 });
  }

  /* ---------------- motifs ---------------- */
  // the three pieces and the β gear; f: fragment index for each of the four (null = static)
  function pieces(x, y, o = {}) {
    const k = o.k || 1, f = o.f || [null, null, null, null];
    const cards = [
      ['abstraction', 'λx. M', 'b'],
      ['application', 'M N', 'a'],
      ['variable', 'x', 'd'],
    ].map(([name, ex, c], i) => {
      const s = box(i * 180, 0, 160, 110, c, { fo: 0.12 }) + t(80 + i * 180, 30, name, { a: 'middle', s: 15, c, w: 700 }) +
        t(80 + i * 180, 78, ex, { a: 'middle', s: 30, c: c === 'd' ? 'i' : c, w: 700, m: 1 });
      return f[i] != null ? frag(f[i], s) : s;
    }).join('');
    const gr = gear(610, 55, 48, 'g', 'β') + t(610, 136, 'computing', { a: 'middle', s: 14, c: 'g', w: 700 });
    return g(cards + (f[3] != null ? frag(f[3], gr) : gr), { x, y, k });
  }

  function gear(x, y, r = 40, c = 'g', label = '') {
    const C = col(c), n = 10, pts = [];
    for (let i = 0; i < n * 4; i++) {
      const a = (i / (n * 4)) * Math.PI * 2, rr = (i % 4 === 0 || i % 4 === 1) ? r : r * 0.8;
      pts.push(`${n1(x + rr * Math.cos(a))},${n1(y + rr * Math.sin(a))}`);
    }
    return `<polygon points="${pts.join(' ')}" fill="${C}" fill-opacity=".16" stroke="${C}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<circle cx="${x}" cy="${y}" r="${n1(r * 0.42)}" fill="#111318" stroke="${C}" stroke-width="2"/>` +
      (label ? t(x, n1(y + r * 0.2), label, { a: 'middle', s: n1(r * 0.55), c, w: 800 }) : '');
  }

  // the Ledger: what we gained / what went wrong. Items: 'text' or ['text', fragIndex]
  function ledger(x, y, w, h, good = [], bad = [], o = {}) {
    const s = o.s || 14, lh = o.lh || s * 1.75, half = w / 2;
    let out = box(x, y, w, h, 'k', { fo: 0.05, fill: '#1b1f27' }) + line(x + half, y + 14, x + half, y + h - 14, 'k') +
      t(x + 18, y + 30, o.gt || 'what we gained', { s: 15, c: 'g', w: 800 }) + t(x + half + 18, y + 30, o.bt || 'what went wrong', { s: 15, c: 'r', w: 800 });
    const item = (it, i, xx, c, mk) => {
      const [txt, f] = Array.isArray(it) ? it : [it, null];
      const lines = String(txt).split('\n');
      const yy = y + 60 + i * lh;
      const el = t(xx, yy, mk, { s, c, w: 800 }) + t(xx + s * 1.2, yy, lines.join('\n'), { s, c: 'i' });
      return f != null ? frag(f, el) : el;
    };
    let gi = 0, bi = 0;
    good.forEach(it => { out += item(it, gi, x + 18, 'g', '+'); gi += String(Array.isArray(it) ? it[0] : it).split('\n').length; });
    bad.forEach(it => { out += item(it, bi, x + half + 18, 'r', '−'); bi += String(Array.isArray(it) ? it[0] : it).split('\n').length; });
    return out;
  }

  // a diamond of reductions: L = [top, left, right, bottom] (terms), f = fragment index for the bottom half
  function diamond(cx, y, w, h, L, o = {}) {
    const s = o.s || 18, mono = v => o.terms ? term(0, 0, v, {}) : v;
    const lab = (x, yy, v, c) => o.terms ? term(x, yy, v, { s, a: 'middle', wires: false, ink: c }) : t(x, yy, v, { a: 'middle', s, m: 1, c: c || 'i', w: 600 });
    const top = lab(cx, y, L[0]) +
      arr(cx - 30, y + 12, cx - w / 2 + 30, y + h / 2 - s, 'i') + arr(cx + 30, y + 12, cx + w / 2 - 30, y + h / 2 - s, 'i') +
      lab(cx - w / 2, y + h / 2 + s * 0.35, L[1]) + lab(cx + w / 2, y + h / 2 + s * 0.35, L[2]) +
      (o.al ? t(cx - w / 4 - 22, y + h / 4 + 2, o.al, { a: 'end', s: 13, c: 'd', m: 1 }) + t(cx + w / 4 + 22, y + h / 4 + 2, o.al, { s: 13, c: 'd', m: 1 }) : '');
    const bot = arr(cx - w / 2 + 30, y + h / 2 + s, cx - 30, y + h - s - 2, 'g', { dash: 1 }) + arr(cx + w / 2 - 30, y + h / 2 + s, cx + 30, y + h - s - 2, 'g', { dash: 1 }) +
      lab(cx, y + h + s * 0.35, L[3], 'g') +
      (o.al ? t(cx - w / 4 - 22, y + 3 * h / 4 + 6, o.al, { a: 'end', s: 13, c: 'g', m: 1 }) + t(cx + w / 4 + 22, y + 3 * h / 4 + 6, o.al, { s: 13, c: 'g', m: 1 }) : '');
    return top + (o.f != null ? frag(o.f, bot) : bot);
  }

  // Ω: a snake eating its tail
  function snake(x, y, o = {}) {
    const r = o.r || 36, C = col(o.c || 'r');
    const a0 = -Math.PI * 0.35, a1 = Math.PI * 1.45;
    const p = a => [n1(x + r * Math.cos(a)), n1(y + r * Math.sin(a))];
    const [sx, sy] = p(a0), [ex, ey] = p(a1);
    return `<path d="M${sx} ${sy} A${r} ${r} 0 1 1 ${ex} ${ey}" fill="none" stroke="${C}" stroke-width="${n1(r * 0.28)}" stroke-linecap="round"/>` +
      `<ellipse cx="${sx}" cy="${sy}" rx="${n1(r * 0.3)}" ry="${n1(r * 0.22)}" fill="${C}" transform="rotate(${n1(a0 * 180 / Math.PI + 90)} ${sx} ${sy})"/>` +
      `<circle cx="${n1(sx + r * 0.08)}" cy="${n1(sy - r * 0.04)}" r="${n1(r * 0.06)}" fill="#111318"/>` +
      (o.l ? t(x, y + r + 26, o.l, { a: 'middle', s: 14, c: o.c || 'r', w: 700 }) : '');
  }

  // ΔΔ: a balloon of size k
  function balloon(x, y, k = 1, o = {}) {
    const C = col(o.c || 'r'), rx = 18 * k, ry = 22 * k;
    return `<ellipse cx="${x}" cy="${n1(y - ry)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${C}" fill-opacity=".22" stroke="${C}" stroke-width="2.2"/>` +
      `<path d="M${x} ${y} l-4 7 h8 z" fill="${C}"/><path d="M${x} ${y + 7} q-8 14 0 26 q8 12 0 22" fill="none" stroke="${P.d}" stroke-width="1.5"/>`;
  }

  // a plot of a function on 0..max, with the diagonal y = x; pts [[n, f(n)]], fixed: ns to circle
  function plot(x, y, w, h, pts, o = {}) {
    const max = o.max || 5, X = v => n1(x + w * v / max), Y = v => n1(y + h - h * v / max);
    let s = line(x, y + h, x + w, y + h, 'd') + line(x, y, x, y + h, 'd') +
      `<line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y}" stroke="${P.d}" stroke-width="1.5" stroke-dasharray="5 6"/>` +
      t(n1(x + w * 0.8), n1(y + h * 0.33), 'diagonal: n ↦ n', { s: 12, c: 'd' });
    for (let i = 0; i <= max; i++) s += t(X(i), y + h + 20, String(i), { a: 'middle', s: 12, c: 'd', m: 1 });
    pts.forEach(([a, b]) => { if (b <= max) s += `<circle cx="${X(a)}" cy="${Y(b)}" r="6" fill="${col(o.c || 'b')}"/>`; else s += t(X(a), y - 6, `${b} ↑`, { a: 'middle', s: 12, c: o.c || 'b', m: 1 }); });
    (o.fixed || []).forEach(v => { s += `<circle cx="${X(v)}" cy="${Y(v)}" r="13" fill="none" stroke="${P.g}" stroke-width="2.5"/>`; });
    if (o.title) s += t(x + w / 2, y - 26, o.title, { a: 'middle', s: 18, c: o.c || 'b', w: 700, m: 1 });
    return s;
  }

  // a sticky note
  function note(x, y, w, text, o = {}) {
    const lines = String(text).split('\n'), s = o.s || 14, h = lines.length * s * 1.35 + 24, C = col(o.c || 'a');
    return `<g transform="rotate(${o.r != null ? o.r : -2} ${x + w / 2} ${y + h / 2})"><rect x="${x}" y="${y}" width="${w}" height="${n1(h)}" rx="4" fill="${C}" fill-opacity=".16" stroke="${C}" stroke-width="1.5"/>` +
      t(x + 14, y + 12 + s, text, { s, c: o.tc || 'i' }) + '</g>';
  }

  // magnifying glass
  function lens(x, y, r = 30, c = 'a') {
    const C = col(c);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${C}" fill-opacity=".06" stroke="${C}" stroke-width="3"/>` +
      `<line x1="${n1(x + r * 0.72)}" y1="${n1(y + r * 0.72)}" x2="${n1(x + r * 1.45)}" y2="${n1(y + r * 1.45)}" stroke="${C}" stroke-width="6" stroke-linecap="round"/>`;
  }

  // underbrace from x1 to x2 at y, with a label below
  function brace(x1, x2, y, label, c = 'd', o = {}) {
    const m = (x1 + x2) / 2, d = o.d || 8;
    return `<path d="M${x1} ${y} q0 ${d} ${d} ${d} H${n1(m - d)} q${d} 0 ${d} ${d} q0 ${-d} ${d} ${-d} H${n1(x2 - d)} q${d} 0 ${d} ${-d}" fill="none" stroke="${col(c)}" stroke-width="1.8"/>` +
      (label ? t(m, y + 2 * d + (o.s || 14) + 2, label, { a: 'middle', s: o.s || 14, c, w: 700, m: o.m }) : '');
  }

  // the countdown ring for a pause-and-try beat (amber), showing a number
  function ring(x, y, n = 3, o = {}) {
    const r = o.r || 28;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3a3f4a" stroke-width="5"/>` +
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.a}" stroke-width="5" stroke-dasharray="${n1(2 * Math.PI * r * 0.66)} 999" transform="rotate(-90 ${x} ${y})" stroke-linecap="round"/>` +
      t(x, n1(y + 9), String(n), { a: 'middle', s: 26, c: 'a', w: 800 }) + (o.l ? t(x, n1(y + r + 20), o.l, { a: 'middle', s: 13, c: 'a' }) : '');
  }

  G.SB_DRAW = { P, HUES, col, e, t, box, pill, code, arr, line, g, frag, fragOut, mach, you, stamp, card, idcard, check, strike,
    scan, term, spark, parse, layout, tree, sub, pieces, gear, ledger, diamond, snake, balloon, plot, note, lens, brace, ring };
})(typeof window !== 'undefined' ? window : globalThis);
