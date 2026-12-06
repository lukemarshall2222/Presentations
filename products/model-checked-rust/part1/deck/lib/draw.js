/* Drawing helpers for the Model-Checked Rust storyboards (shared by all five videos: change it in kit/ and copy it
   to every part). The Never Late / Checked Twice kit (text, boxes, Rust code cards, terminals, panels, the
   padlock) with the What the Proof Used additions (switches, status chips, the solver box, verdicts, goals)
   and the series' roles: code under test blue, nondeterministic values and contracts lilac, proof harnesses teal.
   Every helper returns an SVG string in a 1000 x 562.5 viewBox.
   Pure functions: no DOM access, so they can be tested in Node. */
(function (G) {
  const P = {
    ex: '#6aa9ff', // the code under test: ordinary Rust that is compiled and run
    sp: '#b39dff', // nondeterministic values (kani::any) and contracts: what could be, what must be
    pf: '#5ec4b6', // proof harnesses and Kani's own attributes and calls
    ve: '#5ec4b6', // (alias of pf) Kani keywords
    s: '#9aa3b5',  // CBMC, the SAT solver, and the machinery around them; terminals
    a: '#ffbf5e',  // assumptions, unwind bounds, "what the solver sees", highlights; timeouts (?); the countdown ring
    g: '#5fd99a',  // verified ✓
    r: '#ff6b6b',  // error, failed check ✗
    tr: '#e08a5b', // stubs, experimental (-Z) features, unchecked or unsound ground (the padlock)
    rd: '#ee8fd8', // cover properties (rose)
    sw: '#e8c35a', // switches, lit when on
    l: '#b39dff',  // (alias of sp)
    pa: '#6aa9ff', // (alias of ex)
    b: '#6aa9ff',  // (alias of ex)
    i: '#ebe7e0',  // ink
    d: '#8b919c',  // dim ink
    p: '#c9ced6',  // paper
    k: '#343a46',  // hairline
    kw: '#8fb4d9', // Rust keywords and primitive types
    st: '#e3c4a8', // Rust strings and chars
  };
  const col = c => P[c] || c || P.i;
  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const n1 = v => Math.round(v * 10) / 10;

  // text; '\n' makes extra lines
  function t(x, y, s, o = {}) {
    const size = o.s || 18;
    const lines = String(s).split('\n');
    // inline colour markup: '{g|necessary}' tints one word
    const mk = str => str.split(/(\{[a-z]{1,2}\|[^}]*\})/).map(q => { const m = /^\{([a-z]{1,2})\|([^}]*)\}$/.exec(q); return m && P[m[1]] ? `<tspan fill="${col(m[1])}">${e(m[2])}</tspan>` : e(q); }).join('');
    const body = lines.length === 1 ? mk(String(s)) : lines.map((l, i) => `<tspan x="${x}" dy="${i ? n1(size * (o.lh || 1.25)) : 0}">${mk(l)}</tspan>`).join('');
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
  const KW = /^(fn|pub|let|mut|match|if|else|while|use|mod|const|return|loop|as|for|in|impl|struct|enum|trait|type|where|static|async|break|continue|crate|self|Self|super|unsafe|ref|move|dyn|true|false|u8|u16|u32|u64|u128|usize|i8|i16|i32|i64|i128|isize|bool|char|str)$/;
  const VK = /^(kani|any|any_where|assume|cover|unwind|should_panic|solver|stub|stub_verified|proof_for_contract|modifies|loop_invariant|loop_modifies|loop_decreases|Arbitrary|BoundedArbitrary|bounded_any|old|requires|ensures|recommends|invariant|invariant_except_break|decreases|when|via|proof|assert|assume|by|spec|exec|ghost|tracked|open|closed|broadcast|forall|exists|choose|reveal|reveal_with_fuel|hide|opaque|uninterp|calc|returns|opens_invariants|no_unwind|implies|nonlinear_arith|bit_vector|integer_ring|compute|compute_only|trigger)$/;
  const ST_T = /^(int|nat|Seq|Set|Map|ISet|IMap|Multiset|Ghost|Tracked|FnSpec|spec_fn)$/;
  const UNIT = /^\.(cycles|ticks|ns|us|ms|s|min|h|B|KiB|MiB)\(\)$/;
  function hl(src) {
    const re = /(\/\/.*$)|("(?:[^"\\]|\\.)*"|b'.'|'.')|('[a-z_]+)|(\.[A-Za-z]+\(\))|([A-Za-z_][A-Za-z0-9_]*!)|([A-Za-z_][A-Za-z0-9_]*)|([0-9][0-9_xa-fA-F]*)|(#!?\[[^\]]*\])|(\s+|.)/g;
    let out = '', m;
    const span = (s, c, x = '') => `<tspan fill="${col(c)}"${x}>${e(s)}</tspan>`;
    while ((m = re.exec(src))) {
      if (m[1]) out += span(m[1], 'd', ' font-style="italic"');
      else if (m[2]) out += span(m[2], 'st');
      else if (m[3]) out += span(m[3], 'd');
      else if (m[4]) out += UNIT.test(m[4]) ? span(m[4], 'a') : e(m[4]);
      else if (m[5]) out += span(m[5], 've');
      else if (m[6]) out += VK.test(m[6]) ? span(m[6], 've') : ST_T.test(m[6]) ? span(m[6], 'sp') : KW.test(m[6]) ? span(m[6], 'kw') : e(m[6]);
      else if (m[7]) out += span(m[7], 'p');
      else if (m[8]) out += span(m[8], 've');
      else out += e(m[9]);
    }
    return out;
  }
  // o.gut: one character per line marking its mode with a bar in the gutter: e exec (blue), s spec (lilac), p proof (teal), anything else none
  const GUT = { e: 'ex', s: 'sp', p: 'pf', h: 'pf', c: 'sp' };  // e code under test, h/p harness, s/c contract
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
      const gm = o.gut && GUT[o.gut[i]];
      if (gm) row += `<rect class="gut" x="${n1(x + 5)}" y="${n1(ly - fs - 1)}" width="4" height="${n1(lh)}" rx="2" fill="${col(gm)}"/>`;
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

  // the padlock tag of anything trusted
  function trust(x, y, o = {}) {
    const s = o.s || 1, c = col(o.c || 'tr');
    return `<g class="trust" transform="translate(${x} ${y}) scale(${s})"><path d="M-5 -2 V-6 a5 5 0 0 1 10 0 V-2" fill="none" stroke="${c}" stroke-width="2"/>` +
      `<rect x="-7.5" y="-2" width="15" height="11" rx="2" fill="${c}"/><circle cx="0" cy="3" r="1.6" fill="#111318"/></g>` +
      (o.l ? t(x + 12 * s, y + 6 * s, o.l, { s: o.ls || 12, c: o.c || 'tr', w: 600 }) : '');
  }

  // a code card for a non-Rust language: every line in one colour (Lean)
  function code(x, y, lines, c = 's', o = {}) {
    return rs(x, y, lines.map(l => { const m = /^(\+\d+)?(.*)$/.exec(l); return (m[1] || '') + (/^[a-z]{1,2}\|/.test(m[2]) ? m[2] : c + '|' + m[2]); }), o);
  }

  /* ================= What the Proof Used additions ================= */

  // a switch (a label): a pill-shaped toggle, gold with the knob right when on, grey with it left when off; o.l a mono name under it
  function sw(x, y, on, o = {}) {
    const k = o.k || 1, w = 34 * k, h = 18 * k, C = col(on ? (o.c || 'sw') : 'd');
    return `<g class="sw" data-on="${on ? 1 : 0}"><rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${n1(h)}" rx="${n1(h / 2)}" fill="${C}" fill-opacity="${on ? 0.3 : 0.12}" stroke="${C}" stroke-width="2"/>` +
      `<circle cx="${n1(on ? x + w / 2 - h / 2 : x - w / 2 + h / 2)}" cy="${y}" r="${n1(h / 2 - 3)}" fill="${C}"/></g>` +
      (o.l ? t(x, n1(y + h / 2 + 16), o.l, { a: 'middle', s: o.ls || 12, c: o.lc || (on ? 'i' : 'd'), m: o.lm !== false, w: 600 }) : '');
  }

  // status chips, in the video's colours
  const ST = {
    necessary: ['necessary', 'g'], redundant: ['redundant', 'rd'], unused: ['unused', 'r'],
    assumed: ['assumed necessary', 'pa'], trusted: ['trusted', 'tr'], notver: ['not verified', 'd'],
  };
  function chip(x, y, k, o = {}) {
    const [name, c] = ST[k] || [k, 'd'];
    const label = o.l || name;
    return `<g class="chip" data-k="${k}">` + pill(x, y, label, c, { s: o.s || 13, h: o.h || 26, fo: 0.2, w: o.w }) +
      (k === 'trusted' && !o.nolock ? trust(x + (o.w || pill.width(label, o.s || 13)) + 12, y + (o.h || 26) / 2 - 2) : '') + '</g>';
  }
  chip.w = (k, s = 13, l) => pill.width(l || (ST[k] || [k])[0], s);

  // the checker: a slate box labelled "CBMC" (o.l to relabel, e.g. 'SAT') and two vents
  function z3(x, y, o = {}) {
    o = Object.assign({ l: 'CBMC', ls: 24 }, o);
    const w = o.w || 120, h = o.h || 80;
    return `<g class="z3">` + box(x, y, w, h, 's', { fo: 0.16, rx: 12, sw: 2.5 }) + t(x + w / 2, n1(y + h / 2 + (o.ls || 28) * 0.36), o.l || 'Z3', { a: 'middle', s: o.ls || 28, c: 's', w: 800 }) +
      (h >= 70 ? line(x + 14, y + 14, x + 34, y + 14, 's', { sw: 2.5, op: 0.6 }) + line(x + 14, y + 22, x + 28, y + 22, 's', { sw: 2.5, op: 0.6 }) : '') + '</g>';
  }

  // a check's status as Kani prints it: SUCCESS / SATISFIED (green ✓), FAILURE / UNSATISFIABLE (red ✗),
  // UNREACHABLE / UNDETERMINED (amber ?). Also the old unsat / sat / unknown.
  function verdict(x, y, res, o = {}) {
    const R = String(res).toUpperCase();
    const ok = ['UNSAT', 'SUCCESS', 'SUCCESSFUL', 'SATISFIED', 'OK', 'PASS'].includes(R),
          unk = ['UNKNOWN', 'LIMIT', 'STOPPED', 'UNREACHABLE', 'UNDETERMINED'].includes(R);
    const c = ok ? 'g' : unk ? 'a' : 'r', mark = ok ? '✓' : unk ? '?' : '✗';
    return `<g class="vd">` + t(x, y, mark, { a: 'middle', s: o.s || 22, c, w: 800 }) + (o.l !== false ? t(x + (o.dx || 16), y - 1, o.l || res, { s: o.ls || 14, c, w: 700, m: 1 }) : '') + '</g>';
  }

  // a goal: a target marker in its category colour (l spec, a safety, d unclassified), with a label
  function goal(x, y, c = 'l', o = {}) {
    const r = o.r || 11, C = col(c);
    return `<g class="goal"><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C}" stroke-width="2.2"/><circle cx="${x}" cy="${y}" r="${n1(r * 0.45)}" fill="${C}"/></g>` +
      (o.l ? t(x + r + 8, y + 5, o.l, { s: o.ls || 14, c: o.lc || c, w: 600, m: o.m }) : '');
  }

  /* ================= Verified Rust additions (mode tags, contracts), still useful for Kani contracts ================= */

  // a mode tag: exec / spec / proof, in its colour
  const MODE = { exec: 'ex', spec: 'sp', proof: 'pf', ghost: 'pf', tracked: 'pf', code: 'ex', harness: 'pf', contract: 'sp', any: 'sp', stub: 'tr' };
  const mode = (x, y, k, o = {}) => pill(x, y, o.l || k, MODE[k] || k, { s: o.s || 13, h: o.h || 24, fo: 0.18, m: true, w: o.w });

  // a contract card: the function's signature in a header strip, requires lines (lilac) above, ensures lines below
  // o: { s: font size, w: width }; returns the card; contract.h(nReq, nEns, s) gives its height
  function contract(x, y, sig, req = [], ens = [], o = {}) {
    const fs = o.s || 15, lh = fs * 1.5, w = o.w || 420;
    const h = contract.h(req.length, ens.length, fs);
    let out = box(x, y, w, h, 'sp', { fo: 0.06, rx: 10 }) +
      `<rect x="${x}" y="${y}" width="${w}" height="${n1(lh + 12)}" rx="10" fill="${P.ex}" fill-opacity=".14"/>` +
      `<text x="${x + 14}" y="${n1(y + 6 + fs)}" font-size="${fs}" class="mono" xml:space="preserve" fill="${P.i}">${hl(sig)}</text>`;
    let yy = y + lh + 12;
    const block = (kw, rows) => {
      if (!rows.length) return;
      out += t(x + 14, n1(yy + fs + 4), kw, { s: fs - 2, c: 'pf', w: 700, m: 1 });
      rows.forEach((r, i) => { out += `<text x="${x + 30}" y="${n1(yy + 4 + fs + (i + 1) * lh)}" font-size="${fs}" class="mono" xml:space="preserve" fill="${P.sp}">${e(r)}</text>`; });
      yy += (rows.length + 1) * lh + 4;
    };
    block('requires', req); block('ensures', ens);
    return out;
  }
  contract.h = (nr, ne, s = 15) => { const lh = s * 1.5; return n1(lh + 12 + (nr ? (nr + 1) * lh + 4 : 0) + (ne ? (ne + 1) * lh + 4 : 0) + 10); };

  G.SB_DRAW = { P, col, e, n1, t, box, pill, arr, line, g, frag, fragOut, stamp, ring, check, cross, spark, hl, rs, tty, panel, note, trust, code,
    sw, ST, chip, z3, cbmc: z3, verdict, goal, GUT, mode, contract };
})(typeof window !== 'undefined' ? window : globalThis);
