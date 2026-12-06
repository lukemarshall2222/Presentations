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
    v: '#b39dff',  // violet
    o: '#ff9f6b',  // orange (wire hue, β section)
    t: '#b39dff',  // types: badges, annotations, arrow types
    l: '#e8c35a',  // logic: propositions and proofs
    s: '#9aa3b5',  // slate: the context shelf
    f: '#3fd1c0',  // types depending on types: the type-level λα : ∗. binder, type-level β
    q: '#ff86b4',  // rose: kinds (∗, ∗ → ∗, …), □, the sort s, the sort dial
    c: '#ff8f70',  // coral: types depending on terms (Π over a value, a term variable inside a type, term-to-type β)
    m: '#e6d3a3',  // parchment: traditional logic (∀x∈S, ⇒, natural-deduction rules)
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
  // binding-wire hues for term binders, one per binder in order of appearance
  // (lilac is reserved for types and teal for second order, so neither is a wire hue)
  // (rose is reserved for kinds in this deck, so pink is not a wire hue)
  // (coral is reserved for types depending on terms in this deck, so orange is not a wire hue either)
  const HUES = ['#c7e36a', '#8fd0ff', '#f4e19c', '#9fe6c9'];
  // type-binder wires (λα : ∗., Πα : ∗., α : ∗ in a context): shades of teal, drawn BELOW the text
  const TYH = ['#3fd1c0', '#8be6d8', '#1fa898', '#b7f0e6'];
  // runs of letters that are names, not variables
  const WORDS = /^(sin|cos|add|one|two|zero|mult|true|false|fac|if|then|else|iszero|pred|not|suc|even|id|zeros|succ|head)$/;
  // runs of letters that are type constants
  const TYWORDS = /^(nat|bool|real|int|list|Nat|Bool|Tree|List)$/;
  const isGreek = c => /[α-κμ-ω]/.test(c || ''); // lowercase Greek except λ
  // single capitals that name types, families and propositions in this deck (M and N stay term metavariables)
  const TYLET = /^[ABCDKPQRSTV]$/;

  // role of every character in a term string.
  // Term level: lowercase letters are variables; λ binds the letters (and comma lists, λx, y) before its ':' or '.',
  //   up to the end of its bracket group. Uppercase letters and capitalised words are metavariables or names.
  // Second order: λ whose binders are Greek (λα : ∗.) is a type abstraction ('tlam'); its Greek binders are 'tbind'.
  //   Π binds Greek letters inside a type ('pi', 'tbind'). '∗' is 'star'. Greek letters, type words (nat, Bool)
  //   and bracket groups starting with one, in term position, are type arguments.
  // Types: after a ':' (not ':='), everything up to the next ',', '⊢', '.', ']' or unmatched ')' is a type
  //   (role 'ty'; a Greek letter bound by a type binder is 'tbound'); a Π inside carries the type on past its own '.'.
  // In a judgement, a variable declared left of '⊢' (x : σ, α : ∗) acts as a binder for later occurrences.
  // o.type: the whole string is a type. Reduction arrows written without a space (→β ↠β =β ≡α) stay plain.
  function scan(src, o = {}) {
    const ch = [...src], N = ch.length, info = ch.map(c => ({ c, role: 'p' }));
    const scopes = [], tscopes = [], dscopes = [], turn = ch.indexOf('⊢');
    let depth = 0, hue = o.hue0 || 0, thue = o.thue0 || 0;
    const wordAt = i => { let j = i; while (j < N && /[A-Za-z]/.test(ch[j])) j++; return ch.slice(i, j).join(''); };
    const tyVar = j => {
      const sc = [...tscopes].reverse().find(s => s.n === ch[j]);
      info[j] = sc ? { c: ch[j], role: 'tbound', h: sc.h, to: sc.i } : { c: ch[j], role: 'ty' };
    };
    const tbind = (j, d) => { const h = thue++ % TYH.length; info[j] = { c: ch[j], role: 'tbind', h }; tscopes.push({ n: ch[j], i: j, d, h, ld: d }); };
    // a term variable used inside a type (λP): bound by a Π over a value, a λ, or a declaration left of ⊢
    const dvar = j => {
      const sc = [...dscopes].reverse().find(s => s.n === ch[j]) || [...scopes].reverse().find(s => s.n === ch[j]);
      info[j] = sc ? { c: ch[j], role: 'dbound', to: sc.i } : { c: ch[j], role: 'dfree' };
    };
    // a type, from i. mode: 'stop' (a ': type' region), 'group' (i is a '(' in term position), 'all' (whole string),
    // 'subj' (a Π-type as the subject of a judgement: runs to the judgement's own ':')
    function typeRegion(i, mode) {
      let d = 0, j = i;
      const mark = tscopes.length, dmark = dscopes.length;
      while (j < N) {
        const q = ch[j];
        if ((mode === 'stop' || mode === 'subj') && d === 0 && /[,⊢]/.test(q)) break;
        if (mode === 'stop' && d === 0 && /[.\]]/.test(q)) break;
        if (mode === 'subj' && d === 0 && q === ':' && ch[j + 1] !== '=') break;
        if (q === '(' || q === '[') { d++; info[j] = { c: q, role: 'ty' }; j++; continue; }
        if (q === ')' || q === ']') {
          if (d === 0) break;
          d--; info[j] = { c: q, role: 'ty' }; j++;
          while (tscopes.length > mark && tscopes[tscopes.length - 1].ld > d) tscopes.pop();
          while (dscopes.length > dmark && dscopes[dscopes.length - 1].ld > d) dscopes.pop();
          if (mode === 'group' && d === 0) break;
          continue;
        }
        if (q === 'Π' || q === 'λ') {
          const at0 = j; j++;
          const bs = [], ds = [];
          while (j < N && ch[j] !== ':' && ch[j] !== '.') { if (isGreek(ch[j])) bs.push(j); else if (/[a-z]/.test(ch[j])) ds.push(j); j++; }
          info[at0] = { c: q, role: q === 'λ' ? (ds.length ? 'lam' : 'tlam') : ds.length ? 'dpi' : 'pi' };
          if (ch[j] === ':') {
            info[j] = { c: ':', role: 'colon' }; j++;
            while (j < N && ch[j] !== '.') {
              if (ch[j] === '∗' || ch[j] === '□') info[j] = { c: ch[j], role: 'star' };
              else if (/[a-z]/.test(ch[j]) && !/[a-z]/.test(ch[j - 1] || '') && !/[a-z]/.test(ch[j + 1] || '')) dvar(j);
              else if (ch[j] !== ' ') info[j] = { c: ch[j], role: 'ty' };
              j++;
            }
          }
          if (ch[j] === '.') { info[j] = { c: '.', role: 'ty' }; j++; }
          bs.forEach(k => tbind(k, d));
          ds.forEach(k => { info[k] = { c: ch[k], role: 'dbind' }; dscopes.push({ n: ch[k], i: k, ld: d }); });
          continue;
        }
        if (/[a-z]/.test(q) && !(q === 's' && !/[A-Za-z]/.test(ch[j - 1] || '') && !/[A-Za-z′]/.test(ch[j + 1] || ''))) {
          const w = wordAt(j);
          if (w.length > 1) { for (let k = j; k < j + w.length; k++) info[k] = { c: ch[k], role: 'ty' }; j += w.length; continue; }
          dvar(j); j++; continue;
        }
        if (q === '∗' || q === '□') { info[j] = { c: q, role: 'star' }; j++; continue; }
        if (/[→↠=≡]/.test(q) && /[αβ]/.test(ch[j + 1] || '')) { j += 2; continue; }
        if (isGreek(q)) { tyVar(j); j++; continue; }
        if (q === 's' && !/[A-Za-z]/.test(ch[j - 1] || '') && !/[A-Za-z′]/.test(ch[j + 1] || '')) { info[j] = { c: q, role: 'star' }; j++; continue; }
        info[j] = { c: q, role: q === ' ' ? 'p' : 'ty' };
        j++;
      }
      while (tscopes.length > mark) tscopes.pop();
      while (dscopes.length > dmark) dscopes.pop();
      return j;
    }
    if (o.type) { typeRegion(0, 'all'); return kinds(info); }

    for (let i = 0; i < N; i++) {
      const c = ch[i];
      // reduction and conversion arrows: →β ↠β =β ≡α (no space between)
      if (/[→↠=≡]/.test(c) && /[αβ]/.test(ch[i + 1] || '')) { i++; continue; }
      if (c === ':' && ch[i + 1] !== '=') { info[i].role = 'colon'; i = typeRegion(i + 1, 'stop') - 1; continue; }
      if ((/[a-z]/.test(c) || isGreek(c)) && turn >= 0 && i < turn) {
        let j = i + 1;
        while (ch[j] === ' ') j++;
        if (ch[j] === ':' && ch[j + 1] !== '=') {
          if (isGreek(c)) tbind(i, -1);
          else { const h = hue++ % HUES.length; info[i] = { c, role: 'bind', h }; scopes.push({ n: c, i, d: -1, h }); }
          continue;
        }
      }
      if (c === '(') {
        let j = i + 1;
        while (ch[j] === ' ') j++;
        if (isGreek(ch[j]) || ch[j] === 'Π' || ch[j] === '∗' || TYWORDS.test(wordAt(j))) { i = typeRegion(i, 'group') - 1; continue; }
        depth++; continue;
      }
      if (c === 'Π') { i = typeRegion(i, 'subj') - 1; continue; }
      if (c === '[') { depth++; continue; }
      if (c === ')' || c === ']') {
        depth--;
        while (scopes.length && scopes[scopes.length - 1].d > depth) scopes.pop();
        while (tscopes.length && tscopes[tscopes.length - 1].d > depth) tscopes.pop();
        continue;
      }
      if (c === 'λ') {
        let j = i + 1;
        const bs = [];
        while (j < N && /[a-zα-κμ-ω,\s]/.test(ch[j])) { if (/[a-z]/.test(ch[j]) || isGreek(ch[j])) bs.push(j); j++; }
        while (j > i + 1 && ch[j - 1] === ' ') j--;
        info[i].role = bs.length && bs.every(k => isGreek(ch[k])) ? 'tlam' : 'lam';
        bs.forEach(k => {
          if (isGreek(ch[k])) tbind(k, depth);
          else { const h = hue++ % HUES.length; info[k] = { c: ch[k], role: 'bind', h }; scopes.push({ n: ch[k], i: k, d: depth, h }); }
        });
        i = j - 1;
        continue;
      }
      if (c === '∗' || c === '□') { info[i].role = 'star'; continue; }
      if (c === '→') { info[i].role = 'ty'; continue; }
      if (isGreek(c)) { tyVar(i); continue; }
      if (/[A-Za-z]/.test(c)) {
        const w = wordAt(i);
        if (TYWORDS.test(w)) { for (let k = i; k < i + w.length; k++) info[k] = { c: ch[k], role: 'ty' }; i += w.length - 1; continue; }
        if (w.length === 1 && TYLET.test(c)) { info[i] = { c, role: 'ty' }; continue; } // a type, family or proposition (A, P, Q, S, V)
        if (/[A-Z]/.test(c)) { if (w.length > 1) i += w.length - 1; continue; } // a capitalised name (Suc, Zero) or a metavariable
        let j = i;
        while (j < N && /[a-z]/.test(ch[j])) j++;
        if (j - i > 1 && WORDS.test(ch.slice(i, j).join(''))) { i = j - 1; continue; }
        for (let k = i; k < j; k++) {
          // a value fed to a family or predicate (V n, P x, Q x y) is a term inside a type: coral, wired below
          let p = k - 1; while (p >= 0 && ch[p] === ' ') p--;
          const dep = p >= 0 && j - i === 1 && ((info[p].role === 'ty' && TYLET.test(ch[p])) || info[p].role === 'dbound' || info[p].role === 'dfree');
          if (dep) { dvar(k); continue; }
          const sc = [...scopes].reverse().find(s => s.n === ch[k]);
          info[k] = sc ? { c: ch[k], role: 'bound', h: sc.h, to: sc.i } : { c: ch[k], role: 'free' };
        }
        i = j - 1;
      }
    }
    return kinds(info);
  }
  function kinds(info) {
    const N = info.length;
    for (let i = 0; i < N;) {
      if (!/[∗□→() ]/.test(info[i].c)) { i++; continue; }
      let j = i; while (j < N && /[∗□→() ]/.test(info[j].c)) j++;
      const run = info.slice(i, j);
      if (run.some(k => /[∗□]/.test(k.c))) {
        let d = 0, ok = true; run.forEach(k => { if (k.c === '(') d++; if (k.c === ')') { d--; if (d < 0) ok = false; } }); ok = ok && d === 0;
        run.forEach(k => { if (/[∗□→]/.test(k.c) || (ok && /[()]/.test(k.c))) k.role = 'star'; });
      }
      i = j;
    }
    return info;
  }

  // a term in mono, one glyph per cell. Term-binding wires arc ABOVE it; type-binding wires (from λα : ∗, Π, or α : ∗
  // in the context) arc BELOW it, in teal.
  // o: s size, a anchor, wires (default true), twires (type wires, default = wires), free (dangling stubs, default true),
  //    hl [[from, to, colour, opacity]], mark {i: colour} glyph colour, wc {i: colour} wire colour, spark [i],
  //    plain [[from, to]], only: 'wires', ink, hue0, thue0, type (whole string is a type), tyc (type colour)
  function term(x, y, src, o = {}) {
    const s = o.s || 22, cw = s * 0.6, info = scan(src, o), n = info.length;
    (o.plain || []).forEach(([a, b]) => { for (let i = a; i < b; i++) info[i] = { c: info[i].c, role: 'p' }; });
    const x0 = o.a === 'middle' ? x - n * cw / 2 : o.a === 'end' ? x - n * cw : x;
    const cx = i => n1(x0 + (i + 0.5) * cw), top = n1(y - s * 0.8), bot = n1(y + s * 0.3);
    let bg = '', wires = '', txt = '';
    (o.hl || []).forEach(([a, b, c, fo]) => {
      bg += `<rect class="hl" x="${n1(x0 + a * cw - 3)}" y="${n1(y - s * 0.92)}" width="${n1((b - a) * cw + 6)}" height="${n1(s * 1.25)}" rx="6" fill="${col(c || 'a')}" fill-opacity="${fo != null ? fo : 0.2}" stroke="${col(c || 'a')}" stroke-width="1.5"/>`;
    });
    const wiresOn = o.wires !== false, twOn = o.twires != null ? o.twires : wiresOn;
    info.forEach((k, i) => {
      let c = o.ink || 'i';
      if (k.role === 'lam') c = 'b';
      else if (k.role === 'tlam' || k.role === 'pi') c = 'f';
      else if (k.role === 'dpi' || k.role === 'dbind' || k.role === 'dbound' || k.role === 'dfree') c = 'c';
      else if (k.role === 'star') c = 'q';
      else if (k.role === 'tbind') c = twOn ? TYH[k.h] : 'f';
      else if (k.role === 'tbound') c = o.tyc || 't';
      else if (k.role === 'bind' || k.role === 'bound') c = wiresOn || o.hues ? HUES[k.h] : (o.ink || 'i');
      else if (k.role === 'free') c = wiresOn ? P.d : (o.ink || 'i');
      else if (k.role === 'ty') c = o.tyc || 't';
      else if (k.role === 'colon' || k.c === '⊢') c = 'd';
      else if (/[0-9²√+−·×]/.test(k.c) && !o.ink) c = 'p';
      if (o.mark && o.mark[i]) c = o.mark[i];
      if (k.c !== ' ') txt += `<text x="${k.c === '²' ? n1(cx(i) - cw * 0.3) : cx(i)}" y="${k.c === '∗' ? n1(y - s * 0.06) : y}" font-size="${k.c === '∗' ? n1(s * 1.2) : s}" fill="${col(c)}" text-anchor="middle" font-weight="${o.w || 500}" class="mono gl" data-i="${i}">${e(k.c)}</text>`;
      if (k.role === 'dbound' && twOn && o.dwires !== false) {
        const x1 = cx(i), x2 = cx(k.to), hh = n1(6 + Math.min(26, Math.abs(x1 - x2) * 0.16) + (o.tlift || 0));
        wires += `<path class="dwire" data-i="${i}" data-to="${k.to}" d="M${x1} ${bot} C${x1} ${n1(bot + hh)} ${x2} ${n1(bot + hh)} ${x2} ${bot}" fill="none" stroke="${P.c}" stroke-width="${o.ws || 1.7}" stroke-linecap="round" opacity=".9"/>`;
      }
      if (k.role === 'tbound' && twOn) {
        const x1 = cx(i), x2 = cx(k.to), hh = n1(6 + Math.min(26, Math.abs(x1 - x2) * 0.16) + (o.tlift || 0));
        wires += `<path class="twire" data-i="${i}" data-to="${k.to}" d="M${x1} ${bot} C${x1} ${n1(bot + hh)} ${x2} ${n1(bot + hh)} ${x2} ${bot}" fill="none" stroke="${TYH[k.h]}" stroke-width="${o.ws || 1.6}" stroke-linecap="round" opacity=".85"/>`;
      }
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

  /* ---------------- types ---------------- */
  // atomic types get a shape as well as a letter: α circle, β triangle, γ square, δ diamond (others: hexagon)
  const SHAPES = { 'α': 'c', 'β': 't', 'γ': 's', 'δ': 'd' };
  function shape(x, y, ty, r = 10, o = {}) {
    const C = col(o.c || 't'), k = SHAPES[ty] || 'h';
    const st = `fill="${C}" fill-opacity="${o.fo != null ? o.fo : 0.35}" stroke="${C}" stroke-width="${o.sw || 2}" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="3 3"' : ''}`;
    let s;
    if (k === 'c') s = `<circle cx="${x}" cy="${y}" r="${r}" ${st}/>`;
    else if (k === 't') s = `<path d="M${x} ${n1(y - r * 1.1)} L${n1(x + r * 1.1)} ${n1(y + r * 0.8)} L${n1(x - r * 1.1)} ${n1(y + r * 0.8)} Z" ${st}/>`;
    else if (k === 's') s = `<rect x="${n1(x - r * 0.9)}" y="${n1(y - r * 0.9)}" width="${n1(r * 1.8)}" height="${n1(r * 1.8)}" rx="2" ${st}/>`;
    else if (k === 'd') s = `<path d="M${x} ${n1(y - r * 1.15)} L${n1(x + r * 1.15)} ${y} L${x} ${n1(y + r * 1.15)} L${n1(x - r * 1.15)} ${y} Z" ${st}/>`;
    else {
      const pts = [];
      for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; pts.push(`${n1(x + r * Math.cos(a))},${n1(y + r * Math.sin(a))}`); }
      s = `<polygon points="${pts.join(' ')}" ${st}/>` + (o.lab !== false ? t(x, n1(y + r * 0.38), ty, { a: 'middle', s: n1(r * 1.05), c: o.c || 't', w: 700, m: 1 }) : '');
    }
    return s;
  }

  // a type badge: lilac pill holding a type, anchored at its centre by default
  function badge(x, y, ty, o = {}) {
    const s = o.s || 16, w = badge.w(ty, s), h = s * 1.7, C = col(o.c || 't');
    const x0 = o.a === 'start' ? x : o.a === 'end' ? x - w : x - w / 2;
    return `<rect x="${n1(x0)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${n1(h)}" rx="${n1(h / 2)}" fill="${C}" fill-opacity="${o.fo != null ? o.fo : 0.12}" stroke="${C}" stroke-width="${o.sw || 1.8}"${o.dash ? ' stroke-dasharray="5 4"' : ''}/>` +
      term(x0 + w / 2, n1(y + s * 0.36), ty, { s, a: 'middle', type: true, wires: false, tyc: o.c || 't' });
  }
  badge.w = (ty, s = 16) => [...ty].length * s * 0.6 + s * 1.3;

  // the plug test for an application: a function badge with a socket on its left edge, and the argument's shape.
  // o: fn ('σ → τ'), inT (socket type), argT (argument type), out (result type), fit (bool), s
  function plug(x, y, o = {}) {
    const s = o.s || 18, r = s * 0.62, fw = badge.w(o.fn, s);
    let out = `<rect x="${x}" y="${n1(y - s * 0.85)}" width="${n1(fw + r)}" height="${n1(s * 1.7)}" rx="8" fill="${P.t}" fill-opacity=".12" stroke="${P.t}" stroke-width="1.8"/>` +
      `<circle cx="${x}" cy="${y}" r="${n1(r + 4)}" fill="#16181d"/>` + shape(x, y, o.inT, r, { dash: 1, fo: 0.05 }) +
      term(x + r + fw / 2 + 2, n1(y + s * 0.36), o.fn, { s, a: 'middle', type: true, wires: false });
    if (o.fit) {
      out += shape(x, y, o.argT, r, { fo: 0.55 });
      if (o.out) out += arr(x + fw + r + 10, y, x + fw + r + 46, y, 't') + badge(x + fw + r + 56, y, o.out, { s, a: 'start', fo: 0.22 });
    } else {
      const ax = x - 3.2 * r;
      out += `<g transform="rotate(-14 ${n1(ax)} ${y})">${shape(n1(ax), y, o.argT, r, { c: 'r', fo: 0.4 })}</g>` +
        spark(n1(x - 1.6 * r), n1(y - r * 1.3), 'r', 8) + t(n1(x - 1.6 * r), n1(y + r * 2.4), 'jam', { a: 'middle', s: 13, c: 'r', w: 800 });
    }
    return out;
  }

  // the context shelf: a slate panel of declarations. decls: ['y : α → β', ['z : α', {f, gone, c}], …]
  function shelf(x, y, w, decls, o = {}) {
    const s = o.s || 16, rh = s * 2.05, h = o.h || 34 + decls.length * rh;
    let out = `<rect x="${x}" y="${y}" width="${w}" height="${n1(h)}" rx="10" fill="#232833" stroke="#3a4150" stroke-width="1.8"/>` +
      t(x + 12, y + 20, o.title || 'context Γ', { s: 12, c: 's', w: 700 });
    const ox = o.threads ? 26 : 0, D = decls.map(dd => (Array.isArray(dd) ? dd : [dd, {}]));
    D.forEach(([d, q], i) => {
      const yy = y + 34 + i * rh, tw = [...d].length * s * 0.6 + 22;
      let tag = `<rect x="${x + 10 + ox}" y="${n1(yy)}" width="${n1(tw)}" height="${n1(rh - 7)}" rx="6" fill="#16181d" stroke="${q.c ? col(q.c) : '#4a5263'}" stroke-width="1.5"${q.gone ? ' stroke-dasharray="4 4" opacity=".35"' : ''}/>` +
        `<g${q.gone ? ' opacity=".35"' : ''}>${term(x + 21 + ox, n1(yy + rh * 0.5 + s * 0.05), d, { s, wires: false })}</g>`;
      out += q.f != null ? frag(q.f, tag) : tag;
    });
    // dependency threads: from each declaration back to the 'α : ∗' tags its type mentions (teal if earlier, red if later)
    if (o.threads) D.forEach(([d, q], i) => {
      const k = d.indexOf(':'); if (k < 0 || /∗/.test(d.slice(k))) return;
      new Set([...d.slice(k)].filter(isGreek)).forEach(v => {
        const j = D.findIndex(([e2]) => new RegExp('^' + v + '\\s*:\\s*∗').test(e2));
        if (j < 0) return;
        const y1 = n1(y + 34 + i * rh + rh * 0.42), y2 = n1(y + 34 + j * rh + rh * 0.42), bad = j > i, xr = x + 8 + ox, bend = n1(x + 8 - Math.abs(i - j) * 3);
        const el = `<path class="thread" d="M${xr} ${y1} C${bend} ${y1} ${bend} ${y2} ${xr} ${y2}" fill="none" stroke="${bad ? P.r : P.f}" stroke-width="1.6"${bad ? ' stroke-dasharray="4 3"' : ''}/>` +
          `<circle cx="${xr}" cy="${y2}" r="2.6" fill="${bad ? P.r : P.f}"/>`;
        out += q.f != null ? frag(q.f, el) : el;
      });
    });
    return out;
  }
  shelf.h = (n, s = 16) => 34 + n * s * 2.05;
  shelf.w = (decls, s = 16, threads) => Math.max(...decls.map(d => [...(Array.isArray(d) ? d[0] : d)].length * s * 0.6 + 22)) + 20 + (threads ? 26 : 0);

  // a rule card: premisses over a bar, conclusion below, the name on the right. Centred on x; y = conclusion baseline.
  function rule(x, y, name, prems, concl, c = 'a', o = {}) {
    const s = o.s || 16, gap = 44, W = v => term.w(v, s);
    const pw = prems.reduce((a, p) => a + W(p), 0) + gap * Math.max(0, prems.length - 1);
    const bw = Math.max(pw, W(concl)) + 24;
    let out = '';
    if (prems.length) {
      let px = x - pw / 2;
      prems.forEach(p => { out += term(px, n1(y - s * 2.4), p, { s, wires: false }); px += W(p) + gap; });
      out += line(n1(x - bw / 2), n1(y - s * 1.35), n1(x + bw / 2), n1(y - s * 1.35), 'i', { sw: 1.6 });
    }
    out += term(x, y, concl, { s, a: 'middle', wires: false });
    out += t(n1(x + bw / 2 + 12), n1(y - (prems.length ? s * 1.1 : 0)), name, { s: o.ns || 16, c, w: 800 });
    if (o.dial) out += dial(n1(x + bw / 2 + 12 + name.length * (o.ns || 16) * 0.62 + 40), n1(y - (prems.length ? s * 1.5 : s * 0.4)), o.dial, { r: 13 });
    if (o.side) out += t(n1(x + bw / 2 + 12), n1(y + (prems.length ? s * 0.6 : s * 1.3)), o.side, { s: 13, c: 'd' });
    return out;
  }
  rule.w = (prems, concl, s = 16) => Math.max(prems.reduce((a, p) => a + term.w(p, s), 0) + 44 * Math.max(0, prems.length - 1), term.w(concl, s)) + 24;

  // a derivation tree: node {j: judgement, r: rule name, c: [children], f: fragment, mark}. Root conclusion centred at x, baseline y.
  const RC = { '(var)': 'd', '(appl)': 'a', '(abst)': 'b', '(sort)': 'q', '(weak)': 's', '(form)': 't', '(conv)': 'f' };
  function dtree(x, y, node, o = {}) {
    const s = o.s || 15, rh = o.rh || 60, gap = o.gap || 36;
    const W = n => term.w(n.j, s);
    const size = n => Math.max(W(n), (n.c || []).reduce((a, c) => a + size(c), 0) + gap * Math.max(0, (n.c || []).length - 1));
    let out = '';
    (function draw(n, cx, yy) {
      let el = term(cx, yy, n.j, { s, a: 'middle', wires: false, mark: n.mark });
      const kids = n.c || [];
      const span = kids.reduce((a, c) => a + size(c), 0) + gap * Math.max(0, kids.length - 1);
      const bw = Math.max(W(n), span) + 12;
      if (kids.length) el += line(n1(cx - bw / 2), n1(yy - s * 1.25), n1(cx + bw / 2), n1(yy - s * 1.25), 'i', { sw: 1.5 });
      if (n.r) el += t(n1(cx + bw / 2 + 8), n1(kids.length ? yy - s * 0.95 : yy - s * 1.1), n.r, { s: 12, c: RC[n.r] || 'd', w: 700 });
      if (n.n) el += t(n1(cx - bw / 2 - 8), n1(yy), n.n, { s: 12, c: 'd', a: 'end', m: 1 });
      out += n.f != null ? frag(n.f, el) : el;
      let px = cx - span / 2;
      kids.forEach(c => { const w = size(c); draw(c, px + w / 2, yy - rh); px += w + gap; });
    })(node, x, y);
    return out;
  }
  dtree.size = (node, o = {}) => {
    const s = o.s || 15, gap = o.gap || 36;
    const size = n => Math.max(term.w(n.j, s), (n.c || []).reduce((a, c) => a + size(c), 0) + gap * Math.max(0, (n.c || []).length - 1));
    return size(node);
  };

  // flag notation. items: {flag, n, f} opens a flag · {line, n, why, f, mark, c} a judgement · {close: k} closes k flags
  function flags(x, y, items, o = {}) {
    const s = o.s || 16, lh = o.lh || s * 2.1, ind = o.ind || 26, whyX = o.whyX;
    let out = '', yy = y, open = [];
    const pole = (fl, yEnd) => `<line x1="${fl.x}" y1="${n1(fl.y)}" x2="${fl.x}" y2="${n1(yEnd)}" stroke="${P.s}" stroke-width="2"/>`;
    let last = y;
    items.forEach(it => {
      if (it.close) { for (let k = 0; k < it.close; k++) { const fl = open.pop(); const p = pole(fl, last + s * 0.5); out += fl.f != null ? frag(fl.f, p) : p; } return; }
      const xx = x + open.length * ind;
      if (it.flag) {
        const w = term.w(it.flag, s) + 24, h = s * 1.75;
        let el = `<rect x="${xx}" y="${n1(yy - h * 0.72)}" width="${n1(w)}" height="${n1(h)}" rx="3" fill="#232833" stroke="${P.s}" stroke-width="1.8"/>` +
          term(xx + 12, yy, it.flag, { s, wires: false }) + (it.n ? t(x - 14, yy, it.n, { s: 13, c: 'd', a: 'end', m: 1 }) : '');
        out += it.f != null ? frag(it.f, el) : el;
        open.push({ x: xx, y: yy + h * 0.28, f: it.f });
        last = yy;
      } else {
        let el = term(xx + 12, yy, it.line, { s, wires: false, mark: it.mark, ink: it.c }) + (it.n ? t(x - 14, yy, it.n, { s: 13, c: 'd', a: 'end', m: 1 }) : '') +
          (it.why ? t(whyX || xx + 12 + term.w(it.line, s) + 24, yy, it.why, { s: 13, c: it.whyc || 'd', a: whyX ? 'end' : 'start' }) : '');
        out += it.f != null ? frag(it.f, el) : el;
        last = yy;
      }
      yy += lh;
    });
    while (open.length) { const fl = open.pop(); const p = pole(fl, last + s * 0.5); out += fl.f != null ? frag(fl.f, p) : p; }
    return out;
  }

  // the judgement template, context ⊢ term : type; q: three slot texts ('?' glows amber). Centred on x.
  function jtpl(x, y, q, o = {}) {
    const w = o.w || 190, h = o.h || 58, gap = 46, x0 = x - (3 * w + 2 * gap) / 2;
    let out = '';
    q.forEach((v, i) => {
      const bx = x0 + i * (w + gap), isQ = /\?/.test(v);
      out += box(bx, y, w, h, isQ ? 'a' : (i === 2 ? 't' : i === 0 ? 's' : 'i'), { fo: isQ ? 0.18 : 0.07 }) +
        t(bx + w / 2, y + h / 2 + 8, v, { a: 'middle', s: isQ ? 26 : 19, c: isQ ? 'a' : i === 2 ? 't' : 'i', w: 700, m: 1 });
      if (i < 2) out += t(bx + w + gap / 2, y + h / 2 + 9, i === 0 ? '⊢' : ':', { a: 'middle', s: 24, c: 'd', m: 1 });
    });
    if (o.labels) ['context', 'term', 'type'].forEach((l, i) => { out += t(x0 + i * (w + gap) + w / 2, y + h + 20, l, { a: 'middle', s: 13, c: 'd' }); });
    return out;
  }

  // the Trouble Card. o: struck [indices], fixed (labels next to struck lines), weak (add the "too weak" tag), w, k
  const TROUBLES = ['self-application is allowed', 'computations can run forever', 'every term has a fixed point'];
  function trouble(x, y, o = {}) {
    const w = o.w || 340, lh = 30, h = 52 + TROUBLES.length * lh + (o.weak ? 40 : 0), st = new Set(o.struck || []);
    let s = box(0, 0, w, h, 'r', { fo: 0.07 }) + t(16, 28, 'the trouble', { s: 15, c: 'r', w: 800 });
    TROUBLES.forEach((tx, i) => {
      const yy = 58 + i * lh;
      let el = t(16, yy, '− ' + tx, { s: 14, c: st.has(i) ? 'd' : 'i' });
      if (st.has(i)) el += line(14, yy - 5, 26 + tx.length * 7.2, yy - 5, 'g', { sw: 2.5 }) + check(w - 22, yy + 1, 'g', 18);
      s += o.sf && o.sf[i] != null ? t(16, yy, '− ' + tx, { s: 14 }) + frag(o.sf[i], `<rect x="10" y="${yy - 16}" width="${w - 20}" height="22" fill="#261e22"/>` + el) : el;
    });
    if (o.weak) s += (o.wf != null ? frag : (i, v) => v)(o.wf, pill(16, 52 + TROUBLES.length * lh - 8, 'too weak: can\'t compute most functions', 'r', { s: 12, h: 26 }));
    return g(s, { x, y, k: o.k });
  }

  // σ → τ ≡ σ, drawn as a box inside a box inside a box
  function droste(x, y, w, h, depth = 4, o = {}) {
    const C = col(o.c || 't');
    const lvl = (x, y, w, h, d) => {
      let s = `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${n1(Math.min(10, h / 5))}" fill="${C}" fill-opacity=".07" stroke="${C}" stroke-width="${n1(Math.max(1, h / 40))}"/>`;
      const fs = n1(Math.max(7, h * 0.36));
      if (d === 0) return s + t(n1(x + w / 2), n1(y + h / 2 + fs * 0.36), 'σ', { a: 'middle', s: fs, c: o.c || 't', w: 700, m: 1 });
      const iw = w * 0.6;
      return s + lvl(x + h * 0.12, y + h * 0.12, iw, h * 0.76, d - 1) +
        t(n1(x + h * 0.12 + iw + (w - iw - h * 0.12) / 2), n1(y + h / 2 + fs * 0.36), '→ τ', { a: 'middle', s: fs, c: o.c || 't', w: 700, m: 1 });
    };
    return lvl(x, y, w, h, depth);
  }

  // a gauge (semicircle) with its needle at v in 0..1
  function gauge(x, y, r, v, o = {}) {
    const C = col(o.c || 'g'), a = Math.PI * (1 - v);
    let s = `<path d="M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y}" fill="none" stroke="${P.k}" stroke-width="${n1(r * 0.16)}" stroke-linecap="round"/>` +
      `<path d="M${x - r} ${y} A${r} ${r} 0 0 1 ${n1(x + r * Math.cos(a))} ${n1(y - r * Math.sin(a))}" fill="none" stroke="${C}" stroke-width="${n1(r * 0.16)}" stroke-linecap="round"/>` +
      `<line x1="${x}" y1="${y}" x2="${n1(x + r * 0.82 * Math.cos(a))}" y2="${n1(y - r * 0.82 * Math.sin(a))}" stroke="${P.i}" stroke-width="3" stroke-linecap="round"/>` +
      `<circle cx="${x}" cy="${y}" r="6" fill="${P.i}"/>`;
    if (o.l) s += t(x, y + 28, o.l, { a: 'middle', s: 14, c: o.lc || 'd' });
    return s;
  }

  // the three term pieces (variable, application, abstraction), optionally with their rule names under them
  function trio(x, y, o = {}) {
    const f = o.f || [], w = o.w || 170, gap = o.gap || 26;
    const P3 = [['variable', 'x', 'd', '(var)'], ['application', 'M N', 'a', '(appl)'], ['abstraction', o.typed ? 'λx : σ. M' : 'λx. M', 'b', '(abst)']];
    return g(P3.map(([name, ex, c, rn], i) => {
      const bx = i * (w + gap);
      let s = box(bx, 0, w, 96, c, { fo: 0.12 }) + t(bx + w / 2, 28, name, { a: 'middle', s: 15, c, w: 700 }) +
        term(bx + w / 2, 72, ex, { s: ex.length > 6 ? 20 : 28, a: 'middle', wires: false, ink: c === 'd' ? 'i' : c });
      if (o.rules) { const r = arr(bx + w / 2, 104, bx + w / 2, 132, c) + pill(bx + w / 2 - pill.width(rn, 16) / 2, 138, rn, c, { s: 16 }); s += o.rules === true ? r : frag(o.rules, r); }
      return f[i] != null ? frag(f[i], s) : s;
    }).join(''), { x, y, k: o.k });
  }
  trio.w = (o = {}) => 3 * (o.w || 170) + 2 * (o.gap || 26);

  // the lilac sieve: a filter layer labelled "types"
  function sieve(x, y, w, o = {}) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="16" rx="8" fill="${P.t}" fill-opacity=".3" stroke="${P.t}" stroke-width="2"/>`;
    for (let i = 1; i < w / 40; i++) s += `<circle cx="${x + i * 40}" cy="${y + 8}" r="3" fill="#16181d"/>`;
    return s + t(o.lx != null ? o.lx : x, y + 40, o.l || 'types', { s: 16, c: 't', w: 800, a: o.la });
  }


  /* ---------------- second order ---------------- */
  // a five-pointed star (∗, "the type of all types"): the shape of a type slot
  function star(x, y, r = 12, o = {}) {
    const C = col(o.c || 'f'), pts = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; pts.push(`${n1(x + rr * Math.cos(a))},${n1(y + rr * Math.sin(a))}`); }
    return `<polygon points="${pts.join(' ')}" fill="${C}" fill-opacity="${o.fo != null ? o.fo : 0.25}" stroke="${C}" stroke-width="${o.sw || 1.8}" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="3 3"' : ''}/>`;
  }

  // a small lilac type card (a type being passed as an argument), centred on x, baseline-ish centre y
  function tcard(x, y, ty, o = {}) {
    const s = o.s || 16, w = [...ty].length * s * 0.6 + 22, h = s * 1.9;
    return `<rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${n1(h)}" rx="5" fill="${o.c === 'r' ? '#33202a' : '#241f36'}" stroke="${col(o.c || 't')}" stroke-width="1.8"/>` +
      term(x, n1(y + s * 0.36), ty, { s, a: 'middle', type: true, wires: false, tyc: o.tc });
  }
  tcard.w = (ty, s = 16) => [...ty].length * s * 0.6 + 22;

  // a polymorphic term on a card, with a teal star-shaped TYPE SLOT on its top edge.
  // o: s, w (card width), h, fill (a type shown seated in the slot), lab (caption under the card), c (card colour)
  function slot(x, y, src, o = {}) {
    const s = o.s || 22, w = o.w || Math.max(160, term.w(src, s) + 48), h = o.h || s * 2.6, x0 = x - w / 2;
    let out = box(x0, y, w, h, o.c || 'k', { fo: 0.06 }) + term(x, n1(y + h / 2 + s * 0.36), src, { s, a: 'middle', wires: o.wires, twires: o.twires });
    out += `<circle cx="${x}" cy="${y}" r="17" fill="#16181d"/>` + star(x, y, 15, { dash: !o.fill, fo: o.fill ? 0.35 : 0.06 });
    if (o.fill) out += tcard(x, n1(y - 30), o.fill, { s: 14 });
    if (o.lab) out += t(x, n1(y + h + 22), o.lab, { a: 'middle', s: 13, c: 'd' });
    return out;
  }

  // the Dependency Grid: rows "terms" / "types" (what depends), columns "on terms" / "on types".
  // o.lit: cell keys to light, from 'tt' (terms on terms), 'ty' (terms on types), 'yy' (types on types), 'yt' (types on terms);
  // o.faint: cells drawn faint with a '?'; o.cw, o.ch cell size; o.f {key: step}; o.tags {key: label}
  function grid(x, y, o = {}) {
    const cw = o.cw || 170, chh = o.ch || 70, lit = new Set(o.lit || []), faint = new Set(o.faint || []), tags = o.tags || {};
    const CELL = { tt: [0, 0, 'b', 'λx : A. M'], ty: [0, 1, 'v', 'λα : ∗. M'], yy: [1, 1, 'f', 'λα : ∗. α → α'], yt: [1, 0, 'c', 'λn : nat. V n'] }, cap = o.cap || {};
    let s = t(x + 80 + cw / 2, y - 10, 'on terms', { a: 'middle', s: 14, c: 'd', w: 700 }) + t(x + 80 + cw * 1.5 + 8, y - 10, 'on types', { a: 'middle', s: 14, c: 'd', w: 700 }) +
      t(x + 70, y + chh / 2 + 5, 'terms', { a: 'end', s: 14, c: 'd', w: 700 }) + t(x + 70, y + chh * 1.5 + 13, 'types', { a: 'end', s: 14, c: 'd', w: 700 });
    for (const [k, [r, c, cc, ex]] of Object.entries(CELL)) {
      const bx = x + 80 + c * (cw + 8), by = y + r * (chh + 8), on = lit.has(k), fa = faint.has(k);
      let cell = box(bx, by, cw, chh, on ? cc : 'k', { fo: on ? 0.16 : 0.03 });
      if (on) cell += term(bx + cw / 2, by + chh / 2 + 4, ex, { s: 17, a: 'middle', wires: false }) + (tags[k] ? t(bx + cw / 2, by + chh - 9, tags[k], { a: 'middle', s: 12, c: cc }) : '');
      else if (fa && cap[k]) cell += t(bx + cw / 2, by + chh / 2 + 5, cap[k], { a: 'middle', s: 12, c: 'd' });
      else if (fa) cell += t(bx + cw / 2, by + chh / 2 + 9, '?', { a: 'middle', s: 26, c: 'd', w: 700 });
      s += o.f && o.f[k] != null ? frag(o.f[k], cell) : cell;
    }
    return s;
  }
  grid.w = (o = {}) => 80 + 2 * (o.cw || 170) + 8;

  // a checklist (the Carry-Over Ledger). items: [text, state, note] with state 'ok' (green ✓), 'warn' (amber !), 'todo' (grey).
  // o: s, lh, f [step per item], w (width for the mark column)
  function checklist(x, y, items, o = {}) {
    const s = o.s || 16, lh = o.lh || s * 1.85, w = o.w || 300;
    return items.map(([tx, st, note], i) => {
      const yy = y + i * lh, c = st === 'ok' ? 'g' : st === 'warn' ? 'a' : 'd';
      let el = t(x, yy, tx, { s, c: st === 'todo' ? 'd' : 'i' }) + t(x + w, yy, st === 'ok' ? '✓' : st === 'warn' ? '!' : '·', { a: 'middle', s: s + 2, c, w: 800 });
      if (note) el += t(x + w + 18, yy, note, { s: s - 3, c });
      return o.f && o.f[i] != null ? frag(o.f[i], el) : el;
    }).join('');
  }

  /* ---------------- types depending on types ---------------- */
  // the Sort Dial: a rose dial with marks ∗ (left) and □ (right); v '∗' | '□' | 'both'
  function dial(x, y, v, o = {}) {
    const r = o.r || 16, C = P.q, a = v === '□' ? -0.55 : v === '∗' ? -2.6 : -Math.PI / 2;
    let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="#2a1e26" stroke="${C}" stroke-width="2"/>` +
      `<line x1="${x}" y1="${y}" x2="${n1(x + r * 0.78 * Math.cos(a))}" y2="${n1(y + r * 0.78 * Math.sin(a))}" stroke="${C}" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="${x}" cy="${y}" r="2.6" fill="${C}"/>` +
      term(n1(x - r - 12), n1(y + r * 0.2), '∗', { s: n1(r * 1.3), a: 'middle', wires: false, ink: v === '∗' || v === 'both' ? 'q' : 'd', mark: { 0: v === '∗' || v === 'both' ? 'q' : 'd' } }) +
      term(n1(x + r + 12), n1(y + r * 0.3), '□', { s: n1(r * 1.1), a: 'middle', wires: false, mark: { 0: v === '□' || v === 'both' ? 'q' : 'd' } });
    if (o.l) s += t(x, n1(y + r + 16), o.l, { a: 'middle', s: 12, c: 'q' });
    return s;
  }

  // the Type Machine: a lilac box showing a constructor, hoppers on top (one per input, labelled with its kind),
  // and an output chute on the right (labelled with the output kind). Centred on x; y = top of the body.
  // o: src (constructor shown on the body, optional), ins: ['∗'] or ['∗', '∗ → ∗'] (input kinds), out '∗', w, h, s,
  //    feed: [type shown sitting in each hopper], res (type rolling out of the chute), jam (index of a jammed hopper), lab,
  //    only: 'base' (body, hoppers, chute) | 'feed' (just the fed cards, jam marks and the result)
  function machine(x, y, o = {}) {
    const s = o.s || 20, ins = o.ins || ['∗'], w = o.w || Math.max(170, (o.src ? term.w(o.src, s) : 0) + 50, ins.length * 92), h = o.h || s * 3.3, x0 = x - w / 2, C = P.t;
    let ex = '', out = `<rect x="${n1(x0)}" y="${y}" width="${n1(w)}" height="${n1(h)}" rx="12" fill="#211d30" stroke="${C}" stroke-width="2.2"/>` +
      `<circle cx="${n1(x0 + 12)}" cy="${y + 12}" r="2.4" fill="${C}" opacity=".6"/><circle cx="${n1(x0 + w - 12)}" cy="${y + 12}" r="2.4" fill="${C}" opacity=".6"/>` +
      `<circle cx="${n1(x0 + 12)}" cy="${n1(y + h - 12)}" r="2.4" fill="${C}" opacity=".6"/><circle cx="${n1(x0 + w - 12)}" cy="${n1(y + h - 12)}" r="2.4" fill="${C}" opacity=".6"/>`;
    if (o.src) out += term(x, n1(y + s * 1.25), o.src, { s, a: 'middle', type: true, twires: o.twires != null ? o.twires : true });
    ins.forEach((k, i) => {
      const hx = n1(x0 + w * (i + 1) / (ins.length + 1)), hy = y, jam = o.jam === i, HC = jam ? P.r : C;
      out += `<path d="M${n1(hx - 30)} ${hy - 30} L${n1(hx + 30)} ${hy - 30} L${n1(hx + 14)} ${hy} L${n1(hx - 14)} ${hy} Z" fill="#211d30" stroke="${HC}" stroke-width="2" stroke-linejoin="round"/>`;
      // a hopper for a type shows a rose star; a hopper for a machine shows a tiny machine
      out += o.vals ? `<circle cx="${hx}" cy="${hy - 16}" r="7" fill="${P.p}" fill-opacity=".25" stroke="${P.p}" stroke-width="1.6"/>` : k.includes('→') ? `<rect x="${n1(hx - 9)}" y="${hy - 23}" width="18" height="13" rx="3" fill="none" stroke="${P.q}" stroke-width="1.6"/><path d="M${n1(hx - 5)} ${hy - 23} l2 -5 h6 l2 5" fill="none" stroke="${P.q}" stroke-width="1.4"/>`
        : star(hx, hy - 16, 8, { c: 'q', fo: 0.3 });
      out += term(hx, hy - 38, k, { s: 15, a: 'middle', type: true, wires: false });
      if (o.feed && o.feed[i]) ex += o.vals ? vcard(hx, hy - 66, o.feed[i], { s: 15 }) : tcard(hx, hy - 66, o.feed[i], { s: 14, c: jam ? 'r' : undefined });
      if (jam) ex += spark(n1(hx + 36), hy - 44, 'r', 8) + t(n1(hx + 46), hy - 8, 'jam', { s: 12, c: 'r', w: 800 });
    });
    const cy = n1(y + h / 2);
    out += `<path d="M${n1(x0 + w)} ${n1(cy - 13)} h22 l10 13 l-10 13 h-22" fill="#211d30" stroke="${C}" stroke-width="2" stroke-linejoin="round"/>` +
      term(n1(x0 + w + 16), n1(cy - 20), o.out || '∗', { s: 15, a: 'middle', type: true, wires: false });
    if (o.res) ex += arr(n1(x0 + w + 34), cy, n1(x0 + w + 64), cy, 't') + badge(n1(x0 + w + 72), cy, o.res, { s: o.rs || 16, a: 'start', fo: 0.2 });
    if (o.lab) out += t(x, n1(y + h + 22), o.lab, { a: 'middle', s: 13, c: o.lc || 'd' });
    return o.only === 'feed' ? ex : o.only === 'base' ? out : out + ex;
  }
  machine.w = (o = {}) => { const s = o.s || 20, ins = o.ins || ['∗']; return o.w || Math.max(170, (o.src ? term.w(o.src, s) : 0) + 50, ins.length * 92); };

  // the Level Tower: four floors, 1 (bottom) terms … 4 (top) □. x, y = top-left; o: w, fh (floor height),
  // dim [floors to draw faint], only [floors to draw], f {floor: step}, names (override)
  const FLOORS = [[1, 'terms', 'p'], [2, 'types and constructors', 't'], [3, 'kinds', 'q'], [4, '□', 'q']];
  function tower(x, y, o = {}) {
    const w = o.w || 420, fh = o.fh || 78, dim = new Set(o.dim || []), only = o.only ? new Set(o.only) : null;
    return FLOORS.map(([n, name, c]) => {
      if (only && !only.has(n)) return '';
      const yy = y + (4 - n) * fh, fd = dim.has(n);
      let el = `<rect x="${x}" y="${yy}" width="${w}" height="${fh - 6}" rx="8" fill="${col(c)}" fill-opacity="${fd ? 0.03 : 0.08}" stroke="${col(c)}" stroke-opacity="${fd ? 0.3 : 0.75}" stroke-width="1.6"/>` +
        t(x + 14, yy + 22, `${n}`, { s: 16, c, w: 800, m: 1, op: fd ? 0.4 : 1 }) +
        (n === 4 && !(o.names && o.names[4]) ? g(term(x + 34, yy + 23, '□', { s: 17, wires: false }) + t(x + 52, yy + 22, 'box', { s: 13, c, w: 700 }), { op: fd ? 0.4 : null })
          : t(x + 34, yy + 22, (o.names && o.names[n]) || name, { s: 13, c, w: 700, op: fd ? 0.4 : 1 }));
      return o.f && o.f[n] != null ? frag(o.f[n], el) : el;
    }).join('');
  }
  // centre y of a floor's content line, for a tower drawn at y with floor height fh
  tower.y = (y, n, fh = 78) => n1(y + (4 - n) * fh + fh * 0.62);

  /* ---------------- types depending on terms ---------------- */
  // a grey value card (a term being fed to a family), centred on x
  function vcard(x, y, v, o = {}) {
    const s = o.s || 16, w = [...v].length * s * 0.6 + 22, h = s * 1.9;
    return `<rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${n1(w)}" height="${n1(h)}" rx="${n1(h / 2)}" fill="#262a31" stroke="${col(o.c || 'p')}" stroke-width="1.8"/>` +
      t(x, n1(y + s * 0.36), v, { a: 'middle', s, c: o.c || 'p', w: 700, m: 1 });
  }
  vcard.w = (v, s = 16) => [...v].length * s * 0.6 + 22;

  // the Inhabitant Lamp: state 'on' (lit green: proved), 'off' (dark: nothing yet), 'no' (dark with a red ✗: no inhabitant)
  function lamp(x, y, st = 'off', o = {}) {
    const r = o.r || 11, on = st === 'on', C = on ? P.g : '#5a606b';
    let s = (on ? `<circle cx="${x}" cy="${y}" r="${n1(r * 2)}" fill="${P.g}" opacity=".18"/>` : '') +
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${on ? P.g : '#2a2e36'}" fill-opacity="${on ? 0.85 : 1}" stroke="${C}" stroke-width="2"/>` +
      `<rect x="${n1(x - r * 0.5)}" y="${n1(y + r * 0.9)}" width="${n1(r)}" height="${n1(r * 0.55)}" rx="2" fill="${C}"/>`;
    if (st === 'no') s += t(n1(x + r + 8), n1(y + r * 0.45), '✗', { s: n1(r * 1.6), c: 'r', w: 800 });
    return s;
  }

  // a proposition card: a lilac card holding a proposition (as a type), an optional plain-English line, and a lamp on the right.
  // o: s, w, say (English reading), st (lamp state), proof (a proof object shown plugged in under the card)
  function prop(x, y, src, o = {}) {
    const s = o.s || 18, w = o.w || Math.max(150, term.w(src, s) + 70), h = o.say ? s * 3.2 : s * 2.2;
    let out = `<rect x="${x}" y="${y}" width="${n1(w)}" height="${n1(h)}" rx="10" fill="#241f36" stroke="${P.t}" stroke-width="2"/>` +
      term(x + 16, n1(y + s * 1.4), src, { s, type: true, wires: o.wires });
    if (o.say) out += t(x + 16, n1(y + s * 2.6), o.say, { s: 13, c: 'd' });
    out += lamp(n1(x + w - (o.st === 'no' ? 44 : 24)), n1(y + h / 2 - 3), o.st || 'off', { r: 10 });
    if (o.proof) out += line(n1(x + w / 2), n1(y + h), n1(x + w / 2), n1(y + h + 14), 'g', { sw: 2 }) +
      vcard(n1(x + w / 2), n1(y + h + 30), o.proof, { s: 14, c: 'g' });
    return out;
  }

  // traditional logic, in parchment mono
  function logic(x, y, src, o = {}) { return t(x, y, src, { s: o.s || 18, c: o.c || 'm', m: 1, a: o.a, w: o.w || 500, op: o.op }); }
  logic.w = (src, s = 18) => [...src].length * s * 0.6;

  // a natural-deduction rule card in parchment: premisses over a bar, conclusion below, name on the right. Centred on x.
  function ndrule(x, y, name, prems, concl, o = {}) {
    const s = o.s || 16, gap = 40, W = v => logic.w(v, s);
    const pw = prems.reduce((a, p) => a + W(p), 0) + gap * Math.max(0, prems.length - 1), bw = Math.max(pw, W(concl)) + 24;
    let out = '', px = x - pw / 2;
    prems.forEach(p => { out += logic(px, n1(y - s * 2.4), p, { s }); px += W(p) + gap; });
    out += line(n1(x - bw / 2), n1(y - s * 1.35), n1(x + bw / 2), n1(y - s * 1.35), 'm', { sw: 1.6 }) +
      logic(x, y, concl, { s, a: 'middle' }) + t(n1(x + bw / 2 + 10), n1(y - s * 1.1), name, { s: o.ns || 15, c: 'm', w: 800 });
    return out;
  }

  // the Dictionary: two columns, logic (parchment) | λP (types). rows: [[logic, lp, {f, lc}]]; x, y = top-left
  function dict(x, y, rows, o = {}) {
    const s = o.s || 15, lh = o.lh || s * 2, w1 = o.w1 || 230, w2 = o.w2 || 250, W = w1 + w2;
    let out = box(x, y, W, 40 + rows.length * lh + 8, 'k', { fo: 0.04 }) +
      t(x + 14, y + 26, 'logic', { s: 13, c: 'm', w: 800 }) + t(x + w1 + 14, y + 26, 'λP', { s: 13, c: 't', w: 800 }) +
      line(x + w1, y + 10, x + w1, y + 40 + rows.length * lh, 'k', { sw: 1.4 });
    rows.forEach(([l, r, q = {}], i) => {
      const yy = n1(y + 40 + i * lh + lh * 0.62);
      const el = (i ? line(x + 8, n1(y + 40 + i * lh), x + W - 8, n1(y + 40 + i * lh), 'k', { sw: 1 }) : '') +
        (/^\(/.test(l) || q.sans ? t(x + 14, yy, l, { s: s - 1, c: 'm', w: 600 }) : logic(x + 14, yy, l, { s })) +
        (/^\(/.test(r) ? t(x + w1 + 14, yy, r, { s: s - 1, c: q.rc || 'i', w: 700 }) : term(x + w1 + 14, yy, r, { s, wires: false, ...(q.to || {}) }));
      out += q.f != null ? frag(q.f, el) : el;
    });
    return out;
  }
  dict.h = (n, o = {}) => 48 + n * (o.lh || (o.s || 15) * 2);

  // the Dependent Plug: a function card (name on it), an input socket on the left holding a value,
  // and an output socket on the right whose label is wired (coral) to the input. o: fn, v (value), out (output label),
  // vi (glyph index in out that receives the value), bad (fixed arrow output that can't say it: red ?), s
  function dplug(x, y, o = {}) {
    const r = s0 => s0 * 0.9, s = o.s || 18, fw = Math.max(110, [...o.fn].length * s * 0.6 + 30) + r(s);
    let out = `<rect x="${x}" y="${n1(y - s * 1.1)}" width="${n1(fw)}" height="${n1(s * 2.2)}" rx="10" fill="#211d30" stroke="${P.t}" stroke-width="2"/>` +
      term(n1(x + (fw + r(s)) / 2), n1(y + s * 0.36), o.fn, { s, a: 'middle', wires: false }) +
      `<circle cx="${x}" cy="${y}" r="${n1(r(s))}" fill="#16181d" stroke="${P.p}" stroke-width="1.8" stroke-dasharray="4 3"/>`;
    if (o.v != null) out += t(x, n1(y + s * 0.36), o.v, { a: 'middle', s, c: 'p', w: 700, m: 1 });
    const ox = n1(x + fw + 14);
    out += arr(n1(x + fw), y, ox + 26, y, o.bad ? 'r' : 't');
    if (o.out) {
      const bw = badge.w(o.out, s), bx = ox + 32;
      out += badge(bx, y, o.out, { s, a: 'start', c: o.bad ? 'r' : 't', fo: 0.14 });
      if (o.vi != null && !o.bad) {
        const gx = n1(bx + s * 0.65 + (o.vi + 0.5) * s * 0.6), by = n1(y + s * 0.85);
        out += `<path class="dwire" d="M${x} ${n1(y + r(s))} C${x} ${n1(by + 48)} ${gx} ${n1(by + 48)} ${gx} ${by}" fill="none" stroke="${P.c}" stroke-width="2" stroke-dasharray="5 4"/>`;
      }
      if (o.bad) out += t(n1(bx + bw / 2), n1(y + s * 2.3), o.bad, { a: 'middle', s: 13, c: 'r' });
    }
    return out;
  }

  // the countdown ring for a pause-and-try beat (amber), showing a number
  function ring(x, y, n = 3, o = {}) {
    const r = o.r || 28;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3a3f4a" stroke-width="5"/>` +
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${P.a}" stroke-width="5" stroke-dasharray="${n1(2 * Math.PI * r * 0.66)} 999" transform="rotate(-90 ${x} ${y})" stroke-linecap="round"/>` +
      t(x, n1(y + 9), String(n), { a: 'middle', s: 26, c: 'a', w: 800 }) + (o.l ? t(x, n1(y + r + 20), o.l, { a: 'middle', s: 13, c: 'a' }) : '');
  }

  G.SB_DRAW = { P, HUES, TYH, col, e, t, box, pill, code, arr, line, g, frag, fragOut, mach, you, stamp, card, idcard, check, strike,
    scan, term, spark, parse, layout, tree, sub, pieces, gear, ledger, diamond, snake, balloon, plot, note, lens, brace,
    SHAPES, shape, badge, plug, shelf, rule, dtree, flags, jtpl, trouble, droste, gauge, trio, sieve, star, tcard, slot, grid, checklist,
    dial, machine, tower, vcard, lamp, prop, logic, ndrule, dict, dplug, ring };
})(typeof window !== 'undefined' ? window : globalThis);
