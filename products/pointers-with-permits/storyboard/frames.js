/* Storyboard data for "Pointers With Permits": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md §§ 1–10)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a guide, a tutorial, documentation or section names.
   Code on screen follows the checked code (Creusot examples/linked_list.rs at 4e12205; creusot-rs/tutorial solutions at 92351b1). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring,
    R_, C_, PA, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Contracts, briefly', fam: 'pe' },
    { id: 'S2', name: 'The list', fam: 'em' },
    { id: 'S3', name: 'Ghost permissions', fam: 'se' },
    { id: 'S4', name: 'The type invariant', fam: 'ac' },
    { id: 'S5', name: 'The view', fam: 'ge' },
    { id: 'S6', name: 'push_back', fam: 'tr' },
    { id: 'S7', name: 'pop_front', fam: 'er' },
    { id: 'S8', name: 'push_front', fam: 'pe' },
    { id: 'S9', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token: keywords lilac, unsafe rose, types teal, numbers gold, comments dim, macros teal;
  // Creusot: requires gold, ensures green, result lilac, the view operator @ teal
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for', 'as', 'const', 'type', 'forall', 'self']);
  const CK = { requires: 'a', ensures: 'g', result: 'v', unsafe: 'r', trusted: 'r' };
  const RTOK = /(\/\/.*$)|('[a-zα-ω]\b)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*!?)|(\d+\w*)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, lt, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lt) c = RU; else if (str || num) c = 'a'; else if (tok === '@') c = 'c';
      else if (id) { if (CK[id]) c = CK[id]; else if (RKW.has(id)) c = 'v'; else if (/!$/.test(id)) c = 'c'; else if (/^([ui](8|16|32|64|128|size)|bool|Int|[A-Z]\w*)$/.test(id)) c = 'c'; }
      out += c ? `<tspan fill="${col(c)}">${D.e(tok)}</tspan>` : D.e(tok);
      if (RTOK.lastIndex >= S.length) break;
    }
    return `<text x="${x}" y="${y}" font-size="${o.s || 18}" fill="${col('i')}" class="mono" xml:space="preserve" font-weight="500"${o.op != null ? ` opacity="${o.op}"` : ''}>${out}</text>`;
  }
  const rH = (n, s = 18) => 16 + n * s * 1.45 + 12;
  const rcode = (x, y, w, lines, o = {}) => {
    const s = o.s || 18, lh = s * 1.45;
    return R_(x, y, w, rH(lines.length, s), RU, 0.05, { rx: 10, sw: 1.6 }) + lines.map((l, i) => rl(x + 16, y + 16 + i * lh + lh * 0.7, l, { s, op: o.dim && o.dim.includes(i) ? 0.3 : null })).join('');
  };
  const mark = (px, py, s, k, i0, i1, c, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + 16 + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c); };
  const markL = (px, py, s, k, srcLine, c) => { const i0 = srcLine.search(/\S/); return mark(px, py, s, k, i0, srcLine.length, c); };
  const rY = (py, s, k) => py + 16 + k * s * 1.45 + s * 1.45 / 2;

  // a linked list: links [value | next •] joined by blue pointer arrows, last next → null;
  // o.fl: first/last labels above · o.perm: dashed teal permission tickets below (o.pl: 'seq' labels them seq[i]) · o.lw, o.gap, o.lh: sizes
  function chain(x, y, vals, o = {}) {
    const lw = o.lw || 110, lh = o.lh || 56, gap = o.gap || 60, n = vals.length, vs = o.vs || 20;
    let s = '';
    vals.forEach((v, i) => {
      const lx = x + i * (lw + gap), bx = lx + lw * 0.79, cy = y + lh / 2, dv = lx + lw * 0.58;
      const vc = o.vc && o.vc[i] ? o.vc[i] : 'a';
      s += R_(lx, y, lw, lh, vc, 0.08, { rx: 8, sw: 1.8, dash: o.dashL && o.dashL.includes(i) }) + line(dv, y + 6, dv, y + lh - 6, vc, { sw: 1.3 }) +
        t(lx + lw * 0.29, cy + vs * 0.36, v, { a: 'middle', s: vs, m: 1, c: vc, w: 700 }) + C_(bx, cy, 5, 'b', 1, { sw: 0 });
      if (i < n - 1) s += arr(bx, cy, lx + lw + gap, cy, 'b', { sw: 2.2 });
      else if (o.nul !== false) s += line(bx, cy, lx + lw + 22, cy, 'd', { sw: 2 }) + t(lx + lw + 26, cy + 5, 'null', { s: 13, c: 'd', m: 1 });
      if (o.perm) {
        const py = y + lh + 18;
        s += line(lx + lw / 2, y + lh, lx + lw / 2, py, 'c', { sw: 1.4, dash: 1 }) + R_(lx, py, lw, 36, 'c', 0.06, { dash: 1, rx: 6, sw: 1.6 }) +
          t(lx + lw / 2, py + 23, o.pl ? `seq[${i}]` : 'Perm', { a: 'middle', s: 13, c: 'c', m: 1, w: 600 });
      }
    });
    if (o.fl) {
      const c0 = x + lw / 2, c1 = x + (n - 1) * (lw + gap) + lw / 2;
      if (n === 1) s += t(c0, y - 34, 'first, last', { a: 'middle', s: 14, c: 'b', m: 1, w: 700 }) + arr(c0, y - 28, c0, y - 3, 'b', { sw: 2 });
      else s += t(c0, y - 34, 'first', { a: 'middle', s: 14, c: 'b', m: 1, w: 700 }) + arr(c0, y - 28, c0, y - 3, 'b', { sw: 2 }) +
        t(c1, y - 34, 'last', { a: 'middle', s: 14, c: 'b', m: 1, w: 700 }) + arr(c1, y - 28, c1, y - 3, 'b', { sw: 2 });
    }
    return s;
  }
  // a sequence of values: [3, 1, 4] as cells
  const seqv = (x, y, vals, o = {}) => {
    const w = o.w || 46, s = o.s || 20;
    return t(x - 14, y + 31, '[', { s: 30, c: 'd', m: 1 }) + vals.map((v, i) => R_(x + i * (w + 6), y, w, 44, o.c || 'a', 0.1, { rx: 6, sw: 1.5, dash: o.dash && o.dash.includes(i) }) +
      t(x + i * (w + 6) + w / 2, y + 29, v, { a: 'middle', s, m: 1, c: o.c || 'a', w: 700 })).join('') + t(x + vals.length * (w + 6) - 2, y + 31, ']', { s: 30, c: 'd', m: 1 });
  };
  // a permission ticket: dashed teal card
  const permit = (x, y, w, h, title, rows = [], o = {}) => R_(x, y, w, h, 'c', 0.06, { dash: 1, rx: 10, sw: 2 }) + t(x + 18, y + 32, title, { s: o.ts || 18, m: 1, c: 'c', w: 700 }) +
    rows.map((r, i) => t(x + 18, y + 66 + i * 30, r, { s: o.rs || 16, m: 1, c: 'i' })).join('');
  const note = (x, y, w, h, c, l1, l2, o = {}) => box(x, y, w, h, c, { fo: 0.07 }) + t(x + 18, y + 34, l1, { s: o.s1 || 19, w: 700, c: o.c1 || 'i' }) + (l2 ? t(x + 18, y + 64, l2, { s: o.s2 || 16, c: o.c2 || c }) : '');

  /* ---- code on screen ---- */
  const LINK = ['struct Link<T> {', '    value: T,', '    next: *const Link<T>,', '}'];
  const LIST0 = ['pub struct List<T> {', '    first: *const Link<T>,', '    last: *const Link<T>,', '}'];
  const LIST1 = ['pub struct List<T> {', '    first: *const Link<T>,', '    last: *const Link<T>,', '    seq: Ghost<Seq<Perm<*const Link<T>>>>,', '}'];
  const NEW = ['pub fn new() -> List<T> {', '    List { first: std::ptr::null(), last: std::ptr::null(), seq: Seq::new() }', '}'];
  const PB0 = ['pub fn push_back(&mut self, value: T) {', '    let link = Box::new(Link { value, next: std::ptr::null_mut() });', '    let link_ptr = Box::into_raw(link);', '    if self.last.is_null() {',
    '        self.first = link_ptr;', '        self.last = link_ptr;', '    } else {', '        let link_last = unsafe { &mut *(self.last as *mut Link<T>) };', '        link_last.next = link_ptr;', '        self.last = link_ptr;', '    }', '}'];
  const PF0 = ['pub fn pop_front(&mut self) -> Option<T> {', '    if self.first.is_null() {', '        return None;', '    }', '    let link = *unsafe { Box::from_raw(self.first as *mut Link<T>) };',
    '    self.first = link.next;', '    if self.first.is_null() {', '        self.last = std::ptr::null_mut();', '    }', '    Some(link.value)', '}'];
  const INV = ['impl<T> Invariant for List<T> {', '  #[logic(inline)]', '  fn invariant(self) -> bool {', '    pearlite! {', '      (*self.seq == Seq::empty() &&', '       self.first.is_null_logic() &&', '       self.last.is_null_logic())',
    '      ||', '      (self.seq.len() > 0 &&', '       self.first == *self.seq[0].ward() &&', '       self.last  == *self.seq[self.seq.len() - 1].ward() &&', '       (forall<i> 0 <= i && i < self.seq.len() - 1 ==>',
    '           self.seq[i].val().next == *self.seq[i+1].ward()) &&', '       self.seq[self.seq.len() - 1].val().next.is_null_logic())', '    }', '  }', '}'];
  const VIEW = ['impl<T> View for List<T> {', '    type ViewTy = Seq<T>;', '', '    #[logic]', '    fn view(self) -> Self::ViewTy {', '        pearlite! {', '            (*self.seq).map(|ptr_perm| ptr_perm.val().value)', '        }', '    }', '}'];
  const PB = ['#[ensures((^self)@ == (*self)@.snoc(value))]', 'pub fn push_back(&mut self, value: T) {', '    let link = Box::new(Link { value, next: std::ptr::null() });', '    let (link_ptr, link_own) = Perm::from_box(link);',
    '    if self.last.is_null() {', '        self.first = link_ptr;', '        self.last = link_ptr;', '    } else {', '        let link_last = unsafe {', '            Perm::as_mut(', '                self.last as *mut Link<T>',
    '                ghost! {', '                    let off = self.seq.len() - 1int;', '                    self.seq.get_mut(off).unwrap()', '                },', '            )', '        };', '        link_last.next = link_ptr;', '        self.last = link_ptr;', '    }',
    '    ghost! { self.seq.push_back(link_own.into_inner()) };', '}'];
  PB[10] = '                self.last as *mut Link<T>,';
  const PFC = ['#[ensures(match result {', '    None => (*self)@ == Seq::empty() && (^self)@ == Seq::empty(),', '    Some(x) => (*self)@.len() > 0 && x == (*self)@[0]', '                && (^self)@ == (*self)@.tail()', '})]'];
  const PFB = ['pub fn pop_front(&mut self) -> Option<T> {', '    if self.first.is_null() {', '        return None;', '    }', '    let own = ghost! { self.seq.pop_front().unwrap() };',
    '    let link = unsafe { *Perm::to_box(self.first as *mut Link<T>, own) };', '    self.first = link.next;', '    if self.first.is_null() {', '        self.last = std::ptr::null_mut();', '    }', '    Some(link.value)', '}'];
  const PFR = ['#[ensures((^self)@ == (*self)@.cons(value))]', 'pub fn push_front(&mut self, value: T) {', '    let (link_ptr, link_own) = Perm::new(Link { value, next: self.first });', '    self.first = link_ptr;',
    '    if self.last.is_null() {', '        self.last = link_ptr;', '    }', '    ghost! { self.seq.push_front(link_own.into_inner()) };', '}'];

  /* ============ S0 · Cold open ============ */
  const L1 = 'let link_last = unsafe { &mut *(self.last as *mut Link<T>) };';
  add({ s: 0, ti: 'Who checks the unsafe block?', b: '1',
    tech: 'One line of Rust, large: let link_last = unsafe { &mut *(self.last as *mut Link<T>) }; with "unsafe" in rose and the dereference ringed. Step 1: a rose card below: "inside unsafe, you promise: not null · points at a live Link · nothing else is using it". Step 2: a dashed teal permission ticket clips onto the pointer; caption in green "a verifier checks the promise: one permission per pointer".',
    mo: ['One unsafe dereference.', 'What you are promising.', 'A permission per pointer.'],
    vo: "Here's a line of Rust from a linked list. It takes a raw pointer, casts it, and dereferences it, inside an unsafe block. {s1} Inside that block, the compiler stops checking. You are promising, by hand, that the pointer isn't null, that it points at a link that is still alive, and that nothing else is using that link right now. Get any of that wrong, and the program has undefined behaviour. {s2} So who checks the promise? In this video, a verifier does. With Creusot, each raw pointer comes with a permission, a value that only the proof can see, and every dereference has to show the right one.",
    why: 'Names the problem: unsafe code is unchecked by the compiler.',
    svg: () => hd('Who checks the unsafe block?') + R_(40, 100, 920, 70, RU, 0.05, { rx: 10, sw: 1.6 }) + rl(64, 144, L1, { s: 19 }) +
      R_(64 + L1.indexOf('&mut *') * 19 * MW - 4, 116, 'mut *(self.last as *mut Link<T>)'.length * 19 * MW + 20, 38, 'r', 0, { rx: 6, sw: 1.8 }) +
      frag(1, note(40, 210, 560, 190, 'r', 'Inside unsafe, you promise:', '') + t(64, 290, '·  the pointer is not null', { s: 18 }) + t(64, 326, '·  it points at a Link that is still alive', { s: 18 }) + t(64, 362, '·  nothing else is using that Link', { s: 18 }) +
        t(320, 440, 'the compiler does not check any of it', { a: 'middle', s: 16, c: 'r' })) +
      frag(2, permit(660, 210, 300, 150, 'Perm', ['ward: the pointer', 'val:  the Link'], {}) + arr(810, 210, 700, 172, 'c', { sw: 2, dash: 1 }) +
        t(810, 410, 'one permission per pointer', { a: 'middle', s: 18, c: 'g', w: 700 }) + t(810, 440, 'checked by Creusot', { a: 'middle', s: 16, c: 'g' })) });

  add({ s: 0, ti: 'Title: Pointers With Permits', b: '1',
    tech: 'Title "Pointers With Permits" large; subtitle "Verifying unsafe code with Creusot". Step 1: four numbered stops joined by arrows: 1 permissions · 2 an invariant · 3 a view · 4 three methods.',
    mo: ['Pointers With Permits.', 'Four stops.'],
    vo: "Pointers with permits. {s1} We'll take a linked list built on raw pointers and prove it correct in four moves. Give every pointer a permission. Tie the permissions to the pointers with an invariant. Describe the list as a plain sequence of values. And then verify its three methods.",
    why: 'A road map with four stops.',
    svg: () => {
      const stops = [['permissions', 'c'], ['an invariant', 'a'], ['a view', 'g'], ['three methods', 'v']];
      return t(500, 160, 'Pointers With Permits', { a: 'middle', s: 58, w: 800 }) + t(500, 206, 'Verifying unsafe code with Creusot', { a: 'middle', s: 22, c: 'd' }) +
        frag(1, stops.map(([s, c], i) => C_(155 + i * 230, 320, 26, c, 0.18, { sw: 2.2 }) + t(155 + i * 230, 329, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) +
          t(155 + i * 230, 386, s, { a: 'middle', s: 18, w: 600 }) + (i < 3 ? arr(185 + i * 230, 320, 355 + i * 230, 320, 'd', { sw: 1.6 }) : '')).join(''));
    } });

  /* ============ S1 · Contracts, briefly ============ */
  const BUMP = ['#[requires((*v)@ < u32::MAX@)]', '#[ensures((^v)@ == (*v)@ + 1)]', 'pub fn bump(v: &mut u32) {', '    *v += 1;', '}'];
  add({ s: 1, ti: 'Contracts, in thirty seconds', b: '2',
    tech: 'Left: a Rust panel, bump(v: &mut u32) with #[requires((*v)@ < u32::MAX@)] and #[ensures((^v)@ == (*v)@ + 1)]. Labels right: requires (gold) "what every caller promises"; ensures (green) "what the function promises back"; "result: the value returned" (lilac). Step 1: the @ signs ringed teal, label "@ : the view, a value as mathematics". Step 2: a timeline under the code: *v at the call, ^v when the borrow ends.',
    mo: ['requires and ensures.', 'The view.', 'Before and after.'],
    vo: "First, a quick refresher on contracts. A contract sits on a function as attributes. Requires is what every caller must promise. Ensures is what the function promises back, and inside it, result names the value returned. {s1} The at sign is the view: the logical model of a value. For a machine integer, that's its mathematical value. For our list, it'll be the sequence of its elements. {s2} And a mutable borrow has two moments worth talking about. Star v is the value when the call starts. Hat v is the value when the borrow ends, after the function is done with it. So a contract can say exactly how a method changes its argument.",
    why: 'The notation the rest of the video uses, including * and ^ for mutable borrows.',
    svg: () => hd('Contracts, in thirty seconds') + rcode(40, 80, 470, BUMP, { s: 19 }) +
      markIn(40, 80, 19, 0, BUMP[0], 'requires', 'a') + markIn(40, 80, 19, 1, BUMP[1], 'ensures', 'g') +
      t(560, 112, 'what every caller promises', { s: 17, c: 'a', w: 600 }) + t(560, 140, 'what the function promises back', { s: 17, c: 'g', w: 600 }) + t(560, 168, 'result: the value returned', { s: 15, c: 'v' }) +
      frag(1, [0, 1].map(k => [...BUMP[k]].map((ch, i) => ch === '@' ? mark(40, 80, 19, k, i, i + 1, 'c') : '').join('')).join('') + t(560, 222, '@  the view: a value as mathematics', { s: 17, c: 'c', w: 600 })) +
      frag(2, line(80, 400, 900, 400, 's', { sw: 2 }) + C_(140, 400, 8, 'a', 1, { sw: 0 }) + C_(840, 400, 8, 'g', 1, { sw: 0 }) + R_(300, 380, 400, 40, '#16181d', 1, { rx: 8, sw: 0 }) + R_(300, 380, 400, 40, 'd', 0.08, { rx: 8, sw: 1.2 }) + t(500, 406, 'the function runs', { a: 'middle', s: 16, c: 'd' }) +
        t(140, 370, '*v', { a: 'middle', s: 22, m: 1, c: 'a', w: 700 }) + t(140, 446, 'at the call', { a: 'middle', s: 16, c: 'a' }) +
        t(840, 370, '^v', { a: 'middle', s: 22, m: 1, c: 'g', w: 700 }) + t(840, 446, 'when the borrow ends', { a: 'middle', s: 16, c: 'g' })) });

  /* ============ S2 · The list ============ */
  add({ s: 2, ti: 'A queue with two ends', b: '3',
    tech: 'A chain of three links [3|•]→[1|•]→[4|•]→ null: values gold, next pointers blue. Step 1: "first" and "last" arrows point down at the two ends. Step 2: three pills: push_back (at the back), pop_front (at the front), push_front; a rose note "two ways to reach the last link: safe Rust says no".',
    mo: ['Links, joined by pointers.', 'first and last.', 'Why raw pointers.'],
    vo: "Here's the data structure. A linked list is a chain of links. Each link holds a value, and a raw pointer to the next link. The last one's pointer is null. {s1} The list itself keeps two pointers: first, to the front link, and last, to the back one. {s2} With both ends in hand, push back and pop front each take constant time, so it makes a good queue, and push front is constant time too. But the last link is now reachable two ways, through last and through the link before it, and one of those paths has to change it. That kind of sharing is just what safe Rust rules out. So this list is written with raw pointers, and unsafe.",
    why: 'The shape of the structure, and why it needs raw pointers.',
    svg: () => hd('A queue with two ends') + chain(220, 190, ['3', '1', '4']) +
      frag(1, chain(220, 190, ['3', '1', '4'], { fl: 1 })) +
      frag(2, pill(130, 330, 'pop_front: take from here', 'b', { s: 15 }) + pill(560, 330, 'push_back: add here', 'g', { s: 15 }) + pill(130, 376, 'push_front: or add here', 'v', { s: 15 }) +
        note(130, 440, 740, 80, 'r', 'The last link is reachable two ways, and one of them must change it.', 'safe Rust forbids that sharing: so, raw pointers and unsafe', { s1: 17 })) });

  add({ s: 2, ti: 'Two structs', b: '3',
    tech: 'Left: Rust panels for struct Link<T> { value: T, next: *const Link<T> } and pub struct List<T> { first, last: *const Link<T> }. Step 1: next highlighted blue, label "may be null: the end"; first and last highlighted blue, label "both null when empty".',
    mo: ['Link and List.', 'Pointers that may be null.'],
    vo: "In code, that's two structs. A link has a value of type T, and next, a const raw pointer to another link. The list has first and last, two more raw pointers. {s1} Any of these can be null. A null next marks the end of the chain, and an empty list has both first and last null. That's all the data there is at run time.",
    why: 'The real types the proof will talk about.',
    svg: () => hd('Two structs') + rcode(40, 90, 480, LINK, { s: 19 }) + rcode(40, 260, 480, LIST0, { s: 19 }) +
      frag(1, markIn(40, 90, 19, 2, LINK[2], 'next: *const Link<T>', 'b') + markIn(40, 260, 19, 1, LIST0[1], 'first: *const Link<T>', 'b') + markIn(40, 260, 19, 2, LIST0[2], 'last: *const Link<T>', 'b') +
        t(560, 175, 'null marks the end of the chain', { s: 17, c: 'b', w: 600 }) + t(560, 345, 'both null when the list is empty', { s: 17, c: 'b', w: 600 })) });

  add({ s: 2, ti: 'Three risky operations', b: '3',
    tech: 'Two Rust panels, stacked: the starting push_back and pop_front. Step 1: Box::into_raw lit gold and the dereference &mut *(self.last as *mut Link<T>) lit rose, in push_back. Step 2: Box::from_raw lit gold in pop_front. Step 3: right, a card "#[trusted]  // TODO: Remove this" with the attribute struck: "delete it, then prove".',
    mo: ['Two methods as written.', 'Allocate, then dereference.', 'Back into a box.', 'Take off #[trusted].'],
    vo: "Each method has a pointer operation that the compiler can't check, and they come in three kinds. {s1} Push back allocates a link in a box, and turns it into a raw pointer with box into raw. Then it dereferences last, to update that link's next field. {s2} Pop front goes the other way. Box from raw turns the first pointer back into a box, so the link can be taken out, and the memory freed. {s3} In the starting code, each method is marked trusted, which tells Creusot to take it on faith, without checking anything. To verify a method, you delete that marker, and then the proof has to go through.",
    why: 'Pins the three operations the permissions will replace.',
    svg: () => {
      const s = 12, y2 = 314;
      return hd('Three risky operations') + rcode(30, 64, 560, PB0, { s }) + rcode(30, y2, 560, PF0, { s }) +
        frag(1, markIn(30, 64, s, 2, PB0[2], 'Box::into_raw', 'a') + markIn(30, 64, s, 7, PB0[7], '&mut *(self.last as *mut Link<T>)', 'r')) +
        frag(2, markIn(30, y2, s, 4, PF0[4], 'Box::from_raw', 'a')) +
        frag(3, box(640, 200, 330, 130, 'r', { fo: 0.06 }) + rl(660, 244, '#[trusted]', { s: 20 }) + line(656, 238, 790, 238, 'r', { sw: 3 }) + t(660, 276, '// TODO: Remove this', { s: 15, m: 1, c: 'd' }) +
          t(660, 312, 'delete it, then prove', { s: 17, c: 'g', w: 700 }));
    } });

  /* ============ S3 · Ghost permissions ============ */
  add({ s: 3, ti: 'A permission per pointer', b: '4',
    tech: 'Centre: a large dashed teal ticket titled Perm<*const Link<T>>. Step 1: two rows appear: ward() → "the pointer it protects" (blue arrow to a pointer dot), val() → "the value it points to: a Link" (gold link box). Step 2: a rule line under it: "to dereference p, show a Perm whose ward is p".',
    mo: ['A permission.', 'Ward and val.', 'The rule.'],
    vo: "To check those operations, Creusot uses ghost permissions. A permission is a token that goes with one pointer. For our links, its type is Perm of const Link of T. {s1} It holds two things. The ward is the pointer it protects. The val is the value that pointer points to: here, a whole link, with its value and its next pointer. {s2} And holding the permission is what lets you use the memory. To dereference a pointer, you have to show a permission, and its ward has to be that very pointer.",
    why: 'What a permission is, in the terms the code uses: ward and val.',
    svg: () => hd('A permission per pointer') + permit(220, 100, 560, 210, 'Perm<*const Link<T>>', [], { ts: 24 }) +
      frag(1, t(250, 190, 'ward()', { s: 20, m: 1, c: 'b', w: 700 }) + arr(340, 184, 420, 184, 'd', { sw: 1.6 }) + t(436, 190, 'the pointer it protects', { s: 18 }) + C_(730, 184, 7, 'b', 1, { sw: 0 }) +
        t(250, 252, 'val()', { s: 20, m: 1, c: 'a', w: 700 }) + arr(340, 246, 420, 246, 'd', { sw: 1.6 }) + t(436, 252, 'what it points to: a Link', { s: 18 }) + chain(660, 228, ['v'], { lw: 90, lh: 40, vs: 16, nul: false })) +
      frag(2, note(160, 360, 680, 100, 'g', 'To dereference p, show a Perm whose ward is p.', 'no permission, no dereference', { s1: 21 })) });

  add({ s: 3, ti: 'Two rules', b: '4',
    tech: 'Two cards. Step 1, left (teal): "can\'t be copied": one ticket, and a second ghosted copy crossed in rose; "ownership tracks aliasing"; dim aside "a points-to assertion, as a Rust value". Step 2, right (green): "ghost": the ticket dashed, "erased when compiled: no run-time cost".',
    mo: ['Two rules make it work.', 'No copies.', 'Ghost.'],
    vo: "Two rules make permissions work. {s1} First, a permission can't be copied. There is exactly one for each pointer, so Rust's ordinary ownership rules now do the alias tracking: whoever holds the permission is the only one who can use the pointer. If you know separation logic, it's the points-to assertion, made into a Rust value. {s2} Second, permissions are ghost. They exist only for the proof. When the code is compiled normally, they're erased, so they cost nothing at run time.",
    why: 'Why permissions are sound (unique) and free (ghost).',
    svg: () => hd('Two rules') +
      frag(1, box(40, 100, 440, 360, 'c', { fo: 0.04 }) + t(70, 146, "can't be copied", { s: 24, w: 800, c: 'c' }) + permit(70, 180, 170, 90, 'Perm', [], {}) +
        R_(270, 180, 170, 90, 'd', 0.02, { dash: 1, rx: 10, sw: 1.6, op: 0.5 }) + t(288, 212, 'Perm', { s: 18, m: 1, c: 'd', op: 0.5 }) + cross(355, 246, 'r', 54) +
        t(70, 320, 'one per pointer, so ownership', { s: 18 }) + t(70, 348, 'tracks who may use it', { s: 18 }) + t(70, 410, 'a points-to assertion, as a Rust value', { s: 15, c: 'd' })) +
      frag(2, box(520, 100, 440, 360, 'g', { fo: 0.04 }) + t(550, 146, 'ghost', { s: 24, w: 800, c: 'g' }) + permit(550, 180, 170, 90, 'Perm', [], {}) + arr(740, 225, 800, 225, 'd', { sw: 1.6 }) + t(830, 232, 'erased', { s: 18, c: 'd', it: 1 }) +
        t(550, 320, 'only the proof sees it', { s: 18 }) + t(550, 348, 'compiled away: no run-time cost', { s: 18 }) + t(550, 410, 'zero bytes, zero instructions', { s: 15, c: 'd' })) });

  add({ s: 3, ti: 'Keep the permits in the list', b: '4',
    tech: 'Top left: List<T> with a new field seq: Ghost<Seq<Perm<*const Link<T>>>>. Below: the chain 3 → 1 → 4. Step 1: the seq line lit teal; dashed teal tickets seq[0], seq[1], seq[2] hang under the links. Step 2: new() appears at the bottom with seq: Seq::new() lit teal, label "an empty ghost sequence".',
    mo: ['The list and its chain.', 'One permission per link, in order.', 'new fills it in.'],
    vo: "So the list needs somewhere to keep its permissions. A list is a sequence of links, so we keep a sequence of permissions, one for each link, in the same order. {s1} That's a new field, seq. Its type reads from the inside out: permissions for link pointers, in a Seq, the logical sequence type, all wrapped in Ghost, so the whole field is erased when the code is compiled. {s2} New has to fill it in. Seq new conjures an empty ghost sequence. It costs nothing, because it never exists at run time.",
    why: 'The data structure change: permissions live next to the pointers.',
    svg: () => hd('Keep the permits in the list') + rcode(40, 74, 560, LIST1, { s: 16, dim: [3] }) + chain(80, 290, ['3', '1', '4']) +
      frag(1, rcode(40, 74, 560, LIST1, { s: 16 }) + markIn(40, 74, 16, 3, LIST1[3], 'seq: Ghost<Seq<Perm<*const Link<T>>>>', 'c') + chain(80, 290, ['3', '1', '4'], { perm: 1, pl: 1 }) +
        t(640, 190, 'one permission per link,', { s: 17, c: 'c', w: 600 }) + t(640, 216, 'in the same order', { s: 17, c: 'c', w: 600 })) +
      frag(2, rcode(40, 430, 700, NEW, { s: 14 }) + markIn(40, 430, 14, 1, NEW[1], 'seq: Seq::new()', 'c') + t(760, 480, 'an empty ghost sequence', { s: 16, c: 'c' })) });

  /* ============ S4 · The type invariant ============ */
  const IT = ['impl<T> Invariant for List<T> {', '    fn invariant(self) -> bool { … }', '}'];
  add({ s: 4, ti: 'A type invariant', b: '5',
    tech: 'Top: a short panel impl<T> Invariant for List<T> { fn invariant(self) -> bool { … } }. Step 1: label "what every well-formed List looks like". Step 2: a timeline: entry (gold dot, "assumed") → the body (a dim zigzag, "may be broken for a while") → exit (green dot, "proved"); a note "for &mut self: assumed for *self, proved for ^self".',
    mo: ['Pointers and permissions must agree.', 'The Invariant trait.', 'Assumed on entry, proved on exit.'],
    vo: "Now the permissions and the pointers have to agree. Nothing in the types says that the first permission's ward is the first pointer, for example. We say it with a type invariant. {s1} You implement the Invariant trait: one logic function, invariant, that says what every well-formed list looks like. {s2} Creusot then uses it automatically. A function that takes a list may assume the invariant on entry. A function that returns one must prove it on exit. And for a mutable borrow, it's assumed for the value at the start, and proved again for the value at the end. In between, inside the method, it's allowed to be broken for a while.",
    why: 'How the invariant enters every proof without being written in any contract.',
    svg: () => hd('A type invariant') + rcode(40, 80, 600, IT, { s: 19 }) +
      frag(1, t(680, 130, 'what every well-formed', { s: 18, c: 'a', w: 600 }) + t(680, 156, 'List looks like', { s: 18, c: 'a', w: 600 })) +
      frag(2, line(120, 340, 880, 340, 's', { sw: 2 }) + C_(120, 340, 10, 'a', 1, { sw: 0 }) + C_(880, 340, 10, 'g', 1, { sw: 0 }) +
        PA('M300 340 L340 310 L380 370 L420 310 L460 370 L500 310 L540 370 L580 310 L620 370 L660 340', 'd', { sw: 2, dash: 1 }) +
        t(120, 300, 'entry', { a: 'middle', s: 17, w: 700 }) + t(120, 384, 'assumed', { a: 'middle', s: 17, c: 'a', w: 700 }) +
        t(480, 410, 'inside: may be broken for a while', { a: 'middle', s: 16, c: 'd' }) +
        t(880, 300, 'exit', { a: 'middle', s: 17, w: 700 }) + t(880, 384, 'proved', { a: 'middle', s: 17, c: 'g', w: 700 }) +
        t(500, 470, 'for &mut self: assumed for *self, proved for ^self', { a: 'middle', s: 17, m: 1, c: 'i' })) });

  const IS = 12, IX = 24, IYY = 64;
  const invCode = (dim) => rcode(IX, IYY, 520, INV, { s: IS, dim });
  add({ s: 4, ti: 'The empty case', b: '5',
    tech: 'Left: the whole invariant (17 lines, small). Step 1: lines 5–7 lit gold (Seq::empty, first and last is_null_logic); bottom: "first → null   last → null   seq = [ ]". Step 2: the || line lit, the second half bracketed: "otherwise: the chain".',
    mo: ['The invariant, whole.', 'Case one: empty.', 'Case two: everything else.'],
    vo: "Here's the invariant. It has two cases, joined by or. {s1} The first is the empty list. The sequence of permissions is empty, and first and last are both null. Is null logic is the version of is null you can use in a specification. {s2} The second case covers every other list, and that's where the chain of links is described.",
    why: 'Reads the invariant in two halves; the empty half first.',
    svg: () => hd('The empty case') + invCode() +
      frag(1, [4, 5, 6].map(k => markL(IX, IYY, IS, k, INV[k], 'a')).join('') +
        t(600, 160, 'seq is empty,', { s: 18, c: 'a', w: 700 }) + t(600, 188, 'first and last are null', { s: 18, c: 'a', w: 700 }) +
        t(120, 440, 'first', { s: 16, m: 1, c: 'b', w: 700 }) + arr(178, 434, 240, 434, 'b', { sw: 2 }) + t(248, 440, 'null', { s: 15, m: 1, c: 'd' }) +
        t(340, 440, 'last', { s: 16, m: 1, c: 'b', w: 700 }) + arr(388, 434, 450, 434, 'b', { sw: 2 }) + t(458, 440, 'null', { s: 15, m: 1, c: 'd' }) +
        t(560, 440, 'seq =', { s: 16, m: 1, c: 'c', w: 700 }) + t(620, 440, '[ ]', { s: 18, m: 1, c: 'c' })) +
      frag(2, markL(IX, IYY, IS, 7, INV[7], 'v') + PA(`M556 ${rY(IYY, IS, 8) - 8} L572 ${rY(IYY, IS, 8) - 8} L572 ${rY(IYY, IS, 13) + 8} L556 ${rY(IYY, IS, 13) + 8}`, 'v', { sw: 2 }) +
        t(600, 300, 'otherwise: the chain', { s: 18, c: 'v', w: 700 })) });

  add({ s: 4, ti: 'The non-empty case', b: '5',
    tech: 'Left: the invariant. Bottom: the chain 3 → 1 → 4 with first/last and tickets seq[0..2]. Each step lights one clause in the code and its match in the drawing: 1 first == *seq[0].ward() (blue); 2 last == *seq[len−1].ward(); 3 the forall: seq[i].val().next == *seq[i+1].ward() (each arrow lit); 4 the last link\'s next is null.',
    mo: ['Four facts.', 'first is the first ward.', 'last is the last ward.', 'The links are chained.', 'The chain ends in null.'],
    vo: "When the list isn't empty, four things hold. {s1} First is the ward of the first permission. The star is there because ward returns a reference to the pointer, and we want the pointer itself. {s2} Last is the ward of the final permission, at index length minus one. {s3} The links are chained. For every i, the next field of link i, read through its permission's val, is the ward of permission i plus one. {s4} And the last link's next is null, so the chain ends where last says it does. Together, that's a precise picture of memory: these pointers, these links, in this order.",
    why: 'Each clause of the invariant matched against the picture.',
    svg: () => {
      const cx = 140, cy = 440, lw = 100, gap = 54, L = i => cx + i * (lw + gap);
      return hd('The non-empty case') + invCode() + chain(cx, cy, ['3', '1', '4'], { fl: 1, perm: 1, pl: 1, lw, gap, lh: 46, vs: 18 }) +
        frag(1, markL(IX, IYY, IS, 9, INV[9], 'b') + R_(L(0) - 5, cy - 5, lw + 10, 110, 'b', 0, { rx: 8, sw: 2.4, dash: 1 }) + t(600, 120, 'first = ward of seq[0]', { s: 17, c: 'b', w: 700 }) +
          t(600, 146, '* : ward() gives a reference', { s: 15, c: 'd' })) +
        frag(2, markL(IX, IYY, IS, 10, INV[10], 'b') + R_(L(2) - 5, cy - 5, lw + 10, 110, 'b', 0, { rx: 8, sw: 2.4, dash: 1 }) + t(600, 190, 'last = ward of seq[len − 1]', { s: 17, c: 'b', w: 700 })) +
        frag(3, markL(IX, IYY, IS, 11, INV[11], 'g') + markL(IX, IYY, IS, 12, INV[12], 'g') + [0, 1].map(i => arr(L(i) + lw * 0.79, cy + 23, L(i + 1), cy + 23, 'g', { sw: 3.2 })).join('') +
          t(600, 234, 'next of link i = ward of seq[i + 1]', { s: 17, c: 'g', w: 700 })) +
        frag(4, markL(IX, IYY, IS, 13, INV[13], 'a') + R_(L(2) + lw * 0.79 - 8, cy + 10, lw * 0.21 + 64, 28, 'a', 0, { rx: 6, sw: 2.2 }) + t(600, 278, 'the last next is null', { s: 17, c: 'a', w: 700 }) +
          t(600, 330, 'these pointers, these links,', { s: 18, w: 700 }) + t(600, 356, 'in this order', { s: 18, w: 700 }));
    } });

  /* ============ S5 · The view ============ */
  add({ s: 5, ti: 'The view: just the values', b: '6',
    tech: 'Top: impl<T> View for List<T> (ViewTy = Seq<T>, view maps each Perm to val().value). Bottom left: the chain 3 → 1 → 4 with tickets. Step 1: the map line lit green. Step 2: an arrow to a plain sequence [3, 1, 4] in gold; pointers dimmed; caption "contracts talk about this, never about memory".',
    mo: ['The View trait.', 'Map each permission to its value.', 'A plain sequence.'],
    vo: "With the invariant in place, we can describe what a list means, without any pointers at all. That's the view. {s1} The View trait asks for a type and a function. The type is Seq of T, a sequence of values. The function takes the sequence of permissions, and maps each one to the value inside its link. {s2} So a list whose links hold three, one and four has the view three, one, four. Every contract from here on talks about that sequence, and never about memory.",
    why: 'The abstraction the contracts are written against.',
    svg: () => hd('The view: just the values') + rcode(40, 70, 640, VIEW, { s: 14 }) + chain(60, 380, ['3', '1', '4'], { perm: 1, lw: 100, gap: 50, lh: 46, vs: 18 }) +
      frag(1, markIn(40, 70, 14, 6, VIEW[6], '(*self.seq).map(|ptr_perm| ptr_perm.val().value)', 'g') + markIn(40, 70, 14, 1, VIEW[1], 'Seq<T>', 'g')) +
      frag(2, arr(560, 420, 640, 420, 'g', { sw: 2.6 }) + seqv(680, 398, ['3', '1', '4']) + t(740, 490, 'contracts talk about this,', { a: 'middle', s: 16, c: 'g' }) + t(740, 514, 'never about memory', { a: 'middle', s: 16, c: 'g' })) });

  const NEWC = ['#[ensures(result@ == Seq::empty())]', 'pub fn new() -> List<T> {', '    List { first: std::ptr::null(), last: std::ptr::null(), seq: Seq::new() }', '}'];
  add({ s: 5, ti: 'The first method: new', b: '6',
    tech: 'A Rust panel: #[ensures(result@ == Seq::empty())] over new(). Step 1: a green ✓ and three short lines: "seq is empty · both pointers null · so: the empty case of the invariant", "map over nothing gives nothing".',
    mo: ['The contract of new.', 'Proved.'],
    vo: "The simplest method is new. Its contract says the view of the result is the empty sequence. {s1} The proof is short. Seq starts empty, and both pointers are null, so the invariant's first case holds, and mapping over an empty sequence gives an empty sequence. That's our first verified method.",
    why: 'The pattern in miniature: invariant on exit, contract on the view.',
    svg: () => hd('The first method: new') + rcode(40, 90, 720, NEWC, { s: 14 }) + markIn(40, 90, 14, 0, NEWC[0], 'ensures', 'g') +
      frag(1, check(860, 160, 'g', 64) + t(80, 300, 'seq is empty, both pointers null', { s: 19 }) + t(80, 336, 'so the invariant holds: its empty case', { s: 19, c: 'a' }) +
        t(80, 372, 'and the view of an empty seq is empty', { s: 19, c: 'g' })) });

  /* ============ S6 · push_back ============ */
  const PBC = '#[ensures((^self)@ == (*self)@.snoc(value))]';
  add({ s: 6, ti: 'push_back: the contract', b: '7',
    tech: 'The contract line, large. Step 1: below, the view before [3, 1, 4] and after [3, 1, 4, v], the new cell green. Step 2: two pills: snoc = add at the back, cons = add at the front.',
    mo: ['Before and after.', 'One more value at the back.', 'snoc and cons.'],
    vo: "Now push back. Its contract compares the list's view before and after the call. {s1} The view at the end, hat self, at, equals the view at the start, star self, at, with value added at the back. {s2} Adding at the back is called snoc. It's cons spelled backwards, and cons adds at the front.",
    why: 'The functional spec of push_back.',
    svg: () => hd('push_back: the contract') + R_(40, 90, 920, 64, RU, 0.05, { rx: 10, sw: 1.6 }) + rl(64, 132, PBC, { s: 22 }) +
      frag(1, t(100, 236, '(*self)@', { s: 18, m: 1, c: 'a', w: 700 }) + seqv(270, 206, ['3', '1', '4']) + t(100, 326, '(^self)@', { s: 18, m: 1, c: 'g', w: 700 }) + seqv(270, 296, ['3', '1', '4', 'v'], { dash: [3] }) +
        R_(270 + 3 * 52 - 2, 294, 50, 48, 'g', 0.2, { rx: 6, sw: 2 })) +
      frag(2, pill(600, 220, 'snoc: add at the back', 'g', { s: 16 }) + pill(600, 300, 'cons: add at the front', 'v', { s: 16 }) + t(600, 380, 'snoc is cons, backwards', { s: 15, c: 'd' })) });

  add({ s: 6, ti: 'Logic, or ghost?', b: '7',
    tech: 'Two columns. Step 1, left (green) "logic: in contracts and invariants": snoc · cons · tail, each "returns a new sequence". Step 2, right (teal) "ghost: inside ghost! { }": push_back · push_front · pop_front · get_mut · len, "change a ghost sequence in place". Under them: (*self)@.push_back(value) with a rose ✗, (*self)@.snoc(value) with a green ✓.',
    mo: ['Two kinds of operation.', 'Logic functions.', 'Ghost functions.'],
    vo: "One thing to watch for. Seq has two kinds of operations, and they aren't interchangeable. {s1} Logic functions, like snoc, cons and tail, describe sequences. Each returns a new sequence, and they're what you write in contracts and invariants. {s2} Ghost functions, like push back, pop front and get mut, change a ghost sequence in place, inside ghost code. Writing push back in a contract won't work: it's a ghost method that takes the sequence by mutable reference. The contract needs snoc. And the ghost methods are called by their plain names, len, get mut, push back, with no suffix.",
    why: 'Prevents the commonest mistake: using a ghost method in a contract.',
    svg: () => hd('Logic, or ghost?') +
      frag(1, box(40, 90, 440, 280, 'g', { fo: 0.05 }) + t(64, 132, 'logic: in contracts', { s: 21, c: 'g', w: 800 }) + ['snoc', 'cons', 'tail'].map((n, i) => t(64, 186 + i * 40, n, { s: 20, m: 1, c: 'g', w: 700 })).join('') +
        t(64, 340, 'each returns a new sequence', { s: 16, c: 'd' })) +
      frag(2, box(520, 90, 440, 280, 'c', { fo: 0.05 }) + t(544, 132, 'ghost: inside ghost! { }', { s: 21, c: 'c', w: 800 }) +
        ['push_back', 'push_front', 'pop_front', 'get_mut', 'len'].map((n, i) => t(544 + (i % 2) * 200, 186 + Math.floor(i / 2) * 40, n, { s: 19, m: 1, c: 'c', w: 700 })).join('') +
        t(544, 340, 'change a ghost sequence in place', { s: 16, c: 'd' }) +
        rl(140, 436, '(*self)@.push_back(value)', { s: 19 }) + cross(110, 436, 'r', 26) + rl(600, 436, '(*self)@.snoc(value)', { s: 19 }) + check(570, 436, 'g', 26) +
        t(500, 490, 'in a contract', { a: 'middle', s: 15, c: 'd' })) });

  const PB_A0 = 'let link_ptr = Box::into_raw(link);';
  const PB_A1 = 'let (link_ptr, link_own) = Perm::from_box(link);';
  add({ s: 6, ti: 'push_back, change 1: allocate with a permit', b: '7',
    tech: 'Title "three changes, one per operation" with three numbered dots, the first lit. Before (struck, dim): let link_ptr = Box::into_raw(link);. Step 1: after: let (link_ptr, link_own) = Perm::from_box(link); with Perm::from_box gold; a teal ticket link_own: "ward = link_ptr · val = the new Link".',
    mo: ['Three changes; the first.', 'Perm::from_box.'],
    vo: "To prove the body, three things change, one for each pointer operation. The first is the allocation. Box into raw turns the box into a pointer, and keeps nothing else. {s1} Perm from box does the same at run time, but it also hands back the new link's permission, as a ghost value. Its contract says the permission's ward is the new pointer, and its val is the link we just built.",
    why: 'Change 1 of 3: where permissions come from.',
    svg: () => hd('push_back, change 1: allocate with a permit') + [1, 2, 3].map(i => C_(80 + (i - 1) * 50, 100, 16, i === 1 ? 'a' : 'd', i === 1 ? 0.3 : 0.08, { sw: 1.8 }) + t(80 + (i - 1) * 50, 106, String(i), { a: 'middle', s: 16, c: i === 1 ? 'a' : 'd', w: 800 })).join('') +
      R_(40, 150, 920, 60, RU, 0.04, { rx: 10, sw: 1.4 }) + rl(64, 188, PB_A0, { s: 20, op: 0.5 }) + line(60, 182, 64 + PB_A0.length * 20 * MW + 6, 182, 'r', { sw: 2.5 }) + t(940, 188, 'before', { a: 'end', s: 15, c: 'd' }) +
      frag(1, R_(40, 240, 920, 60, RU, 0.06, { rx: 10, sw: 1.6 }) + rl(64, 278, PB_A1, { s: 20 }) + markIn(48, 243, 20, 0, PB_A1, 'Perm::from_box', 'a') + t(940, 278, 'after', { a: 'end', s: 15, c: 'g', w: 700 }) +
        permit(260, 340, 480, 150, 'link_own', ['ward = link_ptr', 'val  = the new Link'], { ts: 20, rs: 18 })) });

  const PB_B0 = 'let link_last = unsafe { &mut *(self.last as *mut Link<T>) };';
  const PB_B1 = ['let link_last = unsafe {', '    Perm::as_mut(', '        self.last as *mut Link<T>,', '        ghost! {', '            let off = self.seq.len() - 1int;', '            self.seq.get_mut(off).unwrap()', '        },', '    )', '};'];
  add({ s: 6, ti: 'push_back, change 2: borrow through the permit', b: '7',
    tech: 'Dots: the second lit. Before (struck, dim): the raw &mut * dereference. Step 1: after: Perm::as_mut(self.last as *mut Link<T>, ghost! { let off = self.seq.len() - 1int; self.seq.get_mut(off).unwrap() }); the ghost block lit teal, "1int: a mathematical integer". Step 2: a gold card right: "requires: ptr == *own.ward()".',
    mo: ['The dereference.', 'Perm::as_mut, with a permission from a ghost block.', 'Its precondition.'],
    vo: "The second change is the dereference. When the list isn't empty, push back reaches through last, to set that link's next field. {s1} Perm as mut does that, and it takes two arguments: the pointer, and a mutable borrow of its permission. The permission comes from a ghost block. Inside, we take the length of seq, subtract one, and get a mutable borrow of that entry. The suffix in one int makes the one a mathematical integer, which is what seq is indexed by. {s2} As mut has a precondition: the pointer must be the permission's ward. If the proof can't show that, the call doesn't verify.",
    why: 'Change 2 of 3: the dereference now needs a permission.',
    svg: () => hd('push_back, change 2: borrow through the permit') + [1, 2, 3].map(i => C_(80 + (i - 1) * 50, 100, 16, i === 2 ? 'a' : 'd', i === 2 ? 0.3 : 0.08, { sw: 1.8 }) + t(80 + (i - 1) * 50, 106, String(i), { a: 'middle', s: 16, c: i === 2 ? 'a' : 'd', w: 800 })).join('') +
      R_(40, 140, 920, 52, RU, 0.04, { rx: 10, sw: 1.4 }) + rl(64, 173, PB_B0, { s: 17, op: 0.5 }) + line(60, 168, 64 + PB_B0.length * 17 * MW + 6, 168, 'r', { sw: 2.5 }) +
      frag(1, rcode(40, 214, 560, PB_B1, { s: 16 }) + markIn(40, 214, 16, 1, PB_B1[1], 'Perm::as_mut', 'a') + [3, 4, 5, 6].map(k => markL(40, 214, 16, k, PB_B1[k], 'c')).join('') +
        t(620, 360, 'the last permission,', { s: 17, c: 'c', w: 700 }) + t(620, 386, 'borrowed in ghost code', { s: 17, c: 'c', w: 700 }) + t(620, 420, '1int: a mathematical integer', { s: 15, c: 'd' })) +
      frag(2, box(620, 230, 340, 90, 'a', { fo: 0.08 }) + t(640, 264, 'as_mut requires', { s: 16, c: 'a', w: 700 }) + t(640, 298, 'ptr == *own.ward()', { s: 19, m: 1, c: 'i', w: 600 })) });

  add({ s: 6, ti: 'Pause: which permission?', b: '7',
    tech: 'Gold question card: "as_mut needs the permission whose ward is self.last. We passed seq[len − 1]. How does the prover know it\'s the right one?" Two boxes: self.last (blue) and seq[len − 1] (teal), with a "?" between. Step 1: answer card in green: the invariant\'s clause self.last == *self.seq[self.seq.len() - 1].ward(), "assumed on entry, because push_back takes &mut self".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Here's a question. As mut needs the permission whose ward is self dot last. We passed the permission at index length minus one. How does the prover know that's the right one? <gap 4> {s1} From the invariant. Push back takes the list by mutable borrow, so the invariant is assumed at the start, and in the non-empty case it says that last is the ward of the permission at index length minus one. That's exactly the precondition of as mut.",
    why: 'Connects the invariant to the safety of the dereference.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 110, 'a', { fo: 0.07 }) + t(130, 144, 'as_mut needs the permission whose ward is self.last.', { s: 20, w: 600 }) +
      t(130, 182, 'We passed seq[len − 1]. Why is that the right one?', { s: 20, w: 700 }) +
      box(220, 240, 200, 56, 'b', { fo: 0.08, l: 'self.last', lm: 1, ls: 19 }) + t(500, 278, '?', { a: 'middle', s: 34, c: 'a', w: 800 }) + box(580, 240, 200, 56, 'c', { fo: 0.08, l: 'seq[len − 1]', lm: 1, ls: 19 }) +
      frag(1, box(60, 330, 880, 150, 'g', { fo: 0.08 }) + t(90, 370, 'The invariant, assumed on entry (push_back takes &mut self):', { s: 18, w: 700 }) +
        rl(90, 412, 'self.last == *self.seq[self.seq.len() - 1].ward()', { s: 20 }) + t(90, 456, "exactly as_mut's precondition", { s: 17, c: 'g', w: 700 })) });

  add({ s: 6, ti: 'push_back, change 3: file the permit', b: '7',
    tech: 'Left: the whole verified push_back (22 lines, small). Opening: the last line ghost! { self.seq.push_back(link_own.into_inner()) } lit teal, right label "change 3: push the new permission onto seq". Step 1: all three changes lit at once (from_box gold, the as_mut ghost block teal, the push teal); right: "run time: two Perm calls, compiled to the same raw operations · ghost blocks: erased".',
    mo: ['Change 3.', 'The whole method.'],
    vo: "The third change files the new permission away. A ghost block pushes it onto the back of seq. Into inner takes it out of its Ghost wrapper, which is allowed inside ghost code. {s1} Here's the whole method. At run time, nothing has changed except the two Perm calls, and they compile back to the same raw pointer operations as before. Everything in the ghost blocks disappears.",
    why: 'Change 3 of 3, then the finished method.',
    svg: () => {
      const s = 13, y = 62;
      return hd('push_back, change 3') + rcode(30, y, 560, PB, { s }) + markIn(30, y, s, 20, PB[20], 'ghost! { self.seq.push_back(link_own.into_inner()) }', 'c') +
        t(620, 120, 'change 3: push the new', { s: 17, c: 'c', w: 700 }) + t(620, 146, 'permission onto seq', { s: 17, c: 'c', w: 700 }) +
        frag(1, markIn(30, y, s, 3, PB[3], 'Perm::from_box', 'a') + markIn(30, y, s, 9, PB[9], 'Perm::as_mut', 'a') + [11, 12, 13, 14].map(k => markL(30, y, s, k, PB[k], 'c')).join('') +
          t(620, 250, 'run time: two Perm calls,', { s: 17, c: 'a', w: 700 }) + t(620, 276, 'compiled to the same raw', { s: 17, c: 'a', w: 700 }) + t(620, 302, 'pointer operations', { s: 17, c: 'a', w: 700 }) +
          t(620, 360, 'ghost blocks: erased', { s: 17, c: 'c', w: 700 }));
    } });

  add({ s: 6, ti: 'Why push_back proves', b: '7',
    tech: 'The chain 3 → 1 → 4 with tickets. Step 1: a side panel: empty list case: first = last = the new pointer, one permission, next null. Step 2: a new dashed link v appears at the end with its ticket seq[3]; the old last next arrow is redrawn green into it; v\'s next → null. Step 3: the view [3, 1, 4, v], "= (*self)@.snoc(value)" green ✓.',
    mo: ['Why the contract holds.', 'If the list was empty.', 'Otherwise: the chain grows by one.', 'The view: snoc.'],
    vo: "Why does it all hold at the end? Walk the two cases. {s1} If the list was empty, first and last both become the new pointer. Seq has one permission, whose ward is that pointer, and its link's next is null. That's the non-empty case, with one link. {s2} Otherwise, the old last link's next now points at the new link, which is exactly the ward of the new permission at the end of seq, and the new link's next is null. The chain is one link longer, and still well-formed. {s3} And the view, mapping each permission to its value, gains value at the end. That's snoc.",
    why: 'Shows the invariant being re-established, not just assumed.',
    svg: () => {
      const cx = 30, cy = 120, lw = 100, gap = 44, L = i => cx + i * (lw + gap);
      return hd('Why push_back proves') + chain(cx, cy, ['3', '1', '4'], { fl: 0, perm: 1, pl: 1, lw, gap, lh: 46, vs: 18 }) +
        frag(1, box(660, 90, 300, 140, 'b', { fo: 0.05 }) + t(680, 122, 'if it was empty:', { s: 16, c: 'b', w: 700 }) + chain(690, 150, ['v'], { fl: 0, lw: 80, lh: 40, vs: 16 }) +
          t(680, 216, 'first = last = the new pointer', { s: 14, c: 'd' })) +
        frag(2, R_(L(2) + lw * 0.79 + 6, cy + 10, lw * 0.21 + 60, 26, '#16181d', 1, { sw: 0 }) + R_(L(3), cy, lw, 46, '#16181d', 1, { rx: 8, sw: 0 }) + R_(L(3), cy, lw, 46, 'g', 0.06, { rx: 8, sw: 2, dash: 1 }) + t(L(3) + lw * 0.29, cy + 29, 'v', { a: 'middle', s: 18, m: 1, c: 'g', w: 700 }) + C_(L(3) + lw * 0.79, cy + 23, 5, 'b', 1, { sw: 0 }) +
          arr(L(2) + lw * 0.79, cy + 23, L(3), cy + 23, 'g', { sw: 3 }) +
          line(L(3) + lw * 0.79, cy + 23, L(3) + lw + 22, cy + 23, 'd', { sw: 2 }) + t(L(3) + lw + 26, cy + 28, 'null', { s: 13, c: 'd', m: 1 }) +
          line(L(3) + lw / 2, cy + 46, L(3) + lw / 2, cy + 64, 'c', { sw: 1.4, dash: 1 }) + R_(L(3), cy + 64, lw, 36, 'c', 0.1, { dash: 1, rx: 6, sw: 1.6 }) + t(L(3) + lw / 2, cy + 87, 'seq[3]', { a: 'middle', s: 13, c: 'c', m: 1, w: 600 }) +
          t(60, 300, 'old last next = ward of the new permission', { s: 18, c: 'g', w: 700 }) + t(60, 330, 'new last next = null: still well-formed', { s: 18, c: 'g', w: 700 })) +
        frag(3, t(60, 420, 'view', { s: 18, m: 1, c: 'a', w: 700 }) + seqv(150, 390, ['3', '1', '4', 'v'], { dash: [3] }) + t(400, 420, '= (*self)@.snoc(value)', { s: 19, m: 1, c: 'g', w: 600 }) + check(700, 422, 'g', 34));
    } });

  /* ============ S7 · pop_front ============ */
  add({ s: 7, ti: 'pop_front: the contract', b: '8',
    tech: 'Left: the ensures(match result { None => …, Some(x) => … }) block. Step 1: the None arm lit; right: [ ] → [ ]. Step 2: the Some arm lit; right: [3, 1, 4] → x = 3 and [1, 4], label "tail: the old sequence without its head".',
    mo: ['A match on the result.', 'None: empty stays empty.', 'Some(x): the head, and the tail.'],
    vo: "Pop front returns an option, because the list might be empty. Its contract matches on the result. {s1} None means the list was empty at the start, and it's still empty at the end. {s2} Some x means the list wasn't empty, x was its first element, and what's left is the tail: the old sequence without its head. Tail is the logic function here, not the ghost pop front, for the same reason as snoc.",
    why: 'The functional spec of pop_front.',
    svg: () => hd('pop_front: the contract') + rcode(30, 80, 940, PFC, { s: 17 }) +
      frag(1, markL(30, 80, 17, 1, PFC[1], 'd') + t(80, 300, 'None', { s: 20, m: 1, c: 'c', w: 700 }) + t(180, 300, '[ ]', { s: 22, m: 1, c: 'a' }) + arr(240, 294, 300, 294, 'd', { sw: 1.8 }) + t(320, 300, '[ ]', { s: 22, m: 1, c: 'a' }) +
        t(80, 340, 'empty before, empty after', { s: 16, c: 'd' })) +
      frag(2, markL(30, 80, 17, 2, PFC[2], 'g') + markL(30, 80, 17, 3, PFC[3], 'g') + t(500, 300, 'Some(x)', { s: 20, m: 1, c: 'c', w: 700 }) + seqv(520, 330, ['3', '1', '4']) +
        arr(700, 352, 760, 352, 'd', { sw: 1.8 }) + t(780, 300, 'x = 3', { s: 20, m: 1, c: 'v', w: 700 }) + seqv(800, 330, ['1', '4']) + t(500, 430, 'tail: the old sequence without its head', { s: 16, c: 'g' })) });

  add({ s: 7, ti: 'pop_front: the body', b: '8',
    tech: 'The verified pop_front body (12 lines). Step 1: line 5 lit teal: let own = ghost! { self.seq.pop_front().unwrap() }; right: "first is not null, so seq is not empty: unwrap is safe". Step 2: line 6 lit gold: Perm::to_box(self.first as *mut Link<T>, own); right: "requires ptr == *own.ward() · consumes the permission"; the head link drawn leaving with its ticket, a "freed" stamp.',
    mo: ['The body.', 'Pop the first permission.', 'Back into a box, with the permission.'],
    vo: "The body changes in two places. {s1} First, a ghost block pops the first permission off seq. We know there is one: first isn't null, so by the invariant, the list isn't empty. {s2} Second, box from raw becomes Perm to box. It takes the pointer and the permission, requires that the pointer is the permission's ward, and consumes the permission. The link comes out of the box, and the memory is freed. And since the permission is gone, nothing can use that pointer again.",
    why: 'Two changes; the permission is consumed when the memory is freed.',
    svg: () => {
      const s = 14, y = 70;
      return hd('pop_front: the body') + rcode(30, y, 650, PFB, { s }) +
        frag(1, markIn(30, y, s, 4, PFB[4], 'ghost! { self.seq.pop_front().unwrap() }', 'c') + t(700, 140, 'first is not null, so', { s: 17, c: 'c', w: 700 }) + t(700, 166, 'seq is not empty', { s: 17, c: 'c', w: 700 })) +
        frag(2, markIn(30, y, s, 5, PFB[5], 'Perm::to_box(self.first as *mut Link<T>, own)', 'a') + t(700, 230, 'requires ptr == *own.ward()', { s: 16, m: 1, c: 'a' }) + t(700, 258, 'consumes the permission', { s: 17, c: 'a', w: 700 }) +
          chain(700, 330, ['3'], { perm: 1, lw: 100, lh: 46, vs: 18, nul: false }) + t(860, 400, 'freed', { s: 20, c: 'r', w: 800, r: -12 }));
    } });

  add({ s: 7, ti: 'Pause: why reset last?', b: '8',
    tech: 'The tail of pop_front: if self.first.is_null() { self.last = std::ptr::null_mut(); } lit gold. Question: "Why does the proof need this line?" Step 1: answer in green: "the list just became empty: the invariant\'s empty case needs both pointers null; otherwise last points at the freed link". A small drawing: first → null, last → a freed link (rose ✗).',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Look at the end of the body. If first is now null, last is set to null as well. Why does the proof need that line? <gap 4> {s1} Because the list just became empty. The invariant's empty case needs both pointers to be null. Without that line, last would still point at the link we just freed, and the invariant would fail at the end of the method.",
    why: 'The invariant catches a dangling pointer.',
    svg: () => {
      const L = ['if self.first.is_null() {', '    self.last = std::ptr::null_mut();', '}'];
      return hd('Your turn') + pz() + rcode(100, 100, 600, L, { s: 20 }) + markL(100, 100, 20, 1, L[1], 'a') + t(100, 250, 'Why does the proof need this line?', { s: 22, w: 700 }) +
        frag(1, box(60, 290, 880, 220, 'g', { fo: 0.07 }) + t(90, 330, 'The list just became empty.', { s: 20, w: 700 }) +
          t(90, 364, "The invariant's empty case needs both pointers null.", { s: 18, c: 'g' }) +
          t(90, 420, 'first', { s: 16, m: 1, c: 'b', w: 700 }) + arr(146, 414, 200, 414, 'b', { sw: 2 }) + t(208, 420, 'null', { s: 15, m: 1, c: 'd' }) +
          t(320, 420, 'last', { s: 16, m: 1, c: 'b', w: 700 }) + arr(368, 414, 430, 414, 'r', { sw: 2 }) + R_(440, 396, 70, 36, 'r', 0.06, { rx: 6, sw: 1.6, dash: 1 }) + t(475, 420, 'freed', { a: 'middle', s: 13, c: 'r' }) + cross(540, 422, 'r', 28) +
          t(90, 480, 'without it, last would dangle and the invariant would fail', { s: 16, c: 'd' }));
    } });

  /* ============ S8 · push_front ============ */
  add({ s: 8, ti: 'push_front: same recipe', b: '9',
    tech: 'The verified push_front (9 lines). Step 1: the ensures line lit green, with [3, 1, 4] → [v, 3, 1, 4] right ("cons: add at the front"). Step 2: Perm::new lit gold ("from_box(Box::new(…))") and the ghost push_front lit teal.',
    mo: ['push_front.', 'The contract: cons.', 'The body: allocate, link, file the permit.'],
    vo: "Push front follows the same recipe. {s1} The contract says the view gains value at the front. That's cons. {s2} The body allocates a link whose next is the current first, with Perm new, which is just from box applied to a new box. It points first at the new link, and last too if the list was empty. And a ghost block pushes the new permission onto the front of seq.",
    why: 'The recipe applied once more, without new ideas.',
    svg: () => {
      const s = 15, y = 70;
      return hd('push_front: same recipe') + rcode(30, y, 760, PFR, { s }) +
        frag(1, markIn(30, y, s, 0, PFR[0], '(^self)@ == (*self)@.cons(value)', 'g') + seqv(150, 330, ['3', '1', '4']) + arr(330, 352, 390, 352, 'd', { sw: 1.8 }) + seqv(420, 330, ['v', '3', '1', '4'], { dash: [0] }) +
          t(680, 360, 'cons: add at the front', { s: 17, c: 'g', w: 700 })) +
        frag(2, markIn(30, y, s, 2, PFR[2], 'Perm::new', 'a') + markIn(30, y, s, 7, PFR[7], 'ghost! { self.seq.push_front(link_own.into_inner()) }', 'c') +
          t(150, 450, 'Perm::new(v) is from_box(Box::new(v))', { s: 17, m: 1, c: 'a' }) + t(150, 486, 'the new permission goes in at the front of seq', { s: 17, c: 'c' }));
    } });

  add({ s: 8, ti: 'Pause: no permit needed?', b: '9',
    tech: 'Question card: "push_front reads self.first and stores it in the new link, but asks seq for no permission. Why is that allowed?" The line Perm::new(Link { value, next: self.first }) with self.first lit blue. Step 1: answer in green: "it copies the pointer, never goes through it: only dereferencing needs a permission"; and "the invariant: new next = old first = ward of the permission now at seq[1]".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Push front reads self dot first, and stores it in the new link. But it never asks seq for a permission. Why is that allowed? <gap 4> {s1} Because it never goes through that pointer. Copying a raw pointer is always safe. Only reading or writing the memory behind it needs a permission. And the invariant still holds: the new link's next is the old first, which is the ward of the old first permission, now at index one.",
    why: 'Separates having a pointer from using it.',
    svg: () => {
      const L = 'Perm::new(Link { value, next: self.first })';
      return hd('Your turn') + pz() + box(100, 100, 800, 110, 'a', { fo: 0.07 }) + t(130, 144, 'push_front reads self.first, but asks seq for no permission.', { s: 19, w: 600 }) +
        t(130, 182, 'Why is that allowed?', { s: 21, w: 700 }) + R_(100, 240, 800, 56, RU, 0.05, { rx: 10, sw: 1.6 }) + rl(124, 276, L, { s: 20 }) + mark(108, 240, 20, 0, L.indexOf('self.first'), L.indexOf('self.first') + 10, 'b') +
        frag(1, box(60, 330, 880, 170, 'g', { fo: 0.08 }) + t(90, 370, 'It copies the pointer; it never goes through it.', { s: 20, w: 700 }) +
          t(90, 406, 'Only reading or writing the memory needs a permission.', { s: 18, c: 'g' }) +
          t(90, 456, 'invariant: new next = old first = ward of what is now seq[1]', { s: 17, c: 'd' }));
    } });

  /* ============ S9 · Outro ============ */
  add({ s: 9, ti: 'What was proved', b: '10',
    tech: 'Three rows, one per raw operation, each now a Perm call with a green ✓: Perm::from_box · Perm::as_mut · Perm::to_box: "not null · still alive · not shared". Step 2: "and a full spec: a queue of values" with new / push_back / pop_front / push_front and their views. Step 3: the ghost parts (seq field, ghost! blocks) drawn dashed and fading: "all of it erased when compiled".',
    mo: ['The unsafe operations.', 'Each one proved safe.', 'A full functional spec.', 'Zero run-time cost.'],
    vo: "So what did we get? {s1} Every unsafe operation in the list, the dereference and both box conversions, now goes through a permission, and Creusot has proved each one's precondition. No null pointers, no use after free, no unchecked aliasing. {s2} On top of that, the contracts are a full functional spec: the list behaves as a queue of values. {s3} And none of the proof machinery survives compilation. The ghost field and the ghost blocks are erased, so the verified list runs exactly like the unverified one.",
    why: 'Names the guarantee: memory safety plus functional correctness, for free at run time.',
    svg: () => hd('What was proved') + ['Perm::from_box', 'Perm::as_mut', 'Perm::to_box'].map((n, i) => t(80, 130 + i * 50, n, { s: 21, m: 1, c: 'a', w: 600 })).join('') +
      frag(1, [0, 1, 2].map(i => check(320, 132 + i * 50, 'g', 30)).join('') + t(380, 180, 'not null · still alive · not shared', { s: 19, c: 'g', w: 700 })) +
      frag(2, box(60, 300, 420, 200, 'g', { fo: 0.05 }) + t(84, 338, 'a full spec: a queue', { s: 19, c: 'g', w: 700 }) +
        ['new         [ ]', 'push_back   snoc', 'pop_front   head, tail', 'push_front  cons'].map((l, i) => t(84, 376 + i * 30, l, { s: 16, m: 1 })).join('')) +
      frag(3, box(520, 300, 420, 200, 'c', { fo: 0.03, dash: 1 }) + t(544, 338, 'ghost: erased when compiled', { s: 19, c: 'c', w: 700 }) +
        t(544, 380, 'seq: Ghost<…>', { s: 16, m: 1, c: 'c', op: 0.6 }) + t(544, 410, 'ghost! { … }', { s: 16, m: 1, c: 'c', op: 0.6 }) + t(544, 456, 'runs exactly like the unverified list', { s: 16, c: 'd' })) });

  add({ s: 9, ti: 'The recipe', b: '10',
    tech: 'A recipe card, four numbered lines: 1 a permission per pointer · 2 keep them beside the pointers, tied by an invariant · 3 describe the structure with a view · 4 swap each raw operation for its Perm version. Step 1: title card "Pointers With Permits".',
    mo: ['The recipe.', 'Pointers with permits.'],
    vo: "Here's the recipe, for any pointer structure. Give each pointer a permission. Keep the permissions next to the pointers, and tie the two together with an invariant. Describe the structure with a view. Then swap each raw pointer operation for the version that takes a permission. {s1} Pointers, with permits.",
    why: 'Closes on the reusable method.',
    svg: () => {
      const R = [['a permission per pointer', 'c'], ['kept beside the pointers, tied by an invariant', 'a'], ['a view: what the structure means', 'g'], ['each raw operation swapped for its Perm version', 'v']];
      return hd('The recipe') + R.map(([s, c], i) => C_(90, 120 + i * 62, 18, c, 0.2, { sw: 2 }) + t(90, 127 + i * 62, String(i + 1), { a: 'middle', s: 18, c, w: 800 }) + t(130, 127 + i * 62, s, { s: 21, w: 600 })).join('') +
        frag(1, t(500, 470, 'Pointers With Permits', { a: 'middle', s: 48, c: 'c', w: 800 }));
    } });

  // numbering and timing: d defaults to an estimate from the narration (2.55 words a second, plus gaps, plus 2 s)
  let start = 0;
  F.forEach((f, i) => {
    f.no = i + 1;
    if (f.d == null) {
      const words = f.vo.replace(/\{s\d+\}|<gap [\d.]+>/g, ' ').split(/\s+/).filter(Boolean).length;
      const gaps = [...f.vo.matchAll(/<gap ([\d.]+)>/g)].reduce((a, m) => a + +m[1], 0);
      f.d = Math.round(words / 2.55 + gaps + 2);
    }
    f.start = start; start += f.d;
  });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: start };
})(typeof window !== 'undefined' ? window : globalThis);
