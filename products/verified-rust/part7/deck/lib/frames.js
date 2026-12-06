/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 7)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code on screen is cut from the checked files in check/part7 (01_first_draft, 10_type_inv, 20b_generic_trigger and their variants). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, spark, ring, rs, tty, trust, z3, mode, col, n1, hl, e } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'in' },
    { id: 'S2', name: 'A tree, and the map it stands for', fam: 'sp' },
    { id: 'S3', name: 'Every operation, stated over the map', fam: 'sp' },
    { id: 'S4', name: 'Handing out a &mut: get_mut', fam: 'ex' },
    { id: 'S5', name: 'The predicate the client carries', fam: 'er' },
    { id: 'S6', name: 'Well-formedness moves into the type', fam: 'ok' },
    { id: 'S7', name: 'Changing an always-well-formed tree', fam: 'z' },
    { id: 'S8', name: 'Keys of any type', fam: 'pf' },
    { id: 'S9', name: 'Cloning', fam: 'ex' },
    { id: 'S10', name: 'References in a Vec', fam: 'a' },
    { id: 'S11', name: 'A resolution lemma for the tree', fam: 'pf' },
    { id: 'S12', name: 'Outro', fam: 'in' },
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
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const hd = (s, sub) => t(40, 50, s, { s: 24, w: 800 }) + (sub ? t(40 + s.length * 13.2 + 18, 50, sub, { s: 16, c: 'd' }) : '');
  const pause = (f, cue, cx = 500, cy = 470, o = {}) => frag(f, ring(930, 62, 4, { l: 'pause · 4 s' }) + t(cx, cy, cue, { a: 'middle', s: o.s || 22, c: 'a', w: 700 }));
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  const BG = '#111318';
  // code-card geometry (rs): baseline and centre of line i
  const LB = (y, i, s = 14) => n1(y + 9 + s + i * s * 1.5);
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  const CW = s => s * 0.6;
  // a highlight bar behind line i of a code card (drawn over it, translucent)
  const hlb = (x, y, lines, i, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [i], hc: c });
  // a strike through line i of a code card, from column c0 to c1
  const strike = (x, y, i, c0, c1, s = 14, c = 'r') => line(x + 16 + c0 * CW(s), LY(y, i, s), x + 16 + c1 * CW(s), LY(y, i, s), c, { sw: 2.5 });
  // a translucent box behind columns c0..c1 of line i (trigger terms, a highlighted variable)
  const span = (x, y, i, c0, c1, c = 'a', s = 14, fo = 0.28) => rect(x + 16 + c0 * CW(s) - 1, LY(y, i, s) - s * 0.72, (c1 - c0) * CW(s) + 2, s * 1.4, c, fo, { rx: 3 });
  // a mono line of text placed exactly where line i of a card would be (for lines that fade on their own)
  const cline = (x, y, i, s, txt, c, fs = 14) => `<text x="${n1(x + 16)}" y="${LB(y, i, fs)}" font-size="${fs}" class="mono" xml:space="preserve" fill="${col(c || 'i')}">${c ? e(txt) : hl(txt)}</text>`;
  // terminal sized to its rows
  const R = s => [[s, 'r']], DM = s => [[s, 'd']], GN = s => [[s, 'g']];
  const ttyH = (n, s = 14) => n1(30 + n * s * 1.45 + 10);
  const term = (x, y, w, rows, o = {}) => tty(x, y, w, ttyH(rows.length, o.s || 14), rows, { s: o.s || 14, f: o.f });

  // a tree node: a blue box with its key (and optionally its value, to the right of a divider)
  const NH = 36;
  const nd = (x, y, k, o = {}) => {
    const w = o.v != null ? (o.w || 104) : (o.w || 54), c = o.c || 'ex';
    let s = box(x - w / 2, y - NH / 2, w, NH, c, { fo: o.fo != null ? o.fo : 0.16, dash: o.dash, rx: 8, op: o.op });
    if (o.v != null) {
      s += line(x - w / 2 + 44, y - NH / 2 + 4, x - w / 2 + 44, y + NH / 2 - 4, c, { sw: 1.5, op: 0.6 }) +
        t(x - w / 2 + 22, y + 6, String(k), { a: 'middle', s: 16, w: 700, m: 1, c: o.kc || 'i' }) +
        t(x - w / 2 + 44 + (w - 44) / 2, y + 5, String(o.v), { a: 'middle', s: o.vs || 14, m: 1, c: o.vc || 'p' });
    } else s += t(x, y + 6, String(k), { a: 'middle', s: o.s || 17, w: 700, m: 1, c: o.kc || 'i' });
    return s;
  };
  const ed = (a, b, c = 'ex', o = {}) => arr(a[0], a[1] + NH / 2, b[0], b[1] - NH / 2, c, { sw: 2, h: 9, dash: o.dash, op: o.op });
  // the running example's tree shape (50, 30, 70, 40, 35), as offsets from the root
  const SHAPE = { 50: [0, 0], 30: [-110, 70], 70: [110, 70], 40: [-50, 140], 35: [-85, 210] };
  const place = (cx, y0, sh = SHAPE, kx = 1, ky = 1) => { const P = {}; for (const k in sh) P[k] = [cx + sh[k][0] * kx, y0 + sh[k][1] * ky]; return P; };
  const tree = (P, E, o = {}) => E.map(([a, b]) => ed(P[a], P[b], (o.ec || {})[b] || 'ex', { dash: (o.ed || {})[b] })).join('') +
    Object.keys(P).map(k => nd(P[k][0], P[k][1], k, { ...(o.all || {}), ...((o.no || {})[k] || {}) })).join('');
  const E5 = [[50, 30], [50, 70], [30, 40], [40, 35]];

  // a lilac Map table; rows [key, value, { c, vc, x: struck, hl: colour, l: label, lc, f: frag step, o: fade-out step }]
  const mapT = (x, y, rows, o = {}) => {
    const w = o.w || 190, rh = 27, h = mapT.h(rows.length);
    let s = (o.title ? t(x, y - 9, o.title, { s: 14, c: 'sp', m: 1, w: 600 }) : '') + box(x, y, w, h, 'sp', { fo: 0.07, rx: 8 }) +
      t(x + 14, y + 20, 'key', { s: 13, c: 'd' }) + t(x + w * 0.52, y + 20, 'value', { s: 13, c: 'd' }) + line(x + 8, y + 28, x + w - 8, y + 28, 'sp', { sw: 1, op: 0.5 });
    rows.forEach(([k, v, ro = {}], i) => {
      const yy = y + 28 + (i + 1) * rh - 8, c = ro.c || 'i';
      let row = (ro.hl ? rect(x + 5, yy - 19, w - 10, 25, ro.hl, 0.2, { rx: 4 }) : '') +
        t(x + 14, yy, String(k), { s: 15, m: 1, c, w: 600 }) + t(x + w * 0.52 - 20, yy, '⇒', { s: 15, c: 'd' }) + t(x + w * 0.52, yy, String(v), { s: 15, m: 1, c: ro.vc || c });
      if (ro.x) row += line(x + 10, yy - 5, x + w - 10, yy - 5, 'r', { sw: 2.5 });
      if (ro.l) row += t(x + w + 10, yy, ro.l, { s: 14, c: ro.lc || 'd', w: 600 });
      if (ro.o) row = fragOut(ro.o, row);
      if (ro.f) row = frag(ro.f, row);
      s += row;
    });
    return s;
  };
  mapT.h = n => 28 + n * 27 + 8;
  // the @ wire between the tree and its map
  const wire = (x1, y1, x2, y2) => line(x1, y1, x2, y2, 'sp', { sw: 2, dash: 1 }) +
    `<circle cx="${n1((x1 + x2) / 2)}" cy="${n1((y1 + y2) / 2)}" r="14" fill="#1b1f27" stroke="${col('sp')}" stroke-width="2"/>` + t((x1 + x2) / 2, (y1 + y2) / 2 + 5, '@', { a: 'middle', s: 16, c: 'sp', w: 700, m: 1 });
  // panel labels for the split screen
  const tlab = (x, y, a = 'start') => t(x, y, 'TREE · what runs', { s: 13, c: 'ex', w: 700, a });
  const mlab = (x, y, a = 'start') => t(x, y, 'MAP · what the specs talk about', { s: 13, c: 'sp', w: 700, a });
  // a sealed (or open) envelope: the final value of a &mut
  const env = (x, y, o = {}) => {
    const w = o.w || 34, h = o.h || 22, c = col(o.c || 'sp');
    const fl = o.open ? `M${n1(x - w / 2)} ${n1(y - h / 2)} L${x} ${n1(y - h / 2 - h * 0.55)} L${n1(x + w / 2)} ${n1(y - h / 2)}` : `M${n1(x - w / 2)} ${n1(y - h / 2)} L${x} ${n1(y + 2)} L${n1(x + w / 2)} ${n1(y - h / 2)}`;
    return `<rect x="${n1(x - w / 2)}" y="${n1(y - h / 2)}" width="${w}" height="${h}" rx="3" fill="#1b1f27" stroke="${c}" stroke-width="2"/><path d="${fl}" fill="none" stroke="${c}" stroke-width="2"/>` +
      (o.l ? t(x + (o.lx || 0), y + h / 2 + 17, o.l, { a: o.la || 'middle', s: 13, c: o.lc || o.c || 'sp', m: 1 }) : '');
  };
  // the type invariant's seal
  const seal = (x, y, o = {}) => {
    const c = o.c || 'g', r = o.r || 20;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(c)}" fill-opacity=".16" stroke="${col(c)}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="${r - 5}" fill="none" stroke="${col(c)}" stroke-width="1.2" stroke-dasharray="2 3"/>` +
      t(x, y + 5, o.l || 'wf', { a: 'middle', s: 14, c, w: 800, m: 1 }) +
      (o.crack ? path(`M${x - 3} ${y - r - 5} L${x + 4} ${y - 6} L${x - 4} ${y + 5} L${x + 5} ${y + r + 5}`, 'r', { sw: 3 }) : '');
  };
  // a contract card (kit style) whose rows may be grey ('d|'), fade in ('+N') or fade out ('-N')
  const ccard = (x, y, sig, req, ens, o = {}) => {
    const fs = o.s || 14, lh = fs * 1.5, w = o.w || 440;
    let out = box(x, y, w, ccard.h(req.length, ens.length, fs), 'sp', { fo: 0.06, rx: 10 }) + rect(x, y, w, lh + 12, 'ex', 0.14, { rx: 10 }) +
      `<text x="${x + 14}" y="${n1(y + 6 + fs)}" font-size="${fs}" class="mono" xml:space="preserve" fill="${col('i')}">${hl(sig)}</text>`;
    let yy = y + lh + 12;
    const block = (kw, rows) => {
      if (!rows.length) return;
      out += t(x + 14, n1(yy + fs + 4), kw, { s: Math.max(13, fs - 1), c: 'pf', w: 700, m: 1 });
      rows.forEach((r0, i) => {
        let r = r0, fi = 0, fo = 0, c = 'sp';
        let m;
        while ((m = /^([+-])(\d+)/.exec(r))) { if (m[1] === '+') fi = +m[2]; else fo = +m[2]; r = r.slice(m[0].length); }
        if ((m = /^([a-z]{1,2})\|/.exec(r))) { c = m[1]; r = r.slice(m[0].length); }
        let row = `<text x="${x + 30}" y="${n1(yy + 4 + fs + (i + 1) * lh)}" font-size="${fs}" class="mono" xml:space="preserve" fill="${col(c)}">${e(r)}</text>`;
        if (fo) row = fragOut(fo, row);
        if (fi) row = frag(fi, row);
        out += row;
      });
      yy += (rows.length + 1) * lh + 4;
    };
    block('requires', req); block('ensures', ens);
    return out;
  };
  ccard.h = (nr, ne, s = 14) => { const lh = s * 1.5; return n1(lh + 12 + (nr ? (nr + 1) * lh + 4 : 0) + (ne ? (ne + 1) * lh + 4 : 0) + 10); };
  // centre y of a contract-card row: kind 'r' (requires) or 'e' (ensures), row i
  ccard.ry = (y, nr, kind, i, s = 14) => { const lh = s * 1.5; const y0 = y + lh + 12 + (kind === 'e' && nr ? (nr + 1) * lh + 4 : 0); return n1(y0 + 4 + s + (i + 1) * lh - s * 0.35); };
  // a little function card in a client's call graph
  const fcard = (x, y, name, o = {}) => box(x, y, o.w || 200, o.h || 56, 'ex', { fo: 0.08, rx: 8 }) + t(x + 12, y + 22, name, { s: 14, m: 1, c: 'i' }) +
    (o.req ? (o.rf ? frag(o.rf, '') : '') + (o.ro ? fragOut(o.ro, t(x + 12, y + 44, o.req, { s: 13, m: 1, c: 'd' })) : t(x + 12, y + 44, o.req, { s: 13, m: 1, c: 'd' })) : '');

  /* ---------------- shared code ---------------- */
  const WF = ['spec fn well_formed(self) -> bool', '    decreases self,', '{',
    '    &&& (forall |elem| Node::<V>::optional_as_map(self.left).dom().contains(elem) ==> elem < self.key)',
    '    &&& (forall |elem| Node::<V>::optional_as_map(self.right).dom().contains(elem) ==> elem > self.key)',
    '    &&& (match self.left { Some(left_node) => left_node.well_formed(), None => true })',
    '    &&& (match self.right { Some(right_node) => right_node.well_formed(), None => true })', '}'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'Two tests pass', b: '7.1',
    tech: 'Left: a plain Rust code card, TreeMap with new/insert/delete/get (bodies elided). Step 1: two green test rows, and a terminal printing "tests pass" (the real output of 00_plain_bst_bug, rustc -O). Step 2: on the right the tree draws itself for 50, 30, 70, 40, 35. Step 3: delete(50): the tree fades and redraws with 40 at the root (gold outline: it climbed), 35 falls off the bottom as a red dashed ghost; the terminal prints "get(35) after delete(50): None". Step 4: caption.',
    mo: ['A plain Rust search tree.', 'Two tests pass.', 'A third tree: 50, 30, 70, 40, 35.', 'delete(50): 40 climbs up, 35 falls off.', 'Neither test built this case.'],
    vo: "Here's a search tree in plain Rust: a map from u64 keys to values, with insert, delete and get. {s1} It has two tests, and both pass, including a delete of a node with two children. {s2} Now build a different tree: fifty, thirty, seventy, forty, thirty-five. {s3} Delete fifty. Forty, the largest key on its left, climbs up, and thirty-five quietly falls off. Ask for thirty-five: None. {s4} The bug needs a key whose predecessor has a left child, and neither test built one.",
    why: 'A bug that tests miss, in the data structure the whole video builds.',
    svg: () => {
      const code = ['// plain Rust: a search tree with u64 keys', 'pub struct TreeMap<V> { root: Option<Box<Node<V>>> }', '', 'impl<V> TreeMap<V> {',
        '    pub fn new() -> Self { … }', '    pub fn insert(&mut self, key: u64, value: V) { … }', '    pub fn delete(&mut self, key: u64) { … }', '    pub fn get(&self, key: u64) -> Option<&V> { … }', '}'];
      const P = place(790, 150), Q = { 40: [790, 150], 30: [680, 220], 70: [900, 220] };
      return hd('Two tests pass') + rs(40, 78, code, { s: 15 }) +
        frag(1, box(40, 314, 518, 72, 'g', { fo: 0.06 }) + check(62, 343) + t(82, 343, 'insert 17, 18, 17 · delete 17 · get 17, 18', { s: 15, m: 1 }) +
          check(62, 372) + t(82, 372, 'insert 50, 30, 70 · delete 50 · get each', { s: 15, m: 1 }) +
          term(40, 400, 518, ['$ rustc -O bst.rs && ./bst', GN('tests pass'), R('get(35) after delete(50): None')], { f: [0, 0, 3] })) +
        frag(2, fragOut(3, tree(P, E5) + t(790, 112, 'insert 50, 30, 70, 40, 35', { a: 'middle', s: 15, m: 1, c: 'd' }))) +
        frag(3, t(790, 112, 'delete(50)', { a: 'middle', s: 16, m: 1, c: 'a', w: 700 }) + tree(Q, [[40, 30], [40, 70]], { no: { 40: { c: 'a' } } }) +
          arr(760, 300, 760, 170, 'a', { sw: 2, dash: 1 }) + t(700, 330, '40 climbs up', { s: 14, c: 'a', a: 'middle' }) +
          nd(720, 420, 35, { c: 'r', dash: 1, fo: 0.05, kc: 'r' }) + arr(720, 360, 720, 396, 'r', { sw: 2, dash: 1 }) + t(760, 426, '35 falls off', { s: 15, c: 'r', w: 700 })) +
        frag(4, t(500, 530, 'The bug needs a key whose predecessor has a left child. Neither test built one.', { a: 'middle', s: 17, w: 600 }));
    } });

  add({ s: 0, ti: 'Verus checks every key', b: '7.1',
    tech: 'Top: the helper delete_rightmost from 01_first_draft with the one-line bug of 06 (*node = None, was *node = boxed_node.left), mode gutter. Step 1: Z3 box, red "failed this postcondition" beside the =~= ensures, "at this exit" beside the return, results line 19 verified, 1 errors (06). Step 2: split screen below: tree after delete(50) (40, 30, 70) with a red dashed ghost where 35 should be; the @ wire; the promised map {30, 35, 40, 70} with 35 struck red, "not in the tree". Step 3: caption. Step 4: title band over everything: A Tree That Is a Map · Verified Rust · video 7 of 9.',
    mo: ['The same code in Verus, with its contract.', 'Postcondition not satisfied.', 'The promised map still holds 35. The tree doesn’t.', 'Verus checked a promise about every key.', 'Title: A Tree That Is a Map.'],
    vo: "Now the same code in Verus, with contracts. This helper pops the largest key out of a subtree, and promises the map afterwards is the map before, minus that key. {s1} Verus rejects it. Postcondition not satisfied, at the return. {s2} The promised map on the right still holds thirty-five. The tree on the left doesn't. {s3} Verus never tried that input. It checked a promise about every key, and thirty-five is a key. {s4} This video builds one verified search tree that behaves as a map, then rebuilds it three times: with its rules locked inside the type, with keys of any type, and holding mutable references.",
    why: 'The same bug caught without the bad input, and the split screen (tree | map) that carries the whole video.',
    svg: () => {
      const code = ['fn delete_rightmost(node: &mut Option<Box<Node<V>>>) -> (popped: (u64, V))', '    ensures', '        Node::<V>::optional_as_map(*final(node))',
        '            =~= Node::<V>::optional_as_map(*old(node)).remove(popped.0),', '        …', '{', '    let mut boxed_node = node.take().unwrap();', '    if boxed_node.right.is_none() {',
        '        *node = None;   // the bug; was: *node = boxed_node.left;', '        …', '        return (boxed_node.key, boxed_node.value);'];
      const Y = 70, P = { 40: [200, 380], 30: [112, 440], 70: [288, 440] };
      return hd('Verus checks every key') + rs(30, Y, code, { s: 14, gut: 'essssexxeee' }) + hlb(30, Y, code, 8, 'r') +
        frag(1, hlb(30, Y, code, 2, 'r') + hlb(30, Y, code, 3, 'r') + t(712, LY(Y, 2) + 5, '← failed this', { s: 14, c: 'r', w: 700 }) + t(728, LY(Y, 3) + 5, 'postcondition', { s: 14, c: 'r', w: 700 }) +
          t(712, LY(Y, 10) + 5, '← at this exit', { s: 14, c: 'r', w: 700 }) + z3(770, 170, { w: 110, h: 64, ls: 24 }) + cross(825, 258, 'r', 24) + t(825, 282, '19 verified, 1 errors', { a: 'middle', s: 14, m: 1, c: 'r' })) +
        frag(2, line(30, 332, 970, 332, 'k', { sw: 1 }) + tlab(40, 356) + mlab(560, 356) + tree(P, [[40, 30], [40, 70]]) +
          nd(152, 500, 35, { c: 'r', dash: 1, fo: 0.04, kc: 'r' }) + ed(P[30], [152, 500], 'r', { dash: 1 }) + t(186, 506, 'missing', { s: 14, c: 'r' }) +
          wire(340, 440, 550, 440) + mapT(560, 372, [[30, 30], [35, 35, { x: 1, c: 'r', l: 'not in the tree', lc: 'r' }], [40, 40], [70, 70]], { w: 180 })) +
        frag(3, t(500, 548, 'Verus never ran this input. It checked a promise about every key, and 35 is a key.', { a: 'middle', s: 17, w: 600 })) +
        frag(4, rect(0, 196, 1000, 160, BG, 0.95) + t(500, 276, 'A Tree That Is a Map', { a: 'middle', s: 56, w: 800 }) + t(500, 318, 'Verified Rust · video 7 of 9', { a: 'middle', s: 19, c: 'd' }));
    } });

  /* ============ S1 · What to carry in ============ */
  add({ s: 1, ti: 'What to carry in', b: '7.2',
    tech: 'Four tiles in a 2 × 2 grid, built in turn. 1 Contracts: the TreeMap::insert card from 01_first_draft (requires on top, ensures below). 2 Three modes: spec / proof / exec pills with a phrase each, "ghost: checked, then erased". 3 Map and views: a lilac table {17 ⇒ true, 18 ⇒ false}, four operation chips, and a Vec with its shadow v@. 4 &mut has two moments: a timeline old(x) → final(x), a sealed envelope at the end, and the get_mut line where the final value lands.',
    mo: ['Four ideas to carry in.', 'Contracts.', 'Three modes.', 'Maps and views.', '&mut has two moments.'],
    vo: "Four ideas carry the rest of this video. {s1} Contracts. Requires is what callers must promise; ensures is what the function promises back. A caller sees the card, never the body. {s2} Three modes of code. Spec says what's true, proof says why, and exec does the work. Spec and proof are ghost code: checked, then erased. {s3} Maps and views. A Map is a mathematical table, with a domain, lookup, insert and remove, and specs describe data through its view, written with an at sign. {s4} And a mutable reference has two moments: old, the value going in, and final, the value at the end. A function that hands one out can't know what will be written through it, so it promises where that final value lands.",
    why: 'A refresher, so the video stands on its own.',
    svg: () => {
      const tile = (x, y, n, title, f, inner) => frag(f, box(x, y, 450, 212, 'k', { fo: 0.03, rx: 12 }) + t(x + 18, y + 28, `${n}  ${title}`, { s: 18, w: 800 }) + inner);
      return hd('What to carry in') +
        tile(40, 112, 1, 'Contracts', 1, cap(200, 140, 'a caller sees the card, never the body', { s: 14 }) +
          ccard(54, 150, 'pub fn insert(&mut self, key: u64, value: V)', ['old(self).well_formed(),'], ['final(self).well_formed(),', 'final(self)@ == old(self)@.insert(key, value),'], { w: 424 })) +
        tile(510, 112, 2, 'Three modes', 2, mode(530, 160, 'spec', { w: 78 }) + t(624, 178, 'what is true', { s: 16 }) +
          mode(530, 200, 'proof', { w: 78 }) + t(624, 218, 'why it is true', { s: 16 }) + mode(530, 240, 'exec', { w: 78 }) + t(624, 258, 'does the work', { s: 16 }) +
          t(530, 302, 'spec and proof are ghost: checked, then erased', { s: 15, c: 'd' })) +
        tile(40, 336, 3, 'Map and views', 3, mapT(58, 396, [[17, 'true'], [18, 'false']], { w: 170, title: 'Map<u64, bool>' }) +
          pill(250, 384, '.dom()', 'sp', { m: 1 }) + pill(350, 384, 'm[k]', 'sp', { m: 1 }) + pill(250, 420, '.insert(k, v)', 'sp', { m: 1 }) + pill(250, 456, '.remove(k)', 'sp', { m: 1 }) +
          box(58, 500, 120, 30, 'ex', { fo: 0.12, l: 'v: Vec', ls: 14, lm: 1 }) + arr(184, 515, 222, 515, 'sp', { sw: 2 }) + box(228, 500, 120, 30, 'sp', { fo: 0.06, dash: 1, l: 'v@: Seq', ls: 14, lm: 1 }) + cap(362, 520, 'its view', { s: 14 })) +
        tile(510, 336, 4, '&mut has two moments', 4, line(540, 392, 900, 392, 'd', { sw: 2 }) +
          `<circle cx="560" cy="392" r="6" fill="${col('ex')}"/>` + t(560, 420, 'old(x)', { a: 'middle', s: 15, m: 1, c: 'ex' }) + cap(560, 440, 'going in', { a: 'middle', s: 14 }) +
          env(880, 392) + t(880, 425, 'final(x)', { a: 'middle', s: 15, m: 1, c: 'sp' }) + cap(880, 445, 'at the end', { a: 'middle', s: 14 }) +
          rs(530, 460, ['final(self).as_map()', '    == old(self)@.insert(key, *final(r))'], { s: 14 }) + cap(700, 386, 'written through', { a: 'middle', s: 14 }));
    } });

  /* ============ S2 · A tree, and the map it stands for ============ */
  add({ s: 2, ti: 'The shape', b: '7.3',
    tech: 'Left: Node and TreeMap from 01_first_draft (exec gutter). Step 1: on the right, a TreeMap box with an arrow from root to node 50, and the tree 50, 30, 70, 40, 35 drawn with key | value nodes and Box arrows. Step 2: Node greyed with "private", the pub line on TreeMap highlighted gold, "the only name clients see". Step 3: caption.',
    mo: ['Every node: a key, a value, two optional children.', 'A tree is an optional root.', 'Only TreeMap is pub.', 'No leaves, no special cases.'],
    vo: "Here's the data. Every node holds one key, one value, and two optional children. There are no separate leaves. {s1} A tree is just an optional root, so an empty tree has no root at all. {s2} Only TreeMap is public. The root field and the whole Node type are implementation details. {s3} No special cases. To verify it, Verus needs two things the code doesn't say: what the tree means, and what makes it a search tree.",
    why: 'The structs, and the picture of the tree used from here on.',
    svg: () => {
      const code = ['struct Node<V> {', '    key: u64,', '    value: V,', '    left: Option<Box<Node<V>>>,', '    right: Option<Box<Node<V>>>,', '}', '', 'pub struct TreeMap<V> {', '    root: Option<Box<Node<V>>>,', '}'];
      const P = { 50: [790, 200], 30: [670, 270], 70: [905, 270], 40: [735, 345], 35: [690, 420] };
      const V = { 50: '50', 30: '30', 70: '70', 40: '40', 35: '35' };
      const sh = Object.fromEntries(Object.keys(P).map(k => [k, { v: V[k], w: 90 }]));
      return hd('The shape') + rs(40, 90, code, { s: 15, gut: 'eeeeee eeee' }) +
        frag(1, box(735, 118, 110, 34, 'ex', { fo: 0.1, l: 'TreeMap', ls: 15, lm: 1 }) + arr(790, 152, 790, 178, 'ex', { sw: 2 }) + cap(855, 140, 'root', { s: 14 }) +
          E5.map(([a, b]) => ed(P[a], P[b])).join('') + Object.keys(P).map(k => nd(P[k][0], P[k][1], k, sh[k])).join('') +
          cap(560, 470, 'each node: key | value, then Box arrows to its children', { s: 14 })) +
        frag(2, rect(42, 92, 316, 146, BG, 0.45, { rx: 8 }) + t(372, 120, 'private:', { s: 15, c: 'd', w: 700 }) + t(372, 142, 'an implementation detail', { s: 14, c: 'd' }) +
          hlb(40, 90, code, 7, 'a', 15) + t(372, LY(90, 7, 15) + 5, 'pub: the only name', { s: 15, c: 'a', w: 700 }) + t(372, LY(90, 7, 15) + 26, 'clients see', { s: 15, c: 'a', w: 700 })) +
        frag(3, box(40, 470, 480, 66, 'ex', { fo: 0.05 }) + t(60, 498, 'No leaves, no special cases: a node,', { s: 17, w: 600 }) + t(60, 522, 'two optional children, an optional root.', { s: 17, w: 600 }));
    } });

  add({ s: 2, ti: 'The view: a tree is a map', b: '7.3',
    tech: 'Top: as_map from 01_first_draft (spec gutter). Bottom split: tree on the left; lilac key-set chips beside nodes build bottom-up. Step 1: the leaves {35}, {70}. Step 2: {35, 40}, then {30, 35, 40}: left ∪ right (right wins), then own row; a caption under the map. Step 3: the root chip {30, 35, 40, 50, 70}, the @ wire, and the full Map table on the right. Step 4: caption "pub closed spec fn as_map: clients may name it, never unfold it."',
    mo: ['The view: a Map, defined recursively.', 'A leaf: one row.', 'A parent: left, right laid over it, its own row.', 'The root: the whole tree as one map.', 'pub closed: clients may name it, never unfold it.'],
    vo: "First, what the tree means. Its view is a Map from u64 keys to values, defined recursively. {s1} A leaf's map has one row: its own key and value. {s2} A parent takes its left child's map, lays its right child's map over it, and adds its own row. {s3} At the root, the whole tree becomes one map: thirty, thirty-five, forty, fifty and seventy. A View implementation lets anyone write it with an at sign. {s4} The function is public but closed: clients may name it, never unfold it. From here on, every promise this tree makes is a sentence about the table on the right.",
    why: 'The abstraction function: every later contract is written against this map.',
    svg: () => {
      const code = ['spec fn as_map(self) -> Map<u64, V>', '    decreases self,', '{', '    Node::<V>::optional_as_map(self.left)', '      .union_prefer_right(Node::<V>::optional_as_map(self.right))', '      .insert(self.key, self.value)', '}'];
      const P = place(250, 300, SHAPE, 1, 0.92);
      const ch = (x, y, s, f, c = 'sp') => frag(f, pill(x, y, s, c, { m: 1, s: 14, h: 26, fo: 0.12 }));
      return hd('The view: a tree is a map') + rs(40, 72, code, { s: 14, gut: 'sssssss' }) +
        line(30, 252, 970, 252, 'k', { sw: 1 }) + tlab(40, 276) + mlab(600, 276) + tree(P, E5) +
        ch(P[35][0] + 34, P[35][1] - 13, '{35}', 1) + ch(P[70][0] - 30, P[70][1] + 24, '{70}', 1) +
        ch(P[40][0] + 34, P[40][1] - 13, '{35, 40}', 2) + ch(40, P[30][1] + 28, '{30, 35, 40}', 2) +
        frag(2, cap(600, 500, 'a node’s map: left ∪ right (right wins),', { s: 14 }) + cap(600, 520, 'then its own row', { s: 14 })) +
        ch(P[50][0] + 34, P[50][1] - 13, '{30, 35, 40, 50, 70}', 3, 'sp') +
        frag(3, wire(480, 300, 594, 300) + mapT(600, 302, [[30, 30], [35, 35], [40, 40], [50, 50], [70, 70]], { w: 190 }) + t(800, 330, 'tree_map@', { s: 15, m: 1, c: 'sp', w: 700 }) + cap(800, 352, 'Map<u64, V>', { s: 14, m: 1 })) +
        frag(4, box(640, 92, 320, 136, 'sp', { fo: 0.06 }) + t(656, 120, 'pub closed spec fn as_map', { s: 15, m: 1, c: 'sp', w: 700 }) +
          t(656, 148, 'clients may name it,', { s: 16 }) + t(656, 170, 'never unfold it', { s: 16 }) + cap(656, 206, 'every promise: a sentence about the map', { s: 14 }));
    } });

  add({ s: 2, ti: 'The rule: a search tree', b: '7.3',
    tech: 'Top: Node::well_formed from 01_first_draft, the two match rows each on one line (a_wf_oneline.rs: 20 verified). Bottom left: the tree with its root\'s left subtree tinted green "< 50" and right subtree "> 50" (step 1). Step 2: a broken tree 5 → left 7; the 7 outlined red, the first forall row lit red. Step 3: caption.',
    mo: ['Well-formed: smaller keys left, larger right, all the way down.', 'At every node.', 'A broken tree: 7 left of 5.', 'View: what it means. Well-formedness: it’s a search tree.'],
    vo: "Second, what makes it a search tree. Well-formedness says every key in a node's left subtree is less than the node's key, every key in its right subtree is greater, and both subtrees are well-formed too. {s1} At the root, everything on the left is under fifty, everything on the right is over fifty, and the same holds at every node below. {s2} Here's a tree that breaks it: five at the root, with seven on its left. The first row fails. {s3} So the view says what the tree means, and well-formedness says it's a search tree. An empty tree is always well-formed.",
    why: 'The invariant the proofs maintain and the clients must carry (for now).',
    svg: () => {
      const Y = 112, P = place(240, 344, SHAPE, 1, 0.75);
      return hd('The rule: a search tree') + rs(30, Y, WF, { s: 14, gut: 'ssssssss' }) +
        tree(P, E5) +
        frag(1, rect(96, 372, 128, 154, 'g', 0.08, { rx: 14, sw: 1.5, dash: 1 }) + t(46, 440, '< 50', { s: 16, c: 'g', w: 700 }) +
          rect(316, 374, 68, 56, 'g', 0.08, { rx: 14, sw: 1.5, dash: 1 }) + t(394, 408, '> 50', { s: 16, c: 'g', w: 700 }) + cap(270, 548, 'and the same at every node below', { a: 'middle', s: 14 })) +
        frag(2, hlb(30, Y, WF, 3, 'r') + nd(720, 370, 5) + nd(650, 440, 7, { c: 'r', kc: 'r' }) + ed([720, 370], [650, 440], 'r') +
          t(700, 500, '7 is on the left of 5, but 7 < 5 is false', { s: 15, c: 'r', a: 'middle' }) + cross(780, 446, 'r', 30)) +
        frag(3, t(840, 400, 'view:', { s: 15, c: 'sp', w: 700 }) + t(840, 420, 'what it means', { s: 15 }) +
          t(840, 450, 'well-formed:', { s: 15, c: 'g', w: 700 }) + t(840, 470, 'it’s a search tree', { s: 15 }));
    } });

  /* ============ S3 · Every operation, stated over the map ============ */
  add({ s: 3, ti: 'Contracts on the map side', b: '7.4',
    tech: 'Left: three contract cards from 01_first_draft (new, insert, delete): grey well_formed pair, one lilac line of map algebra each. Right: split screen tree (50, 30, 70) above, the map below, @ wire between. Step 1: insert(40, v): node 40 appears under 30 (green outline), row 40 slides in, insert\'s map line glows gold. Step 2: delete(70): node 70 fades to a dashed ghost, row 70 struck, delete\'s map line glows. Step 3: caption.',
    mo: ['Every contract is written on the map side.', 'insert(40, v): a node, a row, .insert(key, value).', 'delete(70): the node, the row, .remove(key).', 'Nothing on the card mentions a node.'],
    vo: "Every operation's contract is written on the map side. New returns a well-formed tree whose view is the empty map. Insert and delete require a well-formed tree and keep it well-formed: that's the grey pair. Then one line of map algebra each. {s1} Insert forty, and on the left a node appears under thirty. On the right, the table gains a row: exactly what dot insert says. {s2} Delete seventy, and the node goes, the row goes, and dot remove says so. {s3} Each contract is one operation on a map. Nothing on the card mentions a node.",
    why: 'The interface in one picture: contracts on the right-hand side only.',
    svg: () => {
      const y1 = 74, y2 = 196, y3 = 364;
      const P = { 50: [700, 130], 30: [610, 195], 70: [790, 195], 40: [660, 262] };
      return hd('Contracts on the map side') +
        ccard(30, y1, 'pub fn new() -> (tree_map: Self)', [], ['d|tree_map.well_formed(),', 'tree_map@ == Map::<u64, V>::empty(),'], { w: 450 }) +
        ccard(30, y2, 'pub fn insert(&mut self, key: u64, value: V)', ['d|old(self).well_formed(),'], ['d|final(self).well_formed(),', 'final(self)@ == old(self)@.insert(key, value),'], { w: 450 }) +
        ccard(30, y3, 'pub fn delete(&mut self, key: u64)', ['d|old(self).well_formed(),'], ['d|final(self).well_formed(),', 'final(self)@ == old(self)@.remove(key),'], { w: 450 }) +
        tlab(520, 100) + ed(P[50], P[30]) + nd(...P[50], 50) + nd(...P[30], 30) + fragOut(2, ed(P[50], P[70]) + nd(...P[70], 70)) +
        frag(2, nd(...P[70], 70, { c: 'd', dash: 1, fo: 0.02, kc: 'd' })) +
        frag(1, ed(P[30], P[40], 'g') + nd(...P[40], 40, { c: 'g' }) + rect(36, ccard.ry(y2, 1, 'e', 1) - 12, 438, 24, 'a', 0.2, { rx: 4 }) + t(840, 262, 'insert(40, v)', { s: 15, m: 1, c: 'a', w: 700 })) +
        frag(2, rect(36, ccard.ry(y3, 1, 'e', 1) - 12, 438, 24, 'a', 0.2, { rx: 4 }) + t(840, 200, 'delete(70)', { s: 15, m: 1, c: 'a', w: 700 })) +
        wire(700, 284, 700, 318) + mlab(605, 338) +
        mapT(605, 348, [[30, '…'], [40, 'v', { f: 1, hl: 'g', c: 'g' }], [50, '…'], [70, '…']], { w: 190 }) + frag(2, line(615, 348 + 28 + 4 * 27 - 13, 785, 348 + 28 + 4 * 27 - 13, 'r', { sw: 2.5 })) +
        frag(3, t(520, 516, 'Each contract is one operation on a map.', { s: 18, w: 700 }) + t(520, 542, 'Nothing on the card mentions a node.', { s: 17, c: 'sp' }));
    } });

  add({ s: 3, ti: 'The proof is a hint', b: '7.4',
    tech: 'Left: Node::insert from 01_first_draft, its three teal asserts (one per branch). Step 1: the asserts struck red; a terminal with the cut-down error of 02 (postcondition not satisfied, failed this postcondition under =~= … insert(key, value), 19 verified, 1 errors). Step 2: strikes fade; right column: a node, its left and right subtrees, "map = left ∪ right, then own row"; if key were also on the right, the right wins; a gold arrow from well_formed\'s rows: right keys > self.key, key < self.key, so key is not on the right. Step 3: the error fades, a green results line, caption.',
    mo: ['Three one-line hints, one per branch.', 'Delete them: postcondition not satisfied.', 'Why: the key can’t also be on the right.', 'Back in: verified.'],
    vo: "How does insert prove that? With three one-line hints, one per branch, each saying which subtree the key can not be in. {s1} Delete them, and Verus can't prove insert's postcondition. {s2} Here's why. A node's map is its left and right maps combined, the right winning on a clash, then its own row. Insert on the left, and if the key were also on the right, the right side's old value would win, and the insert would seem not to happen. But well-formedness says every key on the right is bigger than this node's key, and this key is smaller. So it isn't there. {s3} With the hints back, it verifies. The solver could work it out; it just didn't know to look.",
    why: 'What a proof hint is: a fact the solver could find but would not look for.',
    svg: () => {
      const Y = 74;
      const code = ['fn insert(&mut self, key: u64, value: V)      // Node::insert', '{', '    if key == self.key {', '        self.value = value;',
        '        assert(!Node::<V>::optional_as_map(self.left).dom().contains(key));', '        assert(!Node::<V>::optional_as_map(self.right).dom().contains(key));',
        '    } else if key < self.key {', '        Self::insert_into_optional(&mut self.left, key, value);', '        assert(!Node::<V>::optional_as_map(self.right).dom().contains(key));',
        '    } else {', '        Self::insert_into_optional(&mut self.right, key, value);', '        assert(!Node::<V>::optional_as_map(self.left).dom().contains(key));', '    }', '}'];
      const err = [R('error: postcondition not satisfied'), '115 | final(self).as_map() =~= old(self).as_map().insert(key, value),', [['    | ' + '^'.repeat(62), 'r'], [' failed this postcondition', 'r']], 'verification results:: 19 verified, 1 errors'];
      return hd('The proof is a hint') + rs(30, Y, code, { s: 14, gut: 'eeeeppeepeepee' }) + [4, 5, 8, 11].map(i => hlb(30, Y, code, i, 'pf')).join('') +
        frag(1, fragOut(2, [4, 5, 8, 11].map(i => strike(30, Y, i, 8, 76)).join(''))) +
        frag(1, fragOut(2, term(30, 400, 830, err))) +
        frag(2, nd(840, 130, 'self') + `<path d="M800 220 L760 290 L840 290 Z" fill="${col('ex')}" fill-opacity=".1" stroke="${col('ex')}" stroke-width="2"/>` +
          `<path d="M880 220 L840 290 L920 290 Z" fill="${col('ex')}" fill-opacity=".1" stroke="${col('ex')}" stroke-width="2"/>` +
          arr(825, 148, 803, 218, 'ex', { sw: 2 }) + arr(855, 148, 877, 218, 'ex', { sw: 2 }) + t(800, 278, 'left', { a: 'middle', s: 14 }) + t(880, 278, 'right', { a: 'middle', s: 14 }) +
          t(800, 246, 'key', { a: 'middle', s: 14, m: 1, c: 'g', w: 700 }) + t(880, 246, 'key?', { a: 'middle', s: 14, m: 1, c: 'r', w: 700 }) +
          cap(740, 318, 'map = left ∪ right, then own row', { s: 14 }) + t(740, 342, 'if key were on the right,', { s: 14, c: 'r' }) + t(740, 362, 'its old value would win', { s: 14, c: 'r' }) +
          t(740, 392, 'well_formed:', { s: 14, c: 'a', w: 700 }) + t(740, 410, 'right keys > self.key', { s: 14, c: 'a' }) +
          t(740, 434, 'key < self.key, so', { s: 14, c: 'a', w: 700 }) + t(740, 454, 'key ∉ right', { s: 15, c: 'a', w: 700, m: 1 })) +
        frag(3, term(30, 420, 500, [GN('verification results:: 20 verified, 0 errors')]) + t(30, 540, 'One line tells the solver where to look.', { s: 17, c: 'g', w: 600 }));
    } });

  add({ s: 3, ti: 'Delete, three ways', b: '7.4',
    tech: 'Three mini-tree panels: no left child (right child moves up), no right child (left child moves up), two children (the largest key on the left, 40, climbs into the deleted node\'s place). Step 4: a lilac panel: delete_rightmost\'s five ensures lines as three captions (one row removed · it was there, with this value · it was the largest). Step 5: the one-line bug from the opening; the first caption goes red with "postcondition not satisfied" and 19 verified, 1 errors (06).',
    mo: ['Delete can reshape the tree.', 'No left child: the right child moves up.', 'No right child: the left child moves up.', 'Two children: the largest key on the left climbs.', 'The helper’s promise, in three parts.', 'The bug: the first promise fails.'],
    vo: "Delete is harder, because removing a node from the middle can reshape the tree. {s1} With no left child, the right child takes its place. {s2} With no right child, the left child moves up. {s3} With two children, a helper pops the largest key out of the left subtree, and that key and value move into the deleted node's place. Here, forty climbs. {s4} The helper's contract says three things, all about maps. One row is removed. The removed key was there, with this value. And it was the largest. {s5} Put back the one-line bug from the opening, and the first promise fails. Lose a subtree, and some key vanishes from the map. The contract says no key may.",
    why: 'Delete as three cases, and the opening bug as a broken map promise.',
    svg: () => {
      const pan = (x, n, title, f, inner) => frag(f, box(x, 114, 296, 176, 'k', { fo: 0.03, rx: 12 }) + t(x + 14, 138, `${n}  ${title}`, { s: 15, w: 700 }) + inner);
      const S = { w: 46 };
      const n = (x, y, k, o = {}) => nd(x, y, k, { ...S, ...o });
      return hd('Delete, three ways', 'delete(50)') +
        pan(40, 1, 'no left child', 1, n(90, 175, 50, { c: 'r' }) + ed([90, 175], [140, 240]) + n(140, 240, 70) + t(200, 215, '⇒', { s: 24, c: 'd', a: 'middle' }) + n(270, 210, 70, { c: 'g' })) +
        pan(352, 2, 'no right child', 2, n(452, 175, 50, { c: 'r' }) + ed([452, 175], [402, 240]) + n(402, 240, 30) + t(522, 215, '⇒', { s: 24, c: 'd', a: 'middle' }) + n(590, 210, 30, { c: 'g' })) +
        pan(664, 3, 'two children', 3, n(724, 168, 50, { c: 'r' }) + ed([724, 168], [694, 218]) + ed([724, 168], [754, 218]) + n(694, 218, 30) + n(754, 218, 70) + ed([694, 218], [720, 266]) + n(720, 266, 40, { c: 'a' }) +
          t(800, 222, '⇒', { s: 24, c: 'd', a: 'middle' }) + n(880, 178, 40, { c: 'a' }) + ed([880, 178], [850, 238]) + ed([880, 178], [910, 238]) + n(850, 238, 30) + n(910, 238, 70)) +
        frag(4, box(40, 308, 920, 132, 'sp', { fo: 0.06 }) + t(60, 336, 'delete_rightmost promises, about maps:', { s: 16, w: 700, c: 'sp' }) +
          t(80, 368, '1  one row removed', { s: 17 }) + t(80, 396, '2  it was there, with this value', { s: 17 }) + t(80, 424, '3  it was the largest key', { s: 17 }) +
          t(470, 368, 'final map =~= old map .remove(popped.0)', { s: 15, m: 1, c: 'sp' }) + t(470, 396, 'old map contains popped.0, maps it to popped.1', { s: 15, m: 1, c: 'sp' }) + t(470, 424, 'popped.0 >= every key in the old map', { s: 15, m: 1, c: 'sp' })) +
        frag(5, rect(48, 352, 904, 24, 'r', 0.16, { rx: 4 }) + rs(40, 456, ['*node = None;   // the bug; was: *node = boxed_node.left;'], { s: 14 }) +
          term(560, 452, 400, [R('error: postcondition not satisfied'), 'verification results:: 19 verified, 1 errors']) + t(50, 516, 'Lose a subtree, and a key vanishes from the map.', { s: 16, c: 'r' }) + t(50, 538, 'The contract says no key may.', { s: 16, c: 'r' }));
    } });

  add({ s: 3, ti: 'get, and returns', b: '7.4',
    tech: 'Top left: TreeMap::get from 01_first_draft, with requires and returns. Step 1: beside it, "returns e = ensures result == e". Right: the map table. Step 2: get(40) lights row 40, "Some(&40)". Step 3: get(45) finds no row, "None". Step 4: bottom, Node::get\'s left branch with its teal hint. Step 5: the hint struck; terminal with the cut-down error of 03 (postcondition not satisfied, 19 verified, 1 errors).',
    mo: ['get is specified with returns.', 'returns e: ensures result == e.', 'get(40): Some(&…).', 'get(45): None.', 'Inside: the same one-line hint.', 'Delete it: the returns clause fails.'],
    vo: "Get uses a new kind of clause: returns. {s1} Returns e is short for ensures the result equals e, when the result has no name. Here: a reference to the key's value if it's in the map, otherwise None. {s2} Get forty: there's a row, so you get Some. {s3} Get forty-five: no row, so None. {s4} Inside, the node-level get carries the same kind of one-line hint as insert. {s5} Delete the hint on the left branch, and the returns clause fails. Same hint, same reason: the key can only be on one side.",
    why: 'returns, and a second place where the hint is load-bearing.',
    svg: () => {
      const code = ['pub fn get(&self, key: u64) -> Option<&V>', '    requires', '        self.well_formed(),', '    returns', '        (if self@.dom().contains(key) { Some(&self@[key]) } else { None }),', '{', '    Node::<V>::get_from_optional(&self.root, key)', '}'];
      const br = ['} else if key < self.key {        // Node::get', '    proof {', '        assert(!Node::<V>::optional_as_map(self.right).dom().contains(key));', '    }', '    Self::get_from_optional(&self.left, key)', '}'];
      const Y = 76, Y2 = 312;
      return hd('get, and returns') + rs(30, Y, code, { s: 14, gut: 'essssee' }) + hlb(30, Y, code, 3, 'pf') +
        frag(1, box(30, 270, 640, 34, 'pf', { fo: 0.06, rx: 8 }) + t(46, 293, 'returns e', { s: 15, m: 1, c: 'pf', w: 700 }) + t(150, 293, '=', { s: 16 }) + t(172, 293, 'ensures result == e', { s: 15, m: 1, c: 'pf' }) + cap(360, 293, 'for an unnamed result', { s: 14 })) +
        mlab(700, 118) + mapT(700, 134, [[30, 30], [35, 35], [40, 40, { hl: 'a' }], [50, 50], [70, 70]], { w: 180 }) +
        frag(2, t(720, 340, 'get(40)', { s: 15, m: 1, c: 'a', w: 700 }) + t(800, 340, '⇒ Some(&40)', { s: 15, m: 1, c: 'g' })) +
        frag(3, t(720, 366, 'get(45)', { s: 15, m: 1, c: 'a', w: 700 }) + t(800, 366, '⇒ None', { s: 15, m: 1, c: 'g' })) +
        frag(4, rs(30, Y2, br, { s: 14, gut: 'epppee' }) + hlb(30, Y2, br, 2, 'pf')) +
        frag(5, strike(30, Y2, 2, 8, 76) + term(30, 470, 640, [R('error: postcondition not satisfied'), 'verification results:: 19 verified, 1 errors']) + t(700, 494, 'the key can only', { s: 16, c: 'r' }) + t(700, 516, 'be on one side', { s: 16, c: 'r' }));
    } });

  /* ============ S4 · get_mut ============ */
  add({ s: 4, ti: 'Where the final value lands', b: '7.5',
    tech: 'Top left: TreeMap::get_mut\'s contract from 01_first_draft (indentation tightened). Bottom left: a tree 18 (false), 12 (true), 25 (false) with key | value nodes. Right: old(self)@ table. Step 1: an arrow r into 18\'s value slot; row 18 lit; "*r == old(self)@[key]". Step 2: a sealed envelope final(r) on the arrow. Step 3: final(self)@ table, row 18 a dashed socket; the envelope\'s wire plugs in: old(self)@.insert(key, *final(r)). Step 4: the None arm caption.',
    mo: ['get_mut returns a mutable borrow into the tree.', 'Going in: *r is the old value at key.', 'What gets written is sealed in final(r).', 'Coming out: the map holds final(r) at key.', 'None: the tree is unchanged.'],
    vo: "Get mut hands out a mutable reference into the tree, and its contract follows the pattern for any returned mutable borrow. {s1} The reference starts at the old map's value: star r equals the old view at key. {s2} But the tree can't know what the caller will write through r. That's sealed inside final of r, known only when the borrow ends. {s3} So the promise runs the other way: the tree's final map is the old map with key set to whatever final of r turns out to be, and nothing else changes. {s4} And if the key isn't there, you get None, and the tree is unchanged.",
    why: 'The pattern for returned mutable borrows: initial from old, final into final.',
    svg: () => {
      const code = ['pub fn get_mut(&mut self, key: u64) -> (ret: Option<&mut V>)', '    requires self.well_formed(),', '    ensures (match ret {', '        Some(r) => old(self)@.dom().contains(key)',
        '            && *r == old(self)@[key]', '            && final(self).well_formed()', '            && final(self).as_map() == old(self)@.insert(key, *final(r)),', '        None => !old(self)@.dom().contains(key)', '            && *final(self) == *old(self)', '    })'];
      const Y = 70, P = { 18: [230, 350], 12: [130, 430], 25: [330, 430] };
      return hd('Where the final value lands') + rs(30, Y, code, { s: 14, gut: 'esssssssss' }) +
        ed(P[18], P[12]) + ed(P[18], P[25]) + nd(...P[18], 18, { v: 'false' }) + nd(...P[12], 12, { v: 'true' }) + nd(...P[25], 25, { v: 'false' }) + tlab(40, 330) +
        mapT(720, 128, [[12, 'true'], [18, 'false', { hl: 'a' }], [25, 'false']], { w: 180, title: 'old(self)@' }) +
        frag(1, hlb(30, Y, code, 4, 'a') + arr(420, 350, 286, 350, 'a', { sw: 2.5 }) + t(428, 356, 'r', { s: 18, m: 1, c: 'a', w: 700 }) + t(720, 278, '*r == old(self)@[key]', { s: 14, m: 1, c: 'a' })) +
        frag(2, env(350, 336, { l: 'final(r)', lx: 0 })) +
        frag(3, hlb(30, Y, code, 6, 'sp') + mapT(720, 330, [[12, 'true'], [18, ''], [25, 'false']], { w: 180, title: 'final(self)@' }) +
          rect(812, 330 + 28 + 2 * 27 - 25, 70, 24, 'sp', 0.08, { rx: 4, sw: 1.5, dash: 1 }) + env(847, 330 + 28 + 2 * 27 - 13, { w: 28, h: 18 }) +
          path('M368 338 C470 300 600 400 830 402', 'sp', { sw: 2, dash: 1 }) + t(440, 470, 'old(self)@.insert(key, *final(r))', { s: 14, m: 1, c: 'sp' }) + cap(440, 492, 'whatever is written lands at key 18; nothing else changes', { s: 14 })) +
        frag(4, t(40, 538, 'None: the key isn’t there, and  *final(self) == *old(self)', { s: 15, c: 'i' }));
    } });

  add({ s: 4, ti: 'Cut the wire', b: '7.5',
    tech: 'Top: the end of test from 01_first_draft: write true through get_mut(18), assert the new map. Right: the map before and after. Step 1: green check. Step 2: below, get_mut\'s Some arm with the final(self) … insert(key, *final(r)) conjunct struck (05); the envelope\'s wire on the right is cut with a red ✗. Step 3: the client\'s assert red; terminal: assertion failed, 19 verified, 1 errors; "get_mut itself still verifies: it promises less". Step 4: caption.',
    mo: ['A client writes through get_mut.', 'Verified.', 'Delete the line that links final(r) to the tree.', 'The client’s assert fails.', 'It knows what it was handed, nothing more.'],
    vo: "Here's that promise at work. A client gets a mutable reference to eighteen's value, writes true through it, and asserts the new map. {s1} Verified. {s2} Now delete the line that links final of r to the tree's final map. Get mut itself still verifies; it just promises less. {s3} But the client's assert fails. {s4} Without that line, the client knows what it was handed, and nothing about what the tree turns into.",
    why: 'Shows that the final-value conjunct is what carries the write back to the client.',
    svg: () => {
      const cl = ['// tree_map@ == map![18u64 => false]', '*tree_map.get_mut(18).unwrap() = true;', 'assert(tree_map@ == map![18u64 => true]);'];
      const arm = ['Some(r) => old(self)@.dom().contains(key)', '    && *r == old(self)@[key]', '    && final(self).well_formed()', '    && final(self).as_map() == old(self)@.insert(key, *final(r)),'];
      const Y = 84, Y2 = 236;
      return hd('Cut the wire') + rs(30, Y, cl, { s: 15, gut: ' ep' }) +
        frag(1, fragOut(3, check(500, LY(Y, 2, 15) + 8, 'g', 26))) + frag(3, cross(500, LY(Y, 2, 15) + 8, 'r', 26) + hlb(30, Y, cl, 2, 'r', 15)) +
        mapT(640, 120, [[18, 'false']], { w: 150, title: 'before' }) + arr(796, 165, 826, 165, 'd', { sw: 2 }) + mapT(832, 120, [[18, 'true', { c: 'g' }]], { w: 120, title: 'after' }) +
        frag(2, rs(30, Y2, arm, { s: 14, gut: 'ssss' }) + strike(30, Y2, 3, 4, 66) + t(30, Y2 - 8, 'TreeMap::get_mut, the Some arm', { s: 13, c: 'd' })) +
        env(700, 300, { l: 'final(r)' }) + path('M718 300 C760 300 800 240 860 196', 'sp', { sw: 2, dash: 1 }) + frag(2, cross(788, 262, 'r', 30) + t(810, 300, 'wire cut', { s: 15, c: 'r', w: 700 })) +
        frag(3, term(30, 360, 640, [R('error: assertion failed'), '370 |     assert(tree_map@ == map![18u64 => true]);', [['    |            ' + '^'.repeat(32), 'r'], [' assertion failed', 'r']], 'verification results:: 19 verified, 1 errors']) +
          cap(700, 400, 'get_mut itself still verifies:', { s: 15 }) + cap(700, 422, 'it just promises less', { s: 15 })) +
        frag(4, t(40, 530, 'The client knows what it was handed, and nothing about what the tree turns into.', { s: 17, w: 600 }));
    } });

  /* ============ S5 · The client's side ============ */
  add({ s: 5, ti: 'A Map, as far as the client knows', b: '7.6',
    tech: 'Left: test from 01_first_draft (blank lines removed). Right: beside each assert, the map state as a lilac pill with a green check, appearing in turn (after the inserts; after delete; get 17 / get 18; after the write through get_mut). Bottom right: the tree behind a frosted pane, "never looked at". Step 5: caption.',
    mo: ['A client that never looks at the tree.', 'Three inserts: {17 ⇒ true, 18 ⇒ false}.', 'delete(17): {18 ⇒ false}.', 'get(17): None. get(18): Some(&false).', 'Write through get_mut: {18 ⇒ true}.', 'Six facts, proved about a table.'],
    vo: "From the outside, a TreeMap is a Map. Here's a client. It never looks at the tree. {s1} Three inserts: the map holds seventeen as true and eighteen as false, and the assert checks exactly that. {s2} Delete seventeen, and only eighteen is left. {s3} Get seventeen finds nothing. Get eighteen returns a reference to false. {s4} And writing true through get mut flips eighteen to true. {s5} Not one line of this mentions a node. The client proved six facts about a search tree by reasoning about a table.",
    why: 'The pay-off of specifying the view: client reasoning is map reasoning.',
    svg: () => {
      const code = ['fn test() {', '    let mut tree_map = TreeMap::<bool>::new();', '    tree_map.insert(17, false);', '    tree_map.insert(18, false);', '    tree_map.insert(17, true);',
        '    assert(tree_map@ == map![17u64 => true, 18u64 => false]);', '    tree_map.delete(17);', '    assert(tree_map@ == map![18u64 => false]);', '    let elem17 = tree_map.get(17);', '    let elem18 = tree_map.get(18);',
        '    assert(elem17.is_none());', '    assert(elem18 == Some(&false));', '    *tree_map.get_mut(18).unwrap() = true;', '    assert(tree_map@ == map![18u64 => true]);', '}'];
      const Y = 76;
      const st = (i, s, f, sm) => frag(f, pill(640, LY(Y, i) - (sm ? 10 : 13), s, 'sp', { m: 1, s: sm ? 13 : 14, h: sm ? 20 : 26, fo: 0.1 }) + check(640 + pill.width(s, sm ? 13 : 14, 1) + 18, LY(Y, i) + 7, 'g', sm ? 18 : 22));
      return hd('A Map, as far as the client knows') + rs(30, Y, code, { s: 14, gut: 'eeeeepepeeppep' }) +
        st(5, '{17 ⇒ true, 18 ⇒ false}', 1) + st(7, '{18 ⇒ false}', 2) + st(10, 'get(17): None', 3, 1) + st(11, 'get(18): Some(&false)', 3, 1) + st(13, '{18 ⇒ true}', 4) +
        g(tree({ 17: [860, 448], 18: [910, 508] }, [[17, 18]]), { op: 0.5 }) + rect(640, 420, 320, 120, '#c9ced6', 0.12, { rx: 12 }) + t(660, 470, 'the tree:', { s: 15, c: 'p', w: 600 }) + t(660, 492, 'never looked at', { s: 15, c: 'p', w: 600 }) +
        frag(5, box(30, 432, 590, 100, 'sp', { fo: 0.06 }) + t(50, 466, 'Not one line mentions a node.', { s: 18, w: 700 }) + t(50, 496, 'Six facts about a search tree,', { s: 16, c: 'sp' }) + t(50, 518, 'proved by reasoning about a table.', { s: 16, c: 'sp' }));
    } });

  add({ s: 5, ti: 'Your turn: a tree passed along', b: '7.6',
    tech: 'Left: test2 and test_callee exactly as in 04_draft_callee_norequires (no requires). Right: the insert card with its grey requires old(self).well_formed(). Step 1: the question under the card, ring (pause beat 1). Step 2: reveal: insert(25, true) lit red, the card\'s requires lit red, terminal with the exact error of 04 (precondition not satisfied, failed precondition, 19 verified, 1 errors). ' + PAUSE,
    mo: ['test2 hands a fresh tree to test_callee.', 'Every TreeMap anyone can build is well-formed. Does test_callee verify?', 'No: precondition not satisfied.'],
    vo: "Now a puzzle. Test two builds a fresh tree and passes it to test callee, which inserts two keys. Insert requires a well-formed tree. {s1} Every TreeMap anyone can build is well-formed: the constructor and every operation guarantee it. So, does test callee verify? <gap 4> {s2} No. Precondition not satisfied, at the first insert. The precondition that failed is well-formedness.",
    why: 'Pause beat 1: the viewer discovers the cost of a predicate in every contract.',
    svg: () => {
      const code = ['fn test2() {', '    let mut tree_map = TreeMap::<bool>::new();', '    test_callee(tree_map);', '}', '', 'fn test_callee(tree_map: TreeMap<bool>)', '{', '    let mut tree_map = tree_map;', '    tree_map.insert(25, true);', '    tree_map.insert(100, true);', '}'];
      const Y = 80, CY = 124;
      return hd('Your turn: a tree passed along') + rs(30, Y, code, { s: 15, gut: 'eeee eeeeee' }) +
        ccard(520, CY, 'pub fn insert(&mut self, key: u64, value: V)', ['d|old(self).well_formed(),'], ['d|final(self).well_formed(),', 'final(self)@ == old(self)@.insert(key, value),'], { w: 440 }) +
        frag(1, t(740, 318, 'Every TreeMap anyone can build is well-formed.', { a: 'middle', s: 16 })) + pause(1, 'Does test_callee verify?', 740, 354) +
        frag(2, hlb(30, Y, code, 8, 'r', 15) + rect(526, ccard.ry(CY, 1, 'r', 0) - 12, 428, 24, 'r', 0.2, { rx: 4 }) +
          term(30, 360, 600, [R('error: precondition not satisfied'), '138 |             old(self).well_formed(),', [['    |             -----------------------', 'r'], [' failed precondition', 'r']], '382 |     tree_map.insert(25, true);', [['    |     ^^^^^^^^^^^^^^^^^^^^^^^^^', 'r']], 'verification results:: 19 verified, 1 errors']) +
          stamp(800, 430, 'FAILS', 'r', { s: 26 }));
    } });

  add({ s: 5, ti: 'Why, and the cost of the fix', b: '7.6',
    tech: 'Left: test_callee as a sealed box, checked once for every caller; its argument arrives as "some TreeMap<bool>", its contract card blank. Step 1: "the solver can\'t assume it". Step 2: requires tree_map.well_formed() typed in (01_first_draft), green. Step 3: right: a larger client\'s call graph, the grey well_formed line spreading card after card; "closed: the client can\'t even read it". Step 4: a gold question band.',
    mo: ['test_callee is checked once, for every caller.', 'Nothing says the tree is well-formed.', 'requires tree_map.well_formed(): verified.', 'Now every client function must say it.', 'Always true. Can Verus be told once?'],
    vo: "Why? Test callee is verified once, on its own, for every caller it could ever have. Its argument arrives as some TreeMap of bool, and its contract says nothing about it. {s1} So the solver can't assume the tree is well-formed, even though no caller could ever pass one that isn't. {s2} Add requires tree map dot well-formed, and it verifies. {s3} But in a larger client, every function that touches a tree must say the same thing, about a predicate the client can't even read, because it's closed. {s4} It's always true. Can Verus be told that once, in one place?",
    why: 'Makes the burden concrete and asks the question the type invariant answers.',
    svg: () => {
      const gl = 'requires t.well_formed()';
      return hd('Why, and the cost of the fix') +
        box(40, 120, 420, 210, 'ex', { fo: 0.05, rx: 12 }) + t(60, 150, 'fn test_callee(tree_map: TreeMap<bool>)', { s: 14, m: 1 }) +
        box(60, 168, 380, 56, 'sp', { fo: 0.04, dash: 1, rx: 8 }) + t(76, 202, 'contract: (nothing)', { s: 15, c: 'd', m: 1 }) +
        arr(40, 92, 100, 118, 'd', { sw: 2 }) + cap(110, 98, 'some TreeMap<bool>, from any caller', { s: 14 }) +
        cap(60, 254, 'checked once, for every caller it could ever have', { s: 14 }) +
        frag(1, t(60, 300, 'well-formed? the solver can’t assume it', { s: 16, c: 'r', w: 600 })) +
        frag(2, rs(40, 350, ['fn test_callee(tree_map: TreeMap<bool>)', '    requires', '        tree_map.well_formed(),'], { s: 15, gut: 'ess' }) + check(450, LY(350, 2, 15) + 8, 'g', 26) + t(40, 456, 'verification results:: 20 verified, 0 errors', { s: 14, m: 1, c: 'g' })) +
        frag(3, [['main', 520, 120], ['load', 740, 120], ['build_index', 520, 210], ['lookup', 740, 210], ['update', 520, 300], ['report', 740, 300]].map(([n, x, y]) => fcard(x, y, `fn ${n}(t: …)`, { req: gl, w: 210 })).join('') +
          arr(730, 148, 742, 148, 'd', { sw: 2 }) + arr(625, 176, 625, 208, 'd', { sw: 2 }) + arr(845, 176, 845, 208, 'd', { sw: 2 }) + arr(625, 266, 625, 298, 'd', { sw: 2 }) + arr(845, 266, 845, 298, 'd', { sw: 2 }) +
          cap(520, 384, 'and the predicate is closed:', { s: 15 }) + cap(520, 404, 'the client can’t even read it', { s: 15 })) +
        frag(4, box(40, 480, 920, 56, 'a', { fo: 0.08 }) + t(500, 515, 'It’s always true. Can Verus be told that once, in one place?', { a: 'middle', s: 20, c: 'a', w: 700 }));
    } });

  /* ============ S6 · Well-formedness moves into the type ============ */
  add({ s: 6, ti: 'A rule stamped on the type', b: '7.7',
    tech: 'Top left: TreeMap::well_formed from 10_type_inv with #[verifier::type_invariant] (gold) and no pub. Step 1: right: a TreeMap type chip with a green seal. Step 2: two arrows from the seal: "checked: whenever a TreeMap is built or changed", "assumable: anywhere". Step 3: bottom left: bad(), which builds 5 with 7 on its left (13_ti_bad_tree, reformatted: b_bad_fmt.rs, 19 verified, 1 errors); a mini tree. Step 4: the seal cracks; terminal: constructed value may fail to meet its declared type invariant, type invariant declared here (lit on the spec fn line).',
    mo: ['#[verifier::type_invariant], and no pub.', 'A rule stamped on the type.', 'Checked when built or changed; assumable anywhere.', 'Try to build a bad tree.', 'Rejected, pointing at the rule.'],
    vo: "Here's the fix. Mark the tree's well-formedness as a type invariant, and drop the pub, so clients can't even name it. {s1} Now it's a rule stamped on the type itself. {s2} It works both ways. Verus checks it whenever a TreeMap is built or changed, and in exchange, you may assume it anywhere, with no requires at all. {s3} Try to break it. This function builds a tree with five at the root and seven on its left. {s4} Rejected: the constructed value may fail to meet its declared type invariant. You can't hand out a tree that breaks the rule, so nobody who receives one has to check.",
    why: 'The type invariant: what it costs (checked on every construction) and what it buys (assumed anywhere).',
    svg: () => {
      const code = ['impl<V> TreeMap<V> {', '    #[verifier::type_invariant]', '    spec fn well_formed(self) -> bool {', '        match self.root {', '            Some(node) => node.well_formed(),', '            None => true, // empty tree always well-formed', '        }', '    }', '}'];
      const bad = ['pub fn bad(v1: V, v2: V) -> (s: Self) {', '    let leaf = Node::<V> { key: 7, value: v2, left: None, right: None };', '    TreeMap::<V> { root: Some(Box::new(Node::<V> {', '        key: 5, value: v1, left: Some(Box::new(leaf)), right: None,', '    })) }', '}'];
      const Y = 72, Y2 = 296;
      return hd('A rule stamped on the type') + rs(30, Y, code, { s: 14, gut: 'essssssse' }) + hlb(30, Y, code, 1, 'a') +
        frag(1, box(640, 120, 160, 44, 'ex', { fo: 0.14, l: 'TreeMap<V>', ls: 17, lm: 1 }) + fragOut(4, seal(820, 142)) + frag(4, seal(820, 142, { c: 'r', crack: 1 }))) +
        frag(2, arr(806, 162, 772, 190, 'g', { sw: 2 }) + t(640, 214, 'checked: whenever a TreeMap', { s: 15, c: 'g', w: 700 }) + t(640, 234, 'is built or changed', { s: 15, c: 'g', w: 700 }) +
          arr(838, 162, 905, 254, 'pf', { sw: 2 }) + t(640, 274, 'assumable: anywhere,', { s: 15, c: 'pf', w: 700 }) + t(810, 274, 'no requires', { s: 15, c: 'pf' })) +
        frag(3, rs(30, Y2, bad, { s: 14, gut: 'eeeeee' }) + nd(850, 330, 5, { w: 44 }) + nd(800, 396, 7, { w: 44, c: 'r', kc: 'r' }) + ed([850, 330], [800, 396], 'r')) +
        frag(4, hlb(30, Y2, bad, 2, 'r') + hlb(30, Y, code, 2, 'r') + term(30, 446, 680, [R('error: constructed value may fail to meet its declared type invariant'), [['    |      ----------------------------', 'r'], [' type invariant declared here', 'r']], 'verification results:: 19 verified, 1 errors']) +
          t(840, 470, 'You can’t hand out', { s: 15, a: 'middle' }) + t(840, 490, 'a tree that breaks it.', { s: 15, a: 'middle' }));
    } });

  add({ s: 6, ti: 'Asking for it: use_type_invariant', b: '7.7',
    tech: 'Top: new from 10_type_inv, its single map ensures. Step 1: green check, "still checked on the way out". Middle: get from 10_type_inv, no requires, with proof { use_type_invariant(&*self); } (teal). Step 2: the line lit, a caption card "use_type_invariant(&x): assume x\'s type invariant, now". Step 3: the line struck (11); terminal: precondition not satisfied, failed precondition under node.is_some() ==> node.unwrap().well_formed(), 18 verified, 1 errors.',
    mo: ['new: just the empty map.', 'Still checked on the way out.', 'get asks for the invariant: use_type_invariant.', 'Delete it: the call below fails its precondition.'],
    vo: "With the invariant on the type, the constructor no longer promises well-formedness. Its only promise is the empty map. {s1} Verus still checks the invariant on the way out. {s2} Get loses its requires. When it needs the fact, it asks for it: use type invariant, a built-in that says, assume this value's type invariant, here. {s3} Delete that line, and the call below fails its precondition. The invariant is always true, but the solver isn't told it at every step. You ask for it where you need it.",
    why: 'How code gets to use the invariant it no longer requires.',
    svg: () => {
      const nw = ['pub fn new() -> (s: Self)', '    ensures', '        s@ == Map::<u64, V>::empty()', '{', '    TreeMap::<V> { root: None }', '}'];
      const gt = ['pub fn get(&self, key: u64) -> Option<&V>', '    returns', '        (if self@.dom().contains(key) { Some(&self@[key]) } else { None }),', '{', '    proof { use_type_invariant(&*self); }', '    Node::<V>::get_from_optional(&self.root, key)', '}'];
      const Y = 72, Y2 = 232;
      return hd('Asking for it: use_type_invariant') + rs(30, Y, nw, { s: 14, gut: 'essseee' }) +
        frag(1, check(386, LY(Y, 2) + 8, 'g', 26) + t(408, LY(Y, 2) + 6, 'the invariant is still checked on the way out', { s: 15, c: 'g' })) +
        rs(30, Y2, gt, { s: 14, gut: 'essepee' }) + hlb(30, Y2, gt, 4, 'pf') +
        frag(2, box(700, 238, 260, 116, 'pf', { fo: 0.07 }) + t(716, 266, 'use_type_invariant(&x)', { s: 15, m: 1, c: 'pf', w: 700 }) + t(716, 294, 'assume x’s type', { s: 16 }) + t(716, 316, 'invariant, now', { s: 16 }) + cap(716, 340, 'a built-in proof step', { s: 14 })) +
        frag(3, strike(30, Y2, 4, 4, 41) + hlb(30, Y2, gt, 5, 'r') +
          term(30, 410, 680, [R('error: precondition not satisfied'), '238 |     node.is_some() ==> node.unwrap().well_formed(),', [['    |     ----------------------------------------------', 'r'], [' failed precondition', 'r']], 'verification results:: 18 verified, 1 errors']) +
          t(730, 440, 'always true, but', { s: 15 }) + t(730, 462, 'not told at every step', { s: 15 }));
    } });

  add({ s: 6, ti: 'The interface, cleaned', b: '7.7',
    tech: 'Left: the five public signatures with their contracts (first draft, 01): the grey well_formed lines interleaved. Step 1: each grey line struck red. Step 2: the grey lines and strikes fade; what is left is the type-invariant interface (10_type_inv): no requires at all. Step 3: right: the client call graph again, its grey lines gone; test2(tree_map: TreeMap<bool>) with no requires, green. Step 4: a red inset from 30b: assert(tree_map.well_formed()) from outside the module → error[E0624]: method `well_formed` is private.',
    mo: ['Every grey line is about well-formedness.', 'Strike them all.', 'No requires left anywhere.', 'Clients lose them too; test2 verifies.', 'From outside, the name is private.'],
    vo: "Now look at the whole interface. Every grey line is about well-formedness, and every one of them can go. {s1} Strike them all. {s2} What's left is five functions with no requires clauses at all, each with one line about the map. Any function can be called at any time. {s3} The larger client loses its grey lines too, and test two now passes a tree to a callee with no requires, and verifies. {s4} And from another module, the client can't even mention well-formed: Verus says the method is private. The tree carries its own rule.",
    why: 'The pay-off: an interface with no preconditions.',
    svg: () => {
      const Y = 70;
      const L = [['pub fn new() -> (s: Self)'], ['    ensures s.well_formed(),', 1], ['    ensures s@ == Map::<u64, V>::empty(),'], ['pub fn insert(&mut self, key: u64, value: V)'], ['    requires old(self).well_formed(),', 1],
        ['    ensures final(self).well_formed(),', 1], ['    ensures final(self)@ == old(self)@.insert(key, value),'], ['pub fn delete(&mut self, key: u64)'], ['    requires old(self).well_formed(),', 1], ['    ensures final(self).well_formed(),', 1],
        ['    ensures final(self)@ == old(self)@.remove(key),'], ['pub fn get(&self, key: u64) -> Option<&V>'], ['    requires self.well_formed(),', 1], ['    returns (if self@.dom().contains(key) { … } else { None }),'],
        ['pub fn get_mut(&mut self, key: u64) -> (ret: Option<&mut V>)'], ['    requires self.well_formed(),', 1], ['    ensures … final(self).as_map() == old(self)@.insert(key, *final(r)) …']];
      const card = rs(30, Y, L.map(([s, gr]) => gr ? '' : s), { s: 14, w: 660, gut: L.map(([s]) => s.startsWith('pub') ? 'e' : 's').join('') });
      const greys = L.map(([s, gr], i) => gr ? fragOut(2, cline(30, Y, i, 0, s, 'd') + frag(1, strike(30, Y, i, 4, s.length))) : '').join('');
      return hd('The interface, cleaned') + card + greys +
        frag(3, [['main', 720, 110], ['load', 720, 182], ['lookup', 720, 254]].map(([n, x, y]) => fcard(x, y, `fn ${n}(t: …)`, { w: 230, h: 40 })).join('') +
          cap(720, 318, 'no grey lines left', { s: 14 }) + rs(720, 330, ['fn test2(tree_map:', '      TreeMap<bool>)'], { s: 14 }) + cap(720, 404, 'no requires', { s: 14 }) + check(930, 372, 'g', 24) + t(720, 428, '19 verified, 0 errors', { s: 14, m: 1, c: 'g' })) +
        frag(4, term(30, 454, 660, [R('error[E0624]: method `well_formed` is private'), '392 |     assert(tree_map.well_formed());']) + t(720, 478, 'from another module:', { s: 15, c: 'r' }) + t(720, 500, 'can’t even name it', { s: 15, c: 'r', w: 700 }));
    } });

  /* ============ S7 · Changing an always-well-formed tree ============ */
  add({ s: 7, ti: 'Lift it out, work, put it back', b: '7.8',
    tech: 'Left, top: insert\'s first try, passing &mut self.root straight to the helper (12_ti_insert_noswap). Right: the tree in its TreeMap with a green seal. Step 1: a hand arrow into the live tree, a red bolt "panic" halfway, the seal cracked; terminal: the "should be marked `no_unwind`" error (wrapped, cut), grey caption "(currently implemented overly-conservatively)". Step 2: second try, no_unwind on the helper (12b): cannot show this call will not unwind … call to alloc::boxed::impl&%0::new might unwind. Step 3: the swap (10_type_inv): root lifted out to a local, an empty tree with an intact seal in its place, the insert off to the side, put back; 19 verified, 0 errors. "delete: the same trick".',
    mo: ['The tree must be well-formed at every moment.', 'First try: rejected; a panic midway would leave it broken.', 'no_unwind? Box::new might unwind.', 'Swap it out, work on a local, put it back.'],
    vo: "The price: the tree must be well-formed whenever anyone could see it, even halfway through an insert. {s1} The obvious insert passes a mutable reference to the root straight into the helper. Verus refuses. If that call panicked partway, the tree would be left half-changed, its invariant broken. So the call must be marked no unwind: it never panics. {s2} But the helper can't promise that, because it allocates, and Box new might unwind. {s3} So insert swaps the root out for None, an empty tree, which is trivially well-formed. It works on a local, and puts the result back. Verified: you take the tree out of sight while you work on it. Delete does the same.",
    why: 'The price of a type invariant: no one may see the tree mid-change.',
    svg: () => {
      const a1 = ['proof { use_type_invariant(&*self); }', 'Node::<V>::insert_into_optional(&mut self.root, key, value);'];
      const a3 = ['let mut root = None;', 'std::mem::swap(&mut root, &mut self.root);', 'Node::<V>::insert_into_optional(&mut root, key, value);', 'self.root = root;'];
      const T = (cx, y, o = {}) => nd(cx, y, 50, { w: 40, ...o }) + ed([cx, y], [cx - 30, y + 50], o.c || 'ex') + ed([cx, y], [cx + 30, y + 50], o.c || 'ex') + nd(cx - 30, y + 50, 30, { w: 40, ...o }) + nd(cx + 30, y + 50, 70, { w: 40, ...o });
      return hd('Lift it out, work, put it back') +
        t(30, 92, 'insert, first try', { s: 14, c: 'd' }) + rs(30, 100, a1, { s: 14, gut: 'pe' }) +
        box(720, 112, 240, 150, 'ex', { fo: 0.04, rx: 12 }) + t(736, 134, 'TreeMap', { s: 14, m: 1, c: 'ex' }) + fragOut(1, seal(930, 136, { r: 16 })) + frag(1, seal(930, 136, { r: 16, c: 'r', crack: 1 })) + fragOut(3, T(840, 165)) +
        frag(1, fragOut(3, arr(712, 296, 806, 228, 'a', { sw: 3 }) + t(720, 316, 'a hand in the live tree', { s: 14, c: 'a' }) + path('M900 236 L888 254 L900 254 L886 276', 'r', { sw: 3 }) + t(908, 290, 'panic!', { s: 15, c: 'r', w: 700 })) +
          term(30, 166, 670, [R('error: this function call takes a mutable reference to a field of a'), R('  datatype with a user-defined type invariant; thus, this function'), R('  should be marked `no_unwind` …'), DM('  (currently implemented overly-conservatively)')])) +
        frag(2, t(30, 300, 'second try: mark the helper  no_unwind', { s: 14, c: 'd' }) +
          term(30, 308, 670, [R('error: cannot show this call will not unwind, in function marked `no_unwind`'), [['    |  … ^ ', 'r'], ['call to alloc::boxed::impl&%0::new might unwind', 'r']]]) + t(720, 346, 'Box::new can', { s: 15, c: 'r' }) + t(720, 366, 'fail to allocate', { s: 15, c: 'r' })) +
        frag(3, rs(30, 400, a3, { s: 14, gut: 'eeee' }) + check(560, 470, 'g', 26) + t(580, 462, '19 verified,', { s: 14, m: 1, c: 'g' }) + t(580, 480, '0 errors', { s: 14, m: 1, c: 'g' }) +
          box(760, 160, 160, 34, 'g', { fo: 0.08, dash: 1, l: 'None', ls: 15, lm: 1 }) + cap(760, 222, 'empty is well-formed', { s: 14, c: 'g' }) +
          box(720, 390, 240, 150, 'k', { fo: 0.03, dash: 1, rx: 12 }) + t(736, 412, 'local root, out of sight', { s: 14, m: 1, c: 'd' }) + T(840, 445) +
          t(560, 520, 'delete: the same trick', { s: 15, c: 'd' }));
    } });

  add({ s: 7, ti: 'Writing through get_mut can’t break the rule', b: '7.8',
    tech: 'Top: the TreeMap with its green seal; nodes drawn key | value; node 18\'s value slot with the get_mut envelope. Step 1: values tumble through the envelope (true, false, anything) and the seal stays intact. Step 2: the keys column of every node tinted (well_formed reads only keys), values greyed out of the predicate. Step 3: bottom: the Node helper get_mut\'s header from 10_type_inv with no_unwind (teal); "no allocation, so no_unwind is provable here". Step 4: no_unwind removed (14): terminal with the same "should be marked `no_unwind`" error at &mut self.root.',
    mo: ['get_mut: the final values aren’t known yet.', 'Whatever is written, the seal holds.', 'well_formed reads only keys.', 'The helpers are no_unwind: no allocation.', 'Remove it: the same error.'],
    vo: "Get mut is the interesting case. The map's final value isn't known when it returns, only when the client is done with the reference. {s1} But the client can only change a value. True, false, anything: whatever it writes, the tree stays a search tree, {s2} because well-formedness reads only the keys. So the invariant holds for every final value, and get mut can drop it from its ensures. {s3} Here the helpers can be marked no unwind: they don't allocate, so Verus can prove they never panic. {s4} Remove that mark, and you get the same message the first insert got: the call should be marked no unwind.",
    why: 'Why handing out a &mut into a type with an invariant is safe here.',
    svg: () => {
      const P = { 18: [300, 170], 12: [190, 250], 25: [410, 250] };
      const hdr = ['fn get_mut(&mut self, key: u64) -> (ret: Option<&mut V>)', '    requires self.well_formed(),', '    ensures …', '    decreases *self,', '    no_unwind'];
      const Y = 316;
      return hd('Writing through get_mut can’t break the rule') +
        box(90, 110, 440, 186, 'ex', { fo: 0.03, rx: 12 }) + t(106, 132, 'TreeMap', { s: 14, m: 1, c: 'ex' }) + seal(500, 268, { r: 16 }) +
        ed(P[18], P[12]) + ed(P[18], P[25]) + nd(...P[18], 18, { v: 'false' }) + nd(...P[12], 12, { v: 'true' }) + nd(...P[25], 25, { v: 'false' }) +
        env(370, 120, { l: 'final(r)', lx: -24, la: 'end' }) + arr(370, 132, 336, 158, 'sp', { sw: 2 }) +
        frag(1, t(600, 130, 'true', { s: 16, m: 1, c: 'sp' }) + t(640, 160, 'false', { s: 16, m: 1, c: 'sp' }) + t(600, 190, 'anything', { s: 16, m: 1, c: 'sp' }) + arr(590, 170, 400, 126, 'sp', { sw: 1.5, dash: 1 }) +
          check(760, 160, 'g', 26) + t(780, 158, 'the seal holds', { s: 16, c: 'g', w: 700 })) +
        frag(2, [18, 12, 25].map(k => rect(P[k][0] - 50, P[k][1] - 16, 42, 32, 'g', 0.22, { rx: 5 }) + rect(P[k][0] - 6, P[k][1] - 16, 56, 32, BG, 0.55, { rx: 5 })).join('') +
          t(600, 236, 'well_formed reads only the keys', { s: 16, c: 'g', w: 700 }) + t(600, 260, 'a client can only change a value', { s: 15, c: 'd' })) +
        frag(3, rs(30, Y, hdr, { s: 14, gut: 'essse' }) + hlb(30, Y, hdr, 4, 'pf') + t(560, LY(Y, 3) + 5, 'no allocation, so no_unwind', { s: 15, c: 'pf' }) + t(560, LY(Y, 3) + 25, 'is provable here', { s: 15, c: 'pf' })) +
        frag(4, strike(30, Y, 4, 4, 13) + term(30, 464, 680, [R('error: this function call takes a mutable reference to a field of a …'), '354 |         Node::<V>::get_mut_from_optional(&mut self.root, key)']) +
          t(730, 492, 'the same message', { s: 15, c: 'r' }));
    } });

  /* ============ S8 · Keys of any type ============ */
  add({ s: 8, ti: 'An order you have to prove', b: '7.9',
    tech: 'Left: Cmp and the TotalOrdered trait from 20b_generic_trigger (match arms re-indented). Step 1: le highlighted lilac, "what ≤ means". Step 2: the four proof fns highlighted teal, each with a small diagram on the right: a loop for reflexive, a chain a ≤ b ≤ c for transitive, two arrows meeting for antisymmetric, "one way or the other" for total. Step 3: compare highlighted blue with its three-way ensures; "a trait can demand proofs, not just code".',
    mo: ['Generic keys need a comparison, in code and in specs.', 'le: what ≤ means.', 'Four lemmas: it behaves like ≤.', 'compare: compute it, three ways.'],
    vo: "To make keys generic, the tree must compare them, in code and in specs. So a trait defines a total order, and its proofs. {s1} Any key type must say what less-or-equal means, as a spec function called le. {s2} Then prove it behaves like less-or-equal: reflexive, transitive, antisymmetric and total. Each implementation must supply these proofs. {s3} And it must give a way to compute it: compare returns less, equal or greater, with an ensures that ties each answer to le. A trait can demand proofs, not just code.",
    why: 'A trait that carries a total order and its proofs.',
    svg: () => {
      const code = ['pub enum Cmp { Less, Equal, Greater }', '', 'pub trait TotalOrdered : Sized {', '    spec fn le(self, other: Self) -> bool;', '    proof fn reflexive(x: Self)', '        ensures Self::le(x, x);',
        '    proof fn transitive(x: Self, y: Self, z: Self)', '        requires Self::le(x, y), Self::le(y, z),', '        ensures Self::le(x, z);', '    proof fn antisymmetric(x: Self, y: Self)', '        requires Self::le(x, y), Self::le(y, x),', '        ensures x == y;',
        '    proof fn total(x: Self, y: Self)', '        ensures Self::le(x, y) || Self::le(y, x);', '    fn compare(&self, other: &Self) -> (c: Cmp)', '        ensures (match c {', '            Cmp::Less => self.le(*other) && self != other,',
        '            Cmp::Equal => self == other,', '            Cmp::Greater => other.le(*self) && self != other,', '        }),', '        no_unwind;', '}'];
      const Y = 70, X = 600;
      const ly = i => LY(Y, i);
      return hd('An order you have to prove') + rs(30, Y, code, { s: 14, gut: 'e es' + 'pppppppppp' + 'eeeeeeee' }) +
        frag(1, hlb(30, Y, code, 3, 'sp') + t(X, ly(3) + 6, 'le: what “≤” means', { s: 16, c: 'sp', w: 700 })) +
        frag(2, [4, 6, 9, 12].map(i => hlb(30, Y, code, i, 'pf')).join('') +
          t(X, ly(4) + 6, 'reflexive', { s: 15, c: 'pf', w: 700 }) + t(X + 120, ly(4) + 6, 'x ≤ x', { s: 15, m: 1 }) + path(`M${X + 196} ${ly(4) + 2} c 18 -22 40 -6 22 8`, 'pf', { sw: 2 }) +
          t(X, ly(6) + 6, 'transitive', { s: 15, c: 'pf', w: 700 }) + t(X + 120, ly(6) + 6, 'a ≤ b ≤ c  ⇒  a ≤ c', { s: 15, m: 1 }) +
          t(X, ly(9) + 6, 'antisymmetric', { s: 15, c: 'pf', w: 700 }) + t(X + 120, ly(9) + 6, 'a ≤ b, b ≤ a  ⇒  a == b', { s: 15, m: 1 }) +
          t(X, ly(12) + 6, 'total', { s: 15, c: 'pf', w: 700 }) + t(X + 120, ly(12) + 6, 'a ≤ b  or  b ≤ a', { s: 15, m: 1 }) + cap(X + 120, ly(13) + 6, 'one way or the other', { s: 14 })) +
        frag(3, hlb(30, Y, code, 14, 'ex') + [16, 17, 18].map(i => hlb(30, Y, code, i, 'ex')).join('') +
          t(X, ly(14) + 6, 'compare: compute it', { s: 15, c: 'ex', w: 700 }) + pill(X, ly(16) - 4, 'Less', 'ex', { s: 14, m: 1 }) + pill(X + 80, ly(16) - 4, 'Equal', 'ex', { s: 14, m: 1 }) + pill(X + 168, ly(16) - 4, 'Greater', 'ex', { s: 14, m: 1 }) +
          box(X, ly(19) - 6, 360, 50, 'a', { fo: 0.08 }) + t(X + 180, ly(19) + 25, 'A trait can demand proofs, not just code.', { a: 'middle', s: 16, c: 'a', w: 700 }));
    } });

  add({ s: 8, ti: 'For integers, the solver proves it', b: '7.9',
    tech: 'Top: impl TotalOrdered for u64 from 20b_generic_trigger (compare\'s body laid out three lines). Step 1: green checks on the four empty proof bodies, "the solver proves all four for integers". Step 2: right: the tree redrawn with blank K tiles, "keys of any type K: TotalOrdered". Step 3: bottom: the generic well_formed row: elem < self.key becomes elem.le(self.key) && elem != self.key, with #[trigger]; "as_map doesn\'t use the order: unchanged".',
    mo: ['For u64: le is <=.', 'Four empty proofs: the solver knows integers.', 'Now keys are blank tiles of type K.', 'In well_formed: < becomes le and !=.'],
    vo: "For u64 keys, le is just less-or-equal, {s1} and all four proofs have empty bodies. The solver knows integers, so it proves them on its own. Compare is two ifs. {s2} Now the tree takes keys of any type K that implements the trait. To the tree, a key is a blank tile: it can only compare keys through the trait. {s3} In well-formedness, less-than becomes le and not equal, with explicit triggers. The view doesn't use the order at all, so it doesn't change.",
    why: 'What the trait costs for integers (nothing) and how the tree becomes generic.',
    svg: () => {
      const code = ['impl TotalOrdered for u64 {', '    open spec fn le(self, other: Self) -> bool { self <= other }', '    proof fn reflexive(x: Self) { }', '    proof fn transitive(x: Self, y: Self, z: Self) { }', '    proof fn antisymmetric(x: Self, y: Self) { }', '    proof fn total(x: Self, y: Self) { }',
        '    fn compare(&self, other: &Self) -> (c: Cmp) {', '        if *self == *other { Cmp::Equal }', '        else if *self < *other { Cmp::Less }', '        else { Cmp::Greater }', '    }', '}'];
      const wf = ['&&& (forall |elem| #[trigger] Node::<K, V>::optional_as_map(self.left).dom().contains(elem)', '        ==> elem.le(self.key) && elem != self.key)'];
      const Y = 70, Y2 = 420;
      const K = (x, y) => box(x - 22, y - 16, 44, 32, 'ex', { fo: 0.16, rx: 6 }) + t(x, y + 5, 'K', { a: 'middle', s: 15, m: 1, c: 'd', w: 700 });
      return hd('For integers, the solver proves it') + rs(30, Y, code, { s: 14, gut: 'espppp' + 'eeeeee' }) + hlb(30, Y, code, 1, 'sp') +
        frag(1, [2, 3, 4, 5].map(i => check(622, LY(Y, i) + 8, 'g', 22)).join('') + t(646, LY(Y, 3) + 6, 'the solver proves all four', { s: 15, c: 'g', w: 700 }) + t(646, LY(Y, 4) + 6, 'on its own, for integers', { s: 15, c: 'g' })) +
        frag(2, line(900, 140, 870, 200, 'ex', { sw: 2 }) + line(900, 140, 930, 200, 'ex', { sw: 2 }) + line(870, 200, 850, 260, 'ex', { sw: 2 }) + K(900, 140) + K(870, 200) + K(930, 200) + K(850, 260) +
          t(800, 300, 'TreeMap<K: TotalOrdered, V>', { a: 'middle', s: 15, m: 1, c: 'ex' }) + cap(800, 322, 'keys compared only through the trait', { a: 'middle', s: 14 })) +
        frag(3, t(30, 372, 'in well_formed:', { s: 15, c: 'd' }) + t(150, 372, 'elem < self.key', { s: 15, m: 1, c: 'd' }) + line(150, 367, 285, 367, 'r', { sw: 2 }) + t(300, 372, '⇒', { s: 16, c: 'd' }) + t(325, 372, 'elem.le(self.key) && elem != self.key', { s: 15, m: 1, c: 'sp' }) +
          rs(30, Y2 - 30, wf, { s: 14, gut: 'ss' }) + t(30, 480, 'as_map doesn’t use the order: unchanged.', { s: 15, c: 'd' }));
    } });

  add({ s: 8, ti: 'Your turn: the one-line hint, generic', b: '7.9',
    tech: 'The generic Node::get\'s match, with the Less branch carrying the u64 version\'s one-line hint (21b_gen_get_u64style). Step 1: under it, "With u64 keys, this one line was the whole proof." and the question in gold; ring (pause beat 2). Step 2: reveal: the assert line lit red; terminal: assertion failed (349 | assert(!Node::<K, V>::…)), 34 verified, 1 errors. ' + PAUSE,
    mo: ['The generic get, Less branch, with the old hint.', 'With a generic K, does it verify?', 'No: assertion failed.'],
    vo: "Here's the left branch of the generic get, with the proof hint from the u64 version: the key is not in the right subtree. {s1} With u64 keys, this one line was the whole proof. With a generic K, does it verify? <gap 4> {s2} No. Assertion failed, on that very line.",
    why: 'Pause beat 2: the viewer predicts what changes when the solver loses its integer knowledge.',
    svg: () => {
      const code = ['match key.compare(&self.key) {          // Node::get, keys of type K', '    Cmp::Equal => {', '        Some(&self.value)', '    }', '    Cmp::Less => {', '        proof {',
        '            assert(!Node::<K, V>::optional_as_map(self.right).dom().contains(key));', '        }', '        Self::get_from_optional(&self.left, key)', '    }', '    …'];
      const Y = 80;
      return hd('Your turn: the one-line hint, generic') + rs(30, Y, code, { s: 14, gut: 'eeee' + 'eppp' + 'eee' }) + hlb(30, Y, code, 6, 'pf') +
        frag(1, t(500, 368, 'With u64 keys, this one line was the whole proof.', { a: 'middle', s: 18 })) + pause(1, 'With a generic K, does it verify?', 500, 404) +
        frag(2, hlb(30, Y, code, 6, 'r') + term(30, 428, 760, [R('error: assertion failed'), '349 |     assert(!Node::<K, V>::optional_as_map(self.right).dom().contains(key));', 'verification results:: 34 verified, 1 errors']) + stamp(870, 480, 'FAILS', 'r', { s: 24 }));
    } });

  add({ s: 8, ti: 'Why, and the fix: a lemma call', b: '7.9',
    tech: 'Top: two fact cards on a shelf: from compare (key.le(self.key) && key != self.key) and from well_formed (every right key k: self.key.le(k) && k != self.key). Step 1: "for u64" a gold spark between them, "≤ both ways means equal". Step 2: "for K": no spark, "le is just a name". Step 3: the short proof (21c_gen_get_noeqassert, 35 verified, 0 errors): if the key were on the right, antisymmetric(self.key, key); assert(false). Step 4: right: the lemma drops a fact card self.key == key, which collides with key != self.key; assert(false) green; caption: the generic tree calls antisymmetric 10 times.',
    mo: ['The two facts the solver has.', 'For integers they clash at once.', 'For K, le is just a name.', 'Suppose the key were on the right: call antisymmetric.', 'Equal and not equal: contradiction.'],
    vo: "Why not? The solver has two facts. From compare: the key is less-or-equal to this node's key, and not equal to it. From well-formedness: every key on the right is greater-or-equal to this node's key, and not equal to it. {s1} For integers, these clash at once: less-or-equal both ways means equal. {s2} For K, nothing fires. Le is just a name. {s3} So you say it. Suppose the key were on the right. Call antisymmetric on the two keys. {s4} It hands back: they're equal. The comparison said they're not. That contradiction proves assert false, so the key isn't on the right. Each one-line hint becomes a short argument like this.",
    why: 'What the solver was missing, and the lemma call that supplies it.',
    svg: () => {
      const pf = ['Cmp::Less => {', '    proof {', '        if Node::<K, V>::optional_as_map(self.right).dom().contains(key) {', '            TotalOrdered::antisymmetric(self.key, key);', '            assert(false);', '        }', '    }', '    Self::get_from_optional(&self.left, key)', '}'];
      const Y = 290;
      return hd('Why, and the fix: a lemma call') +
        box(30, 80, 440, 84, 'sp', { fo: 0.06 }) + cap(46, 104, 'from compare (Less):', { s: 14 }) + t(46, 138, 'key.le(self.key) && key != self.key', { s: 15, m: 1, c: 'sp' }) +
        box(500, 80, 460, 84, 'sp', { fo: 0.06 }) + cap(516, 104, 'from well_formed, every right key k:', { s: 14 }) + t(516, 138, 'self.key.le(k) && k != self.key', { s: 15, m: 1, c: 'sp' }) +
        frag(1, t(40, 206, 'for u64:', { s: 16, w: 700 }) + spark(132, 200, 'a', 12) + t(160, 206, '≤ both ways means equal; the solver knows that about numbers', { s: 16, c: 'a' })) +
        frag(2, t(40, 246, 'for K:', { s: 16, w: 700 }) + t(160, 246, 'nothing fires: le is just a name', { s: 16, c: 'r' })) +
        frag(3, rs(30, Y, pf, { s: 14, gut: 'eppppppee' }) + [2, 3, 4].map(i => hlb(30, Y, pf, i, 'pf')).join('')) +
        frag(4, box(720, 296, 240, 40, 'pf', { fo: 0.12, l: 'self.key == key', ls: 15, lm: 1 }) + cap(840, 356, 'from antisymmetric', { a: 'middle', s: 14 }) +
          box(720, 372, 240, 40, 'sp', { fo: 0.08, l: 'key != self.key', ls: 15, lm: 1 }) + cross(700, 372, 'r', 28) + cap(840, 432, 'from compare', { a: 'middle', s: 14 }) +
          check(670, LY(Y, 4) + 8, 'g', 24) + t(720, 470, 'contradiction: so the key', { s: 15, c: 'g', w: 700 }) + t(720, 490, 'isn’t on the right', { s: 15, c: 'g', w: 700 }) +
          t(30, 520, 'Each one-line hint became a short argument: the generic tree calls antisymmetric 10 times, transitive twice.', { s: 15, c: 'd' }));
    } });

  /* ============ S9 · Cloning ============ */
  add({ s: 9, ti: 'What can a clone promise?', b: '7.10',
    tech: 'Top: TreeMap::clone\'s header and ensures from 20b_generic_trigger. Bottom: two tables side by side, self@ and res@, keys and values. Step 1: the key column lit, "K: Copy: exactly the same keys" (domain line). Step 2: the value column: each value pair joined by a socket "whatever V::clone promises" (the cloned line). Step 3: caption with the corrected definition: cloned(a, b): b could be what a.clone() returns, or is a itself.',
    mo: ['Cloning the generic tree.', 'Keys: Copy, so the same keys.', 'Values: whatever V::clone promises.', 'cloned(a, b): a possible clone, or a itself.'],
    vo: "Next, cloning the generic tree. What can a clone promise? {s1} For keys, the example keeps it simple: K must be Copy, so the copy has exactly the same keys. {s2} Values are harder. A clone might return something unequal, or something different each time. So the tree can't promise more about its values than the value type promises about itself. Its contract plugs into that one: for every key, the new value is a clone of the old. {s3} Cloned of a and b means b could be what a dot clone returns, or is a itself, because a clone may be turned into a plain copy.",
    why: 'A contract built from another contract.',
    svg: () => {
      const code = ['impl<K: Copy + TotalOrdered, V: Clone> Clone for TreeMap<K, V> {', '    fn clone(&self) -> (res: Self)', '        ensures self@.dom() =~= res@.dom(),', '            forall |key| #[trigger] res@.dom().contains(key) ==>', '                cloned::<V>(self@[key], res@[key]),'];
      const Y = 74, TY = 270;
      const tab = (x, title) => box(x, TY, 200, 150, 'sp', { fo: 0.06, rx: 8 }) + t(x, TY - 10, title, { s: 15, m: 1, c: 'sp', w: 700 }) + t(x + 16, TY + 22, 'key', { s: 13, c: 'd' }) + t(x + 110, TY + 22, 'value', { s: 13, c: 'd' }) +
        [30, 40, 50].map((k, i) => t(x + 16, TY + 56 + i * 34, String(k), { s: 16, m: 1 }) + t(x + 110, TY + 56 + i * 34, x < 400 ? 'v' + (i + 1) : 'w' + (i + 1), { s: 16, m: 1 })).join('');
      return hd('What can a clone promise?') + rs(30, Y, code, { s: 14, gut: 'eesss' }) +
        tab(140, 'self@') + tab(620, 'res@') +
        frag(1, hlb(30, Y, code, 2, 'ex') + rect(148, TY + 34, 70, 108, 'ex', 0.16, { rx: 4 }) + rect(628, TY + 34, 70, 108, 'ex', 0.16, { rx: 4 }) +
          [0, 1, 2].map(i => arr(384, TY + 51 + i * 34, 616, TY + 51 + i * 34, 'ex', { sw: 1.5, op: 0.6 })).join('') + t(500, TY - 34, 'K: Copy: exactly the same keys', { a: 'middle', s: 15, c: 'ex', w: 700 })) +
        frag(2, hlb(30, Y, code, 3, 'sp') + hlb(30, Y, code, 4, 'sp') + rect(246, TY + 34, 60, 108, 'sp', 0.16, { rx: 4 }) + rect(726, TY + 34, 60, 108, 'sp', 0.16, { rx: 4 }) +
          box(300, TY + 160, 380, 40, 'sp', { fo: 0.1, dash: 1, l: 'socket: whatever V::clone promises', ls: 15 }) + path(`M250 ${TY + 140} C250 ${TY + 180} 300 ${TY + 180} 300 ${TY + 180}`, 'sp', { sw: 1.5, dash: 1 }) +
          path(`M680 ${TY + 180} C740 ${TY + 180} 756 ${TY + 170} 756 ${TY + 150}`, 'sp', { sw: 1.5, dash: 1 }) + t(900, TY + 96, 'cloned(v, w)', { a: 'middle', s: 15, m: 1, c: 'sp' })) +
        frag(3, box(30, 488, 930, 50, 'a', { fo: 0.07 }) + t(50, 519, 'cloned(a, b):', { s: 16, m: 1, c: 'a', w: 700 }) + t(200, 519, 'b could be what a.clone() returns, or is a itself (a clone may become a copy)', { s: 16 }));
    } });

  add({ s: 9, ti: 'Three value types', b: '7.10',
    tech: 'Three bands, from 20b_generic_trigger\'s three clients. Each: the value type and its clone promise; a socket showing what passes through; the client\'s assert(tree_map2@ =~= tree_map@). Step 1: u32 (specified as a copy): ==, green. Step 2: IntWrapper (ensures s == *self): ==, green, "never calls IntWrapper::clone itself". Step 3: WeirdInt (ensures s.int_value == self.int_value; other: 0): socket "int_value only"; =~= red (22_gen_clone_weird_eq: assertion failed, 34 verified, 1 errors). Step 4: the per-key int_value forall, green.',
    mo: ['Three clients, three value types.', 'u32: a copy, so equal views.', 'IntWrapper: s == *self, so equal views.', 'WeirdInt: only int_value; the views aren’t provably equal.', 'But every int_value matches.'],
    vo: "Three clients show what passes through. {s1} U32's clone is specified as a copy, so the cloned tree's view equals the original's. {s2} Int Wrapper's clone ensures the result equals self: the same result. This client never calls that clone itself, but its contract still arrives, through the tree's. {s3} Weird Int copies one field and resets the other to zero, and promises only that the first field matches. So the views aren't provably equal. {s4} But for every key, the int values are. Exactly what each clone promises, through every key, and not one fact more.",
    why: 'The clone contract passes through exactly what the value type promises.',
    svg: () => {
      const A = 'assert(tree_map2@ =~= tree_map@);';
      const band = (y, name, sp, sock, f, ok, extra = '') => frag(f, box(30, y, 930, 86, 'k', { fo: 0.03, rx: 10 }) + t(48, y + 30, name, { s: 18, w: 800 }) + t(48, y + 62, sp, { s: 14, m: 1, c: 'sp' }) +
        pill(400, y + 28, sock, 'sp', { s: 14, m: 1, fo: 0.12 }) + rs(560, y + 21, [A], { s: 14 }) + (ok ? check(925, y + 51, 'g', 26) : cross(925, y + 51, 'r', 26)) + extra);
      return hd('Three value types') +
        band(80, 'u32', 'clone: specified as a copy', '==', 1, 1) +
        band(180, 'IntWrapper', 'ensures s == *self', '==', 2, 1, cap(560, y2(180), 'the client never calls IntWrapper::clone', { s: 13 })) +
        band(280, 'WeirdInt', 'ensures s.int_value == self.int_value', 'int_value only', 3, 0, cap(48, 384, '{ int_value: self.int_value, other: 0 }', { s: 13, m: 1 }) + t(560, 384, 'assertion failed · 34 verified, 1 errors', { s: 13, c: 'r', m: 1 })) +
        frag(4, rs(380, 408, ['assert(forall |k| #[trigger] tree_map@.dom().contains(k) ==>', '    tree_map2@[k].int_value == tree_map@[k].int_value);'], { s: 14, gut: 'pp' }) + check(925, 444, 'g', 26) +
          t(500, 530, 'Exactly what each clone promises, through every key, and not one fact more.', { a: 'middle', s: 17, w: 600 }));
      function y2(y) { return y + 80; }
    } });

  add({ s: 9, ti: 'Implementing it', b: '7.10',
    tech: 'Left: Node::clone from 20b_generic_trigger (right child\'s match elided "…"): key copied, value cloned, children cloned by an inline match, then a teal proof block. Step 1: the proof block lit. Step 2: proof removed (28): right card red: postcondition not satisfied under self.well_formed() ==> res.well_formed(), 34 verified, 1 errors. Step 3: grey caption + red stamp: TreeMap::clone builds a tree, so the invariant is checked; use_type_invariant(self) first (24). Step 4: grey caption + red stamp: children through Option::clone are rejected as a possible cycle; match by hand (23).',
    mo: ['Node::clone: recursive.', 'A proof block: the children’s key sets match.', 'Remove it: well-formedness fails.', 'TreeMap::clone builds a tree: use_type_invariant first.', 'Option::clone: rejected as a cycle; match by hand.'],
    vo: "The implementation is recursive. A node's clone copies the key, clones the value, and clones each child. {s1} A short proof block tells the solver the children's key sets match, which keeps the copy well-formed. {s2} Remove it, and the well-formedness promise fails. {s3} The tree's clone builds a new TreeMap, so the type invariant is checked there too. It calls use type invariant on the original first; without that, the new tree may fail its invariant. {s4} And the children are cloned by a hand-written match. Going through Option's clone is rejected as a possible cycle, a definition that might not terminate.",
    why: 'How the clone is proved, and two traps on the way.',
    svg: () => {
      const code = ['fn clone(&self) -> (res: Self)                     // Node::clone', '    ensures', '        self.well_formed() ==> res.well_formed(), …', '{', '    let res = Node {', '        key: self.key,', '        value: self.value.clone(),',
        '        left: (match &self.left {', '            Some(node) => Some(Box::new((&**node).clone())),', '            None => None,', '        }),', '        right: (match &self.right { … }),', '    };', '    proof {',
        '        assert(Node::optional_as_map(res.left).dom() =~=', '            Node::optional_as_map(self.left).dom());', '        assert(Node::optional_as_map(res.right).dom() =~=', '            Node::optional_as_map(self.right).dom());', '    }', '    return res;', '}'];
      const Y = 70, X = 610;
      const red = (y, rows) => rows.map((r, i) => t(X + 16, y + i * 20, r, { s: 14, m: 1, c: 'r' })).join('');
      return hd('Implementing it') + rs(30, Y, code, { s: 14, gut: 'esseeeeeeeeeepppppee' }) + [5, 6, 7].map(i => hlb(30, Y, code, i, 'ex')).join('') +
        frag(1, [13, 14, 15, 16, 17, 18].map(i => hlb(30, Y, code, i, 'pf')).join('') + t(40, 540, 'the proof block: the children’s key sets match', { s: 15, c: 'pf', w: 700 })) +
        frag(2, hlb(30, Y, code, 2, 'r') + box(X, 92, 350, 90, 'r', { fo: 0.06 }) + red(118, ['error: postcondition not satisfied', 'without the proof block']) + t(X + 16, 166, '34 verified, 1 errors', { s: 14, m: 1, c: 'r' })) +
        frag(3, box(X, 202, 350, 140, 'k', { fo: 0.04 }) + t(X + 16, 226, 'TreeMap::clone builds a tree,', { s: 15 }) + t(X + 16, 248, 'so the invariant is checked:', { s: 15 }) + t(X + 16, 272, 'use_type_invariant(self) first', { s: 14, m: 1, c: 'pf' }) +
          red(298, ['error: constructed value may fail', 'to meet its declared type invariant'])) +
        frag(4, box(X, 362, 350, 150, 'k', { fo: 0.04 }) + t(X + 16, 386, 'Children through Option::clone', { s: 15 }) + t(X + 16, 408, 'are rejected as a possible cycle:', { s: 15 }) + t(X + 16, 430, 'match by hand', { s: 15, c: 'pf', w: 700 }) +
          red(456, ['error: found a cyclic self-reference', 'in a definition, which may result', 'in nontermination']));
    } });

  /* ============ S10 · References in a Vec ============ */
  add({ s: 10, ti: 'Three arrows in a box', b: '7.11',
    tech: 'Left: vec_with_mut_refs as first written (25_gen_vec_noresolve, blank lines removed). Right: slots a, b, c holding 0; a Vec tray below holding three arrows up into them, each with a sealed envelope. Step 1: *v[i] = 1 writes 1 through one arrow (i cursor). Step 2: all three asserts red; terminal: assertion failed ×3 (one shown), 35 verified, 1 errors. Step 3: a stamp on the tray: has_resolved(v), "nothing will write through this Vec again", but the arrows\' envelopes stay sealed.',
    mo: ['Three locals, and a Vec of &mut to them.', 'Write 1 through v[i].', 'All three asserts fail.', 'Verus learns has_resolved(v): the stamp is on the tray.'],
    vo: "A container can hold mutable references, too. Here's the idea with a Vec. Three locals, a, b and c, all zero, and a Vec holding a mutable reference to each. {s1} Write one through the Vec, at index i. {s2} Then assert the three values. All three asserts fail, though they're obviously true. {s3} Here's why. For a plain mutable reference, Verus finds its last use and adds a resolution assumption, has resolved, which lets the written value flow back to the variable. Here the references live inside v, so what Verus learns is has resolved of v: nothing will write through this Vec again. The stamp is on the tray, not on the arrows.",
    why: 'The resolution assumption, and why it stops at the container.',
    svg: () => {
      const code = ['fn vec_with_mut_refs(i: usize)', '    requires 0 <= i < 3', '{', '    let mut a = 0;', '    let mut b = 0;', '    let mut c = 0;', '    let mut v = vec![&mut a, &mut b, &mut c];', '    *v[i] = 1;',
        '    assert(i == 0 ==> (a, b, c) == (1, 0, 0));', '    assert(i == 1 ==> (a, b, c) == (0, 1, 0));', '    assert(i == 2 ==> (a, b, c) == (0, 0, 1));', '}'];
      const Y = 76, xs = [620, 730, 840];
      return hd('Three arrows in a box') + rs(30, Y, code, { s: 14, gut: 'esseeeeepppe' }) +
        xs.map((x, i) => box(x - 30, 120, 60, 44, 'ex', { fo: 0.12 }) + t(x, 112, 'abc'[i], { a: 'middle', s: 15, m: 1, c: 'd' }) + (i === 1 ? fragOut(1, t(x, 149, '0', { a: 'middle', s: 18, m: 1, w: 700 })) : t(x, 149, '0', { a: 'middle', s: 18, m: 1, w: 700 }))).join('') +
        box(580, 270, 300, 50, 's', { fo: 0.1, rx: 8 }) + t(890, 300, 'v', { s: 16, m: 1, c: 's', w: 700 }) +
        xs.map(x => arr(x, 270, x, 168, 'ex', { sw: 2.5 }) + env(x + 24, 220, { w: 26, h: 18 })).join('') +
        frag(1, hlb(30, Y, code, 7, 'a') + t(730, 149, '1', { a: 'middle', s: 18, m: 1, w: 700, c: 'a' }) + t(730, 352, 'i', { a: 'middle', s: 16, m: 1, c: 'a', w: 700 }) + arr(730, 340, 730, 324, 'a', { sw: 2 })) +
        frag(2, [8, 9, 10].map(i => hlb(30, Y, code, i, 'r') + cross(470, LY(Y, i) + 8, 'r', 22)).join('') +
          term(30, 360, 520, [R('error: assertion failed'), '677 |     assert(i == 0 ==> (a, b, c) == (1, 0, 0));', DM('… and the same under the other two asserts'), 'verification results:: 35 verified, 1 errors'])) +
        frag(3, stamp(730, 412, 'has_resolved(v)', 'a', { s: 18, r: -4 }) + t(730, 470, 'nothing will write through this Vec again', { a: 'middle', s: 15, c: 'a' }) +
          t(730, 500, 'the stamp is on the tray, not on the arrows', { a: 'middle', s: 15, c: 'd' }));
    } });

  add({ s: 10, ti: 'One rule, three mentions', b: '7.11',
    tech: 'Top: axiom_vec_has_resolved as printed in vstd (the two trigger terms has_resolved::<Vec<T>>(vec) and vec@[i] in gold; broadcast, on by default). Bottom left: the fixed vec_with_mut_refs (20b_generic_trigger), three assert(has_resolved(v[k])) lines (teal) appearing at step 1. Right: the tray picture; step 2: the stamp moves from the tray onto each arrow, each envelope opens, the value flows back. Step 3: the three asserts green. Step 4: caption.',
    mo: ['A Vec axiom: resolved Vec, resolved elements.', 'Mention each element.', 'Each mention fires the rule; envelopes open.', 'All three asserts verify.', 'Only for the elements you mention.'],
    vo: "Getting from the Vec to its elements takes a standard-library axiom, on by default: if a Vec is resolved, so is each element. {s1} Its triggers are the resolved Vec and an element, v at i. So three lines that each mention one element are enough. {s2} Each mention fires the rule, and the stamp moves from the tray onto that arrow. Its envelope opens, and the value flows back into a, b or c. {s3} All three asserts verify. {s4} Resolved container, resolved contents: but only for the elements you mention.",
    why: 'How a container\'s resolution reaches its elements, via triggers.',
    svg: () => {
      const ax = ['pub broadcast axiom fn axiom_vec_has_resolved<T>(vec: Vec<T>, i: int)', '    ensures', '        0 <= i < vec.len() ==> has_resolved::<Vec<T>>(vec) ==> has_resolved(vec@[i]);'];
      const code = ['*v[i] = 1;', '+1assert(has_resolved(v[0]));', '+1assert(has_resolved(v[1]));', '+1assert(has_resolved(v[2]));', 'assert(i == 0 ==> (a, b, c) == (1, 0, 0));', 'assert(i == 1 ==> (a, b, c) == (0, 1, 0));', 'assert(i == 2 ==> (a, b, c) == (0, 0, 1));'];
      const Y = 76, Y2 = 210, xs = [640, 750, 860], L2 = ax[2];
      const c0 = L2.indexOf('has_resolved::'), c1 = c0 + 'has_resolved::<Vec<T>>(vec)'.length, d0 = L2.indexOf('vec@[i]'), d1 = d0 + 7;
      return hd('One rule, three mentions') + rs(30, Y, ax, { s: 14, gut: 'sss' }) + span(30, Y, 2, c0, c1) + span(30, Y, 2, d0, d1) + t(800, 176, 'gold: its triggers', { s: 14, c: 'a' }) +
        rs(30, Y2, code, { s: 14, gut: 'epppppp' }) +
        xs.map((x, i) => box(x - 28, 232, 56, 40, 'ex', { fo: 0.12 }) + t(x, 226, 'abc'[i], { a: 'middle', s: 15, m: 1, c: 'd' }) + t(x, 258, i === 1 ? '1' : '0', { a: 'middle', s: 17, m: 1, w: 700 })).join('') +
        box(600, 380, 300, 46, 's', { fo: 0.1, rx: 8 }) + t(910, 408, 'v', { s: 16, m: 1, c: 's', w: 700 }) +
        xs.map(x => arr(x, 380, x, 276, 'ex', { sw: 2.5 })).join('') +
        fragOut(2, xs.map(x => env(x + 22, 330, { w: 26, h: 18 })).join('')) +
        frag(1, [1, 2, 3].map(i => hlb(30, Y2, code, i, 'pf')).join('')) +
        frag(2, xs.map(x => env(x + 22, 330, { w: 26, h: 18, open: 1, c: 'g' }) + t(x - 8, 334, '✓', { s: 14, c: 'g', a: 'end', w: 800 })).join('') + t(750, 456, 'has_resolved(v[0]), (v[1]), (v[2])', { a: 'middle', s: 14, m: 1, c: 'a' })) +
        frag(3, [4, 5, 6].map(i => check(470, LY(Y2, i) + 8, 'g', 22)).join('') + t(30, 400, 'verification results:: 35 verified, 0 errors', { s: 14, m: 1, c: 'g' })) +
        frag(4, box(30, 480, 930, 54, 'a', { fo: 0.07 }) + t(495, 513, 'Resolved container, resolved contents: but only for the elements you mention.', { a: 'middle', s: 18, c: 'a', w: 700 }));
    } });

  /* ============ S11 · A resolution lemma for the tree ============ */
  add({ s: 11, ti: 'From the tree down to one value', b: '7.12',
    tech: 'Left: lemma_node_has_resolved from 20b_generic_trigger. Right: a vertical chain: a TreeMap box with a gold has_resolved stamp; step 1: it falls through three small gates (struct field → Some → Box) to the root node (Verus\'s automatic axioms; checked in 40_resolved_axioms.rs). Step 2: below the root, the tree 0 → 1 → 2 with values &mut a, &mut b, &mut c; teal recursive-call arrows carry the stamp down to key k; decreases node. Step 3: body emptied (41): terminal postcondition not satisfied under has_resolved(node.as_map()[k]), 34 verified, 1 errors.',
    mo: ['A TreeMap of &mut values needs its own law.', 'Free: struct field, Some, Box: down to the root.', 'Down to key k: an induction, one call per level.', 'Empty the body: the postcondition fails.'],
    vo: "A tree of mutable references needs the same kind of law: if the map is resolved, so is the value at each key. This one you prove. {s1} Part of it is free. For every struct and enum, Verus emits has-resolved axioms for its fields. So from the TreeMap you reach its root field, through Some, through the Box, to the root node. One step per type. {s2} From there, the key could be anywhere below. So the lemma recurses: key on the left, call yourself on the left child; on the right, the right child. Decreases node makes it an induction. {s3} Empty the body, and the postcondition fails. Going down a tree of any depth is an induction, and you write it once.",
    why: 'The resolution lemma: automatic one-step axioms plus an induction.',
    svg: () => {
      const code = ['proof fn lemma_node_has_resolved<K: TotalOrdered, V>(node: Node<K, V>, k: K)', '    requires', '        has_resolved(node),', '        node.as_map().dom().contains(k),', '    ensures', '        has_resolved(node.as_map()[k])', '    decreases node,', '{',
        '    if node.left.is_some() && node.left.unwrap().as_map().dom().contains(k) {', '        lemma_node_has_resolved(*node.left.unwrap(), k);', '    }', '    if node.right.is_some() && node.right.unwrap().as_map().dom().contains(k) {', '        lemma_node_has_resolved(*node.right.unwrap(), k);', '    }', '}'];
      const Y = 70, X = 880, T0 = X - 30;
      const gate = (y, l) => box(X - 60, y, 120, 26, 's', { fo: 0.1, rx: 6, l, ls: 13, lm: 1 });
      return hd('From the tree down to one value') + rs(30, Y, code, { s: 13, gut: 'ppppppppppppppp' }) +
        box(X - 60, 118, 120, 34, 'ex', { fo: 0.12, l: 'TreeMap', ls: 15, lm: 1 }) + t(X - 70, 140, 'has_resolved', { s: 14, m: 1, c: 'a', a: 'end' }) +
        frag(1, gate(166, 'struct field') + gate(204, 'Some') + gate(242, 'Box') + arr(X, 152, X, 166, 'a', { sw: 2 }) + arr(X, 192, X, 204, 'a', { sw: 2 }) + arr(X, 230, X, 242, 'a', { sw: 2 }) + arr(T0 + 10, 268, T0 + 4, 284, 'a', { sw: 2 }) +
          cap(X - 70, 202, 'free: one', { s: 14, a: 'end' }) + cap(X - 70, 222, 'step per type', { s: 14, a: 'end' })) +
        nd(T0, 302, '0', { w: 44 }) + ed([T0, 302], [T0 + 40, 362]) + nd(T0 + 40, 362, '1', { w: 44 }) + ed([T0 + 40, 362], [T0 + 80, 422]) + nd(T0 + 80, 422, '2', { w: 44 }) +
        t(T0 - 28, 308, '&mut a', { s: 13, m: 1, c: 'p', a: 'end' }) + t(T0 + 12, 368, '&mut b', { s: 13, m: 1, c: 'p', a: 'end' }) + t(T0 + 52, 428, '&mut c', { s: 13, m: 1, c: 'p', a: 'end' }) +
        frag(2, [9, 12].map(i => hlb(30, Y, code, i, 'pf', 13)).join('') + hlb(30, Y, code, 6, 'pf', 13) + path(`M${T0 + 26} 300 C${T0 + 60} 300 ${T0 + 70} 330 ${T0 + 62} 344`, 'pf', { sw: 2.5 }) + path(`M${T0 + 66} 360 C${T0 + 100} 360 ${T0 + 110} 390 ${T0 + 102} 404`, 'pf', { sw: 2.5 }) +
          t(845, 476, 'one recursive call per level', { s: 14, c: 'pf', a: 'middle' }) + t(845, 496, 'decreases node: induction', { s: 14, c: 'pf', a: 'middle' })) +
        frag(3, [8, 9, 10, 11, 12, 13].map(i => strike(30, Y, i, 4, code[i].length, 13)).join('') + term(30, 430, 640, [R('error: postcondition not satisfied'), '639 |         has_resolved(node.as_map()[k])', 'verification results:: 34 verified, 1 errors']));
    } });

  add({ s: 11, ti: 'Your turn: two lemmas out of three', b: '7.12',
    tech: 'Left: tree_map_with_mut_refs from 20b_generic_trigger, three lemma calls; green checks on the three asserts (mo 0). Step 1: the third lemma call struck (27_gen_tree_two_lemmas); the checks fade. Step 2: the question on the right; ring (pause beat 3). Step 3: reveal: all three asserts red ✗; terminal: assertion failed under all three, 34 verified, 1 errors. ' + PAUSE,
    mo: ['The client: three lemma calls, verified.', 'Delete the lemma call for key 2.', 'Which of the three asserts verify?', 'None of them.'],
    vo: "Here's the client. Three locals, a tree mapping zero, one and two to mutable references to them, a write through get mut at key i, then the lemma for each key, and the three asserts. It verifies. {s1} Now delete the third lemma call. {s2} The lemma is called for keys zero and one, but not two. Which of the three asserts verify? <gap 4> {s3} None of them. All three fail.",
    why: 'Pause beat 3: resolution has to reach every value an assert mentions.',
    svg: () => {
      const code = ['fn tree_map_with_mut_refs(i: u64)', '    requires 0 <= i < 3', '{', '    let mut a = 0;', '    let mut b = 0;', '    let mut c = 0;', '    let mut tree_map = TreeMap::<u64, &mut u64>::new();', '    tree_map.insert(0, &mut a);', '    tree_map.insert(1, &mut b);', '    tree_map.insert(2, &mut c);',
        '    **tree_map.get_mut(i).unwrap() = 1;', '    proof {', '        lemma_tree_map_has_resolved(tree_map, 0);', '        lemma_tree_map_has_resolved(tree_map, 1);', '        lemma_tree_map_has_resolved(tree_map, 2);', '    }',
        '    assert(i == 0 ==> (a, b, c) == (1, 0, 0));', '    assert(i == 1 ==> (a, b, c) == (0, 1, 0));', '    assert(i == 2 ==> (a, b, c) == (0, 0, 1));', '}'];
      const Y = 70;
      return hd('Your turn: two lemmas out of three') + rs(30, Y, code, { s: 14, gut: 'esseeeeeeeepppppppppe' }) + [12, 13, 14].map(i => hlb(30, Y, code, i, 'pf')).join('') +
        fragOut(1, [16, 17, 18].map(i => check(520, LY(Y, i) + 8, 'g', 22)).join('') + t(560, LY(Y, 17) + 6, '35 verified, 0 errors', { s: 14, m: 1, c: 'g' })) +
        frag(1, strike(30, Y, 14, 8, 49) + t(520, LY(Y, 14) + 5, '← deleted', { s: 15, c: 'r', w: 700 })) +
        frag(2, t(770, 270, 'Called for keys 0 and 1,', { a: 'middle', s: 18 }) + t(770, 296, 'but not for 2.', { a: 'middle', s: 18 })) + pause(2, 'Which asserts verify?', 770, 340) +
        frag(3, [16, 17, 18].map(i => hlb(30, Y, code, i, 'r') + cross(520, LY(Y, i) + 8, 'r', 22)).join('') + stamp(770, 410, 'NONE', 'r', { s: 26 }) +
          t(560, 500, 'assertion failed ×3 · 34 verified, 1 errors', { s: 14, m: 1, c: 'r' }));
    } });

  add({ s: 11, ti: 'Why none of them', b: '7.12',
    tech: 'Top: the three asserts, large, with c highlighted gold in every tuple. Right of them: slots a, b, c; the arrows from the tree\'s values; a and b\'s envelopes open (green), c\'s sealed with a gold "?". Step 3: the third lemma line typed back; all three asserts green; c\'s envelope opens. Step 4: a closing band over the split-screen motif: tree | map, the contracts on the right, proofs that the left keeps up.',
    mo: ['What does each assert talk about?', 'All three name c.', 'c’s borrow isn’t known to be done.', 'Put the line back: all three verify.', 'Contracts on the right, proofs that the left keeps up.'],
    vo: "Look at what each assert talks about. {s1} Every one of them names all three variables, including c. {s2} Without the lemma for key two, nothing says c's borrow is finished, so its envelope stays sealed. So c could be anything, even when i is zero. {s3} Put the line back, and all three verify. {s4} The map view, the type invariant, the order, the clone, and now the stored borrows: each one was a contract on the right-hand side, and a proof that the left-hand side keeps up.",
    why: 'Explains the pause-beat answer, and closes the case study.',
    svg: () => {
      const as = ['assert(i == 0 ==> (a, b, c) == (1, 0, 0));', 'assert(i == 1 ==> (a, b, c) == (0, 1, 0));', 'assert(i == 2 ==> (a, b, c) == (0, 0, 1));'];
      const Y = 84, s = 16, ci = as[0].indexOf('c)');
      const xs = [700, 790, 880];
      return hd('Why none of them') + rs(30, Y, as, { s, gut: 'ppp' }) +
        frag(1, [0, 1, 2].map(i => span(30, Y, i, ci, ci + 1, 'a', s, 0.4)).join('') + t(30, 200, 'every assert names c', { s: 16, c: 'a', w: 700 })) +
        xs.map((x, i) => box(x - 28, 96, 56, 40, 'ex', { fo: 0.12 }) + t(x, 90, 'abc'[i], { a: 'middle', s: 15, m: 1, c: 'd' }) + t(x, 123, i === 2 ? '?' : (i === 0 ? '1' : '0'), { a: 'middle', s: 17, m: 1, w: 700, c: i === 2 ? 'a' : 'i' }) + arr(x, 236, x, 140, 'ex', { sw: 2 })).join('') +
        env(722, 190, { w: 26, h: 18, open: 1, c: 'g' }) + env(812, 190, { w: 26, h: 18, open: 1, c: 'g' }) + fragOut(3, env(902, 190, { w: 26, h: 18, c: 'a' })) +
        frag(2, t(640, 268, 'c’s borrow: not known to be done', { s: 15, c: 'a', w: 700 }) + t(640, 290, 'so c could be anything, even when i == 0', { s: 15, c: 'd' })) +
        frag(3, env(902, 190, { w: 26, h: 18, open: 1, c: 'g' }) + rs(30, 236, ['lemma_tree_map_has_resolved(tree_map, 2);'], { s: 15, gut: 'p' }) + [0, 1, 2].map(i => check(470, LY(Y, i, s) + 8, 'g', 24)).join('') +
          t(30, 310, 'all three verify · 35 verified, 0 errors', { s: 15, c: 'g', m: 1 })) +
        frag(4, line(30, 340, 970, 340, 'k', { sw: 1 }) + tlab(40, 366) + mlab(560, 366) + tree(place(220, 390, { 50: [0, 0], 30: [-80, 60], 70: [80, 60] }), [[50, 30], [50, 70]]) +
          wire(330, 430, 550, 430) + mapT(560, 384, [[30, '…'], [50, '…'], [70, '…']], { w: 160 }) +
          t(500, 530, 'Contracts on the right-hand side; proofs that the left-hand side keeps up.', { a: 'middle', s: 18, w: 700 }));
    } });

  /* ============ S12 · Outro ============ */
  add({ s: 12, ti: 'Four ideas, one tree', b: '7.13',
    tech: 'Four recap rows build, each with its colour chip, over a faint tree | map split screen. Step 5: orange padlocks on Box::new and Vec in a corner of the split screen, the one-line tease. Step 6: end card "Verified Rust · video 7 of 9".',
    mo: ['Four ideas, one tree.', 'Specify the view.', 'Put the rule in the type.', 'Generic: prove what the solver used to know.', 'References flow back only when resolved.', 'Under it all: trusted specifications.', 'Verified Rust · video 7 of 9.'],
    vo: "Four ideas, one tree. {s1} Specify the view: a container's contracts are sentences about the map it stands for, and the tree's shape never appears on the interface. {s2} Put the rule in the type: a type invariant is checked whenever a value is built or changed, assumed with use type invariant, and invisible to clients. {s3} Generic means proving what the solver used to know: an order trait carries its lemmas, and clone passes through the value type's own contract. {s4} And references flow back only when resolved, so a container needs a lemma from the container is done, to each element is done. {s5} Every proof here also rests on a few standard-library specifications, like Box new, that Verus trusts without proof. Where that trust starts, and how a real project keeps it small, is a question of its own. {s6} A tree that is a map.",
    why: 'Recap and close.',
    svg: () => {
      const row = (i, c, title, sub, f) => frag(f, box(40, 92 + i * 82, 600, 70, c, { fo: 0.07, rx: 10 }) + `<rect x="40" y="${92 + i * 82}" width="8" height="70" rx="3" fill="${col(c)}"/>` +
        t(64, 120 + i * 82, title, { s: 19, w: 800, c }) + t(64, 147 + i * 82, sub, { s: 14.5 }));
      return hd('Four ideas, one tree') +
        g(tree(place(800, 140, { 50: [0, 0], 30: [-70, 60], 70: [70, 60] }), [[50, 30], [50, 70]]) + mapT(720, 260, [[30, '…'], [50, '…'], [70, '…']], { w: 160 }) + wire(800, 220, 800, 258), { op: 0.45 }) +
        row(0, 'sp', 'Specify the view', 'contracts are sentences about the map; the shape never shows', 1) +
        row(1, 'g', 'Put the rule in the type', 'checked when built or changed; use_type_invariant; swap it out to work', 2) +
        row(2, 'pf', 'Generic: prove what the solver knew', 'a total-order trait carries its lemmas; clone passes V::clone through', 3) +
        row(3, 'a', 'References flow back when resolved', 'a lemma from “the container is done” to “each element is done”', 4) +
        frag(5, trust(700, 400) + t(716, 406, 'Box::new', { s: 15, m: 1, c: 'tr' }) + trust(820, 400) + t(836, 406, 'Vec axiom', { s: 15, m: 1, c: 'tr' }) +
          t(690, 436, 'trusted, not proved: where that', { s: 15, c: 'tr', w: 700 }) + t(690, 456, 'trust starts is its own question', { s: 15, c: 'd' })) +
        frag(6, rect(0, 470, 1000, 93, BG, 1) + t(500, 514, 'A Tree That Is a Map', { a: 'middle', s: 36, w: 800 }) + t(500, 546, 'Verified Rust · video 7 of 9', { a: 'middle', s: 18, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
