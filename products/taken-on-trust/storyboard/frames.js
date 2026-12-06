/* Storyboard data for "Taken on Trust": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md §§ 1–6)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a guide, documentation or section names. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, doc, person,
    R_, C_, PA, lc, codeL, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What it does', fam: 'pe' },
    { id: 'S2', name: 'Where it can go', fam: 'em' },
    { id: 'S3', name: 'How a lie spreads', fam: 'tr' },
    { id: 'S4', name: 'Narrower trust', fam: 'se' },
    { id: 'S5', name: 'Keeping it small', fam: 'ac' },
    { id: 'S6', name: 'Outro', fam: 'in' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token: keywords lilac, types teal, numbers gold, comments dim, lifetimes rust;
  // Creusot: requires gold, ensures green, result lilac, trusted blue, the view operator @ teal
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for', 'unsafe', 'type', 'where', 'in', 'self']);
  const CK = { requires: 'a', ensures: 'g', result: 'v', invariant: 'a', trusted: 'b', dead: 'd' };
  const RTOK = /(\/\/.*$)|('[a-zα-ω]\b)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*!?)|(\d+\w*)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, lt, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lt) c = RU; else if (str || num) c = 'a'; else if (tok === '@') c = 'c';
      else if (id) { if (CK[id]) c = CK[id]; else if (RKW.has(id)) c = 'v'; else if (id === 'proof_assert!') c = 'c'; else if (/!$/.test(id)) c = 'r'; else if (/^([ui](8|16|32|64|128|size)|bool|Int|[A-Z]\w*)$/.test(id)) c = 'c'; }
      out += c ? `<tspan fill="${col(c)}">${D.e(tok)}</tspan>` : D.e(tok);
      if (RTOK.lastIndex >= S.length) break;
    }
    return `<text x="${x}" y="${y}" font-size="${o.s || 18}" fill="${col('i')}" class="mono" xml:space="preserve" font-weight="500"${o.op != null ? ` opacity="${o.op}"` : ''}>${out}</text>`;
  }
  const rH = (n, s = 18) => 16 + n * s * 1.45 + 12;
  const rcode = (x, y, w, lines, o = {}) => {
    const s = o.s || 18, lh = s * 1.45;
    return R_(x, y, w, rH(lines.length, s), RU, 0.05, { rx: 10, sw: 1.6 }) + lines.map((l, i) => rl(x + 16, y + 16 + i * lh + lh * 0.7, l, { s, op: o.dim && o.dim.includes(i) ? 0.35 : null })).join('');
  };
  const rY = (py, s, k) => py + 16 + k * s * 1.45 + s * 1.45 / 2;
  const mark = (px, py, s, k, i0, i1, c, top = 16, fo = 0.22) => { const lh = s * 1.45; return R_(px + 16 + i0 * s * MW - 3, py + top + k * lh + 1, (i1 - i0) * s * MW + 6, lh - 2, c, fo, { rx: 4, sw: 1.6 }); };
  const markIn = (px, py, s, k, srcLine, part, c, top = 16) => { const i0 = srcLine.indexOf(part); return mark(px, py, s, k, i0, i0 + [...part].length, c, top); };
  // a terminal: lines in mono; a leading "$ " is dimmed; t()'s {c|…} colour markup works inside lines
  const term = (x, y, w, lines, o = {}) => {
    const s = o.s || 17, lh = s * 1.55, h = o.h || 40 + lines.length * lh;
    return R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + R_(x, y, w, 26, 's', 0.1, { rx: 10, sw: 0 }) + [0, 1, 2].map(i => C_(x + 16 + i * 14, y + 13, 4.5, 'd', 0.6, { sw: 0 })).join('') +
      t(x + 64, y + 18, o.title || 'terminal', { s: 12, c: 'd', m: 1 }) +
      lines.map((l, i) => t(x + 16, y + 36 + i * lh + s * 0.75, l.startsWith('$ ') ? '{d|$ }' + l.slice(2) : l, { s, m: 1, c: 'i', w: 500 })).join('');
  };
  const tY = (y, s, k) => y + 36 + k * s * 1.55 + s * 0.75;
  // a file tree: [name, depth, tag?, colour?]
  const tree = (x, y, rows, o = {}) => rows.map(([n, dep, tag, c], i) => t(x + dep * 22, y + i * (o.lh || 34), n, { s: o.s || 18, m: 1, c: c || (n.endsWith('/') ? 'b' : 'i'), w: 600 }) +
    (tag ? t(x + (o.tx || 260), y + i * (o.lh || 34), tag, { s: 15, c: 'd' }) : '')).join('');
  // a goal ticket: a label like [integer overflow] and what it checks
  const ticket = (x, y, lab, sub, c = 'a', o = {}) => box(x, y, o.w || 300, 64, c, { fo: 0.08, rx: 6, dash: o.dash }) + t(x + 14, y + 27, lab, { s: 16, m: 1, c, w: 700 }) + t(x + 14, y + 51, sub, { s: 14, m: 1, c: 'i' });


  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: "Something you can't prove", b: '1',
    tech: 'Left: a Rust panel, pub fn answer() -> u32 { other_crate::oracle() }. Right: a dashed slate box "other_crate", "built without Creusot · no contract", a big "?". Step 1: a terminal sketch with the warning "calling external function `oracle` with no contract will yield an impossible precondition", and a rose goal ticket [oracle requires false] with a ✗. Step 2: three small cards: no contracts (a crate built without Creusot) · can\'t model (starting a thread) · too hard (a proof, for now).',
    mo: ['A call into the unknown.', 'An impossible precondition.', 'Code like this is everywhere.'],
    vo: "Here's a function that calls into another crate, one that was never compiled with Creusot, and has no contract. Creusot can't see what oracle does, so it gives it the one contract that's always safe: a precondition of false. {s1} It warns you, and the call becomes a goal that no prover can ever meet. {s2} Sooner or later, every verified program reaches code like this. A library with no contracts. Something Creusot can't model, like starting a thread. Or a proof that's simply too hard, for now. For all of these, there's one way through.",
    why: 'Shows why trust is needed before showing how it works.',
    svg: () => hd("Something you can't prove") + rcode(40, 80, 520, ['pub fn answer() -> u32 {', '    other_crate::oracle()', '}'], { s: 18 }) +
      box(600, 80, 360, 106, 's', { fo: 0.04, dash: 1 }) + t(620, 112, 'other_crate', { s: 18, m: 1, w: 700 }) + t(620, 140, 'built without Creusot', { s: 15, c: 'd' }) + t(620, 164, 'no contract', { s: 15, c: 'd' }) + t(920, 150, '?', { a: 'middle', s: 48, c: 's', w: 800 }) +
      frag(1, term(40, 210, 920, ['{a|warning}: calling external function `oracle` with no contract', '         will yield an impossible precondition'], { title: 'cargo creusot · sketch', s: 16 }) +
        ticket(40, 330, '[oracle requires false]', 'false: no prover can meet it', 'r', { w: 380 }) + cross(445, 372, 'r', 30)) +
      frag(2, [['no contracts', 'a crate built', 'without Creusot'], ["can't model", 'starting a', 'thread'], ['too hard', 'a proof,', 'for now']].map(([a, b, c], i) =>
        box(500 + i * 155, 330, 145, 100, 'a', { fo: 0.06 }) + t(514 + i * 155, 358, a, { s: 16, c: 'a', w: 700 }) + t(514 + i * 155, 386, b, { s: 14 }) + t(514 + i * 155, 408, c, { s: 14 })).join('')) });

  add({ s: 0, ti: 'Title: Taken on Trust', b: '1',
    tech: 'Title "Taken on Trust" large; subtitle "Trusted code in Creusot". Step 1: four numbered stops joined by arrows: 1 what it does · 2 how a lie spreads · 3 narrower trust · 4 keeping it small.',
    mo: ['Taken on Trust.', 'Four stops.'],
    vo: "That way is an attribute called trusted. {s1} We'll see what it does, how a false trusted contract spreads into proofs that look perfectly fine, the narrower kinds of trust, and how to keep the trusted part of a program small.",
    why: 'A road map with four stops.',
    svg: () => {
      const stops = [['what it does', 'b'], ['how a lie spreads', 'r'], ['narrower trust', 'a'], ['keeping it small', 'g']];
      return t(500, 160, 'Taken on Trust', { a: 'middle', s: 62, w: 800 }) + t(500, 206, 'Trusted code in Creusot', { a: 'middle', s: 22, c: 'd' }) +
        frag(1, stops.map(([s, c], i) => C_(155 + i * 230, 320, 26, c, 0.18, { sw: 2.2 }) + t(155 + i * 230, 329, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) +
          t(155 + i * 230, 384, s, { a: 'middle', s: 18, w: 600 }) + (i ? arr(155 + (i - 1) * 230 + 32, 320, 155 + i * 230 - 32, 320, 'd', { sw: 2 }) : '')).join(''));
    } });

  /* ============ S1 · What it does ============ */
  const ANS = ['#[trusted]', '#[ensures(result == 42u32)]', 'fn the_answer() -> u32 {', '    trusted_super_oracle("the answer to life, …")', '}'];
  add({ s: 1, ti: 'One attribute', b: '2',
    tech: 'A Rust panel: #[trusted] (blue), #[ensures(result == 42u32)], fn the_answer() calling trusted_super_oracle("the answer to life, …"). Label by #[trusted]: "don\'t check this function". Step 1: the body dims, label "not checked: no goals". Step 2: the ensures line lit green, label "assumed by every caller". Step 3: two cards: gold "callers still prove its requires", green "and get its ensures for free"; a blue line "don\'t check this; believe its contract".',
    mo: ['The attribute.', 'The body is not checked.', 'The contract is believed.', 'Requires in, ensures out.'],
    vo: "Put hash trusted on a function, and Creusot stops checking it. {s1} No goals are made for its body at all. Here it calls some oracle with no contract, and that's fine, because nobody looks inside. {s2} But the contract stays. Wherever the function is called, Creusot takes its ensures as given: the result is forty-two, no proof needed. {s3} Callers still have to meet its requires, if it has any, and in return they get its ensures for free. In short: don't check this function, but believe its contract.",
    why: 'The meaning of the attribute in one picture.',
    svg: () => hd('One attribute') + rcode(40, 80, 620, ANS, { s: 17 }) + t(680, rY(80, 17, 0) + 6, "don't check this function", { s: 16, c: 'b', w: 600 }) +
      frag(1, R_(44, 80 + 16 + 3 * 24.65, 612, 24.65, '#16181d', 0.65, { sw: 0, rx: 2 }) + t(680, rY(80, 17, 3) + 6, 'not checked: no goals', { s: 16, c: 'd', w: 600 })) +
      frag(2, markIn(40, 80, 17, 1, ANS[1], ANS[1], 'g') + t(680, rY(80, 17, 1) + 6, 'assumed by every caller', { s: 16, c: 'g', w: 600 })) +
      frag(3, box(40, 280, 440, 100, 'a', { fo: 0.07 }) + t(60, 322, 'callers still prove', { s: 20, w: 700 }) + t(60, 352, 'its requires', { s: 18, c: 'a' }) +
        box(520, 280, 440, 100, 'g', { fo: 0.07 }) + t(540, 322, 'and get its ensures', { s: 20, w: 700 }) + t(540, 352, 'for free', { s: 18, c: 'g' }) +
        t(500, 450, "don't check this;  believe its contract", { a: 'middle', s: 24, c: 'b', w: 700 })) });

  const COMA = ['module M_victim_of_lie', '  let lie (return (x: UInt32.t)) = any', '    [ return (result: UInt32.t) ->', '      {[@expl:lie ensures] result = (10: UInt32.t)}', '      (! return {result}) ]', '  let victim_of_lie (return (x: UInt32.t)) = …', 'end'];
  add({ s: 1, ti: 'What the provers see', b: '2',
    tech: 'A slate Coma panel (trimmed from the generated file for a caller, victim_of_lie): module M_victim_of_lie, let lie … = any [ return (result) -> {[@expl:lie ensures] result = (10: UInt32.t)} … ], let victim_of_lie … = …, end. Step 1: "any" boxed blue, label "a black box: any result…". Step 2: the {result = 10} line boxed green, label "…that meets the ensures". Step 3: two module cards below: "module M_victim_of_lie · its goals" (slate) and a dashed rose "module M_lie · never generated".',
    mo: ['The generated Coma.', 'Any result…', '…that meets the ensures.', 'No module of its own.'],
    vo: "Here's what that looks like in the Coma Creusot generates, for a trusted function called lie, inside the module of a function that calls it. {s1} The body is gone. In its place is any: the function may return anything at all, {s2} as long as the result meets the ensures: here, that it equals ten. {s3} And lie gets no module of its own. Every checked function gets one, full of goals. A trusted function has none.",
    why: 'Shows, in the real output, that trust means a contract with no body behind it.',
    svg: () => {
      const s = 15, y0 = 80, lh = 26, X = 56, cw = s * MW;
      const at = (k, part) => [X + COMA[k].indexOf(part) * cw - 3, y0 + 18 + k * lh, [...part].length * cw + 6];
      const [ax, ay, aw] = at(1, 'any'), [ex, ey, ew] = at(3, '{[@expl:lie ensures] result = (10: UInt32.t)}');
      return hd('What the provers see') + R_(40, y0, 640, 30 + COMA.length * lh, 's', 0.04, { rx: 10, sw: 1.6 }) +
        COMA.map((l, i) => t(X, y0 + 34 + i * lh, l, { s, m: 1, c: i === 0 || i === 6 ? 's' : 'i' })).join('') + cap(40, y0 + 30 + COMA.length * lh + 22, 'trimmed from the generated Coma', { s: 13 }) +
        frag(1, R_(ax, ay, aw, 22, 'b', 0.2, { rx: 4, sw: 1.6 }) + t(700, ay + 16, 'a black box: any result…', { s: 16, c: 'b', w: 600 })) +
        frag(2, R_(ex, ey, ew, 22, 'g', 0.15, { rx: 4, sw: 1.6 }) + t(700, ey + 16, '…that meets the ensures', { s: 16, c: 'g', w: 600 })) +
        frag(3, box(40, 360, 300, 80, 's', { fo: 0.06 }) + t(60, 392, 'module M_victim_of_lie', { s: 16, m: 1, w: 600 }) + t(60, 420, 'its goals', { s: 15, c: 'd' }) +
          box(380, 360, 300, 80, 'r', { fo: 0.04, dash: 1 }) + t(400, 392, 'module M_lie', { s: 16, m: 1, c: 'r', w: 600 }) + t(400, 420, 'never generated: nothing to prove', { s: 15, c: 'd' }));
    } });

  /* ============ S2 · Where it can go ============ */
  const MODL = ['#[trusted]', 'mod foo {', '    pub fn my_unverified_code() -> u32 { 0 }', '    pub mod another_module {', '        pub fn im_out_of_control() -> u32 { 5 }', '    }', '}'];
  add({ s: 2, ti: 'Functions, and whole modules', b: '3',
    tech: 'A Rust panel (from the test suite): #[trusted] mod foo { pub fn my_unverified_code() … pub mod another_module { pub fn im_out_of_control() … } }. Step 1: a blue bracket down the module, blue "trusted" pills beside both functions; caption "closures inside a trusted function: trusted too". Step 2: a gold line "one line can switch off checking for a whole file".',
    mo: ['A trusted module.', 'Everything inside is trusted.', 'Easy to overlook.'],
    vo: "Trusted can go on any function or method. {s1} It can also go on a whole module, and then everything inside it is trusted, nested modules included. The same goes for closures inside a trusted function. {s2} That's convenient, and also easy to overlook: one line at the top of a module can switch off checking for a whole file.",
    why: 'Trust is inherited; a viewer reading code needs to know to look upward.',
    svg: () => hd('Functions, and whole modules') + rcode(40, 80, 600, MODL, { s: 16 }) +
      frag(1, line(656, rY(80, 16, 1) - 10, 656, rY(80, 16, 6) + 8, 'b', { sw: 3 }) + pill(676, rY(80, 16, 2) - 16, 'trusted', 'b') + pill(676, rY(80, 16, 4) - 16, 'trusted', 'b') +
        t(676, rY(80, 16, 0) + 6, 'everything inside', { s: 15, c: 'b', w: 600 }) + cap(40, 310, 'closures inside a trusted function: trusted too', { s: 17 })) +
      frag(2, box(40, 370, 920, 80, 'a', { fo: 0.06 }) + t(500, 418, 'one line can switch off checking for a whole file', { a: 'middle', s: 22, c: 'a', w: 700 })) });

  const DUR = ['impl View for Duration {', '    type ViewTy = Int;', '', '    #[trusted]', '    #[logic(opaque)]', '    #[ensures(result >= 0 &&', '              result <= secs_to_nanos(u64::MAX@) + 999_999_999)]', '    fn view(self) -> Self::ViewTy { dead }', '}'];
  add({ s: 2, ti: 'Logic functions: an axiom', b: '3',
    tech: 'A Rust panel from Creusot\'s own library: impl View for Duration with a #[trusted] #[logic(opaque)] view whose ensures bounds the result (0 ≤ result ≤ secs_to_nanos(u64::MAX@) + 999_999_999) and whose body is dead. Labels: "a duration, in nanoseconds", "dead: no body". Step 1: a flow below: "logic function" → "ensures proved once" (green) → "a fact for every proof" (green). Step 2: the middle box crossed in rose, "skipped"; the last box turns blue: "an axiom: a fact no one proved".',
    mo: ['A trusted logic function.', 'Normally: proved once, then a fact.', 'Trusted: a fact no one proved.'],
    vo: "Logic functions, the ones that exist only in specifications, can be trusted too. This one comes from Creusot's own library. It gives the view of a Duration: its length in nanoseconds, as a mathematical integer. The body is dead, a placeholder: there's nothing to compute it from. {s1} Normally, a logic function's ensures is proved once, in its own module, and then handed to every proof that uses the function, as a fact. {s2} Trusted skips the proof, but keeps the fact. The ensures becomes an axiom: here, that a duration is never negative, and never longer than the longest one Rust can hold.",
    why: 'Trusted logic functions are where libraries state facts they cannot derive.',
    svg: () => hd('Logic functions: an axiom') + rcode(40, 70, 700, DUR, { s: 15 }) +
      t(760, rY(70, 15, 1) + 5, 'a duration, in nanoseconds', { s: 14, c: 'd' }) + t(760, rY(70, 15, 7) + 5, 'dead: no body', { s: 14, c: 'd' }) +
      frag(1, box(40, 340, 220, 64, 's', { fo: 0.06, l: 'logic function', ls: 17 }) + arr(266, 372, 316, 372, 'd') + box(320, 340, 280, 64, 'g', { fo: 0.08, l: 'ensures proved once', ls: 17 }) + arr(606, 372, 656, 372, 'd') +
        box(660, 340, 300, 64, 'g', { fo: 0.08, l: 'a fact for every proof', ls: 17 })) +
      frag(2, line(330, 350, 590, 396, 'r', { sw: 3 }) + line(330, 396, 590, 350, 'r', { sw: 3 }) + t(460, 432, 'skipped', { a: 'middle', s: 17, c: 'r', w: 700 }) +
        R_(660, 340, 300, 64, '#16181d', 1, { sw: 0, rx: 10 }) + box(660, 340, 300, 64, 'b', { fo: 0.1, l: 'an axiom', ls: 18 }) + t(810, 432, 'a fact no one proved', { a: 'middle', s: 17, c: 'b', w: 700 })) });

  const ASM = ['#[ensures(b)]', 'pub fn assume(b: bool) {', '    #[trusted]', '    proof_assert! { b };', '}'];
  add({ s: 2, ti: 'One assertion', b: '3',
    tech: 'Left: a Rust panel from the test suite: #[ensures(b)] pub fn assume(b: bool) { #[trusted] proof_assert! { b }; }. Right: a card "proof_assert!" ⇒ "a goal, then a fact". Step 1: a blue card "#[trusted] proof_assert!" ⇒ "a fact only". Step 2: a rose band: "any caller of assume can assume anything" / "fine in a test; not in real code".',
    mo: ['An assertion.', 'Trusted: a fact only.', 'Assume anything.'],
    vo: "The smallest thing you can trust is a single assertion. An ordinary proof assert is a goal: the provers have to show it holds, and after that, it's a fact. {s1} Marked trusted, it's only a fact. Nobody checks it. {s2} This little function, from Creusot's own tests, puts that to work. Whatever boolean you pass in, it promises it's true. A caller can assume anything at all, which is exactly why something like this belongs in a test, and not in real code.",
    why: 'The finest grain of trust, and how quickly it becomes dangerous.',
    svg: () => hd('One assertion') + rcode(40, 80, 460, ASM, { s: 18 }) +
      box(540, 80, 420, 76, 's', { fo: 0.05 }) + t(560, 112, 'proof_assert!', { s: 17, m: 1, c: 'c', w: 600 }) + t(560, 140, '⇒ a goal, then a fact', { s: 16 }) +
      frag(1, box(540, 176, 420, 76, 'b', { fo: 0.08 }) + t(560, 208, '#[trusted] proof_assert!', { s: 17, m: 1, c: 'b', w: 600 }) + t(560, 236, '⇒ a fact only', { s: 16, c: 'b' })) +
      frag(2, box(40, 300, 920, 100, 'r', { fo: 0.06 }) + t(500, 342, 'any caller of assume can assume anything', { a: 'middle', s: 22, c: 'r', w: 700 }) + t(500, 376, 'fine in a test; not in real code', { a: 'middle', s: 17, c: 'd' })) });

  /* ============ S3 · How a lie spreads ============ */
  const LIE = ['#[trusted]', '#[ensures(result == 10u32)]', 'pub fn lie() -> u32 {', "    5 // I'm evil", '}', '', '#[ensures(result == 10u32)]', 'pub fn victim_of_lie() -> u32 {', '    lie()', '}'];
  add({ s: 3, ti: 'A lie', b: '4',
    tech: 'A Rust panel from Creusot\'s test suite: trusted lie() promising 10 and returning 5 ("I\'m evil"), then victim_of_lie() promising 10 and calling lie(). Step 1: the 5 boxed rose, label "returns 5: nobody checks". Step 2: a green ticket [victim_of_lie ensures] result == 10u32 with ✓. Step 3: a rose band "run it: victim_of_lie() returns 5" / "the proof was right, given its assumption; the assumption was false".',
    mo: ['A false promise.', 'Nobody checks.', 'The caller proves.', 'And returns 5.'],
    vo: "Now, the danger. This trusted function promises to return ten, and returns five. {s1} Creusot doesn't look, so it doesn't notice. {s2} Below it is an ordinary function, not trusted, that promises ten and just calls lie. Its proof goes through, because it believed the promise. {s3} Run it, and it returns five. The proof was right, given its assumption. The assumption was false. This exact pair is in Creusot's own test suite, among the tests that are expected to succeed.",
    why: 'The whole risk of trust in one concrete, real example.',
    svg: () => hd('A lie') + rcode(40, 70, 520, LIE, { s: 16 }) +
      frag(1, markIn(40, 70, 16, 3, LIE[3], '5', 'r') + t(580, rY(70, 16, 3) + 5, 'returns 5: nobody checks', { s: 16, c: 'r', w: 600 })) +
      frag(2, ticket(580, 210, '[victim_of_lie ensures]', 'result == 10u32', 'g', { w: 360 }) + check(912, 252, 'g', 28)) +
      frag(3, box(40, 370, 920, 100, 'r', { fo: 0.06 }) + t(500, 410, 'run it: victim_of_lie() returns 5', { a: 'middle', s: 22, c: 'r', w: 700, m: 1 }) +
        t(500, 446, 'the proof was right, given its assumption; the assumption was false', { a: 'middle', s: 16, c: 'd' })) });

  add({ s: 3, ti: 'Pause: what follows from false?', b: '4',
    tech: PAUSE + ' Card: #[trusted] #[ensures(false)] pub fn my_unverified_code() -> u32 { 0 }; question "After calling it, what can the caller prove?". Ring top right. Step 1: green answer card: "Anything." / "after the call the provers assume false, and every goal follows" / "innocent_victim \'proves\' it returns 10, and returns 5".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "So here's a question. A trusted function promises ensures false. After calling it, what can the caller prove? <gap 4> {s1} Anything at all. After the call, the provers may assume false, and from false, every goal follows. In the same test file, a function called innocent victim calls two of these, then proves that it returns ten, while actually returning five.",
    why: 'The extreme case makes the rule memorable: the ensures of trusted code is believed without limit.',
    svg: () => hd('Your turn') + pz() + rcode(100, 100, 800, ['#[trusted]', '#[ensures(false)]', 'pub fn my_unverified_code() -> u32 { 0 }'], { s: 20 }) +
      t(100, 262, 'After calling it, what can the caller prove?', { s: 24, w: 700 }) +
      frag(1, box(100, 300, 800, 160, 'g', { fo: 0.07 }) + t(130, 344, 'Anything.', { s: 28, c: 'g', w: 800 }) +
        t(130, 384, 'after the call the provers assume false, and every goal follows', { s: 18 }) +
        t(130, 420, "innocent_victim 'proves' it returns 10, and returns 5", { s: 16, c: 'd', m: 1 })) });

  add({ s: 3, ti: 'Lies in logic reach further', b: '4',
    tech: 'Left (blue header "trusted program function"): a caller drawn as three blocks: "before" (slate), "lie()" (blue), "after: poisoned" (rose); caption "only the code after each call". Step 1, right (blue header "trusted logic function"): an arrow to "an axiom" (blue), which fans out to four rose "proof" cards; caption "every proof that mentions it". Step 2: gold line "read trusted logic functions most carefully".',
    mo: ['A lie in a program function.', 'A lie in a logic function.', 'Read those most carefully.'],
    vo: "There's a difference in reach. A false promise on a trusted program function poisons the code after each call to it. {s1} A false ensures on a trusted logic function is an axiom. Any proof that mentions that function gets it, wherever it is, even when the proof is about something else entirely. {s2} So trusted logic functions deserve the closest reading of all.",
    why: 'Distinguishes local from global damage.',
    svg: () => hd('Lies in logic reach further') + box(40, 90, 440, 56, 'b', { fo: 0.08, l: 'trusted program function', ls: 18 }) +
      box(40, 190, 130, 50, 's', { fo: 0.06, l: 'before', ls: 16 }) + box(184, 190, 110, 50, 'b', { fo: 0.12, l: 'lie()', ls: 16, lm: 1 }) + box(308, 190, 172, 50, 'r', { fo: 0.12, l: 'after: poisoned', ls: 16 }) +
      t(260, 280, 'only the code after each call', { a: 'middle', s: 16, c: 'd' }) +
      frag(1, box(520, 90, 440, 56, 'b', { fo: 0.08, l: 'trusted logic function', ls: 18 }) + arr(740, 150, 740, 182, 'd') + box(640, 186, 200, 46, 'b', { fo: 0.12, l: 'an axiom', ls: 17 }) +
        [0, 1, 2, 3].map(i => arr(740, 236, 576 + i * 110, 282, 'd', { sw: 1.8 }) + box(526 + i * 110, 286, 100, 44, 'r', { fo: 0.1, l: 'proof', ls: 15 })).join('') +
        t(740, 362, 'every proof that mentions it', { a: 'middle', s: 16, c: 'd' })) +
      frag(2, t(500, 450, 'read trusted logic functions most carefully', { a: 'middle', s: 22, c: 'a', w: 700 })) });

  /* ============ S4 · Narrower trust ============ */
  add({ s: 4, ti: 'Trusted traits', b: '5',
    tech: 'Top left: a Rust panel, pub struct S; unsafe impl Send for S {}. Top right: a terminal sketch, error: Expected implementation of trait `Send` for `S` to be marked as `#[trusted]`. Step 1: below, the accepted version from the test suite: #[trusted] mod m { unsafe impl Send for super::S {} }, with a green ✓. Step 2: a rules card: "#[trusted] trait: every impl must be #[trusted]" · "Send and Sync: the same" · "#[trusted] impl of an ordinary trait: error".',
    mo: ['Rejected.', 'Accepted, when trusted.', 'The rules.'],
    vo: "Traits can be trusted too. Saying that a type is safe to send to another thread is a claim Creusot can't check. So an impl of Send is rejected, unless it's marked trusted. {s1} Here the impl sits in a trusted module, and that's accepted. {s2} The same goes for Sync, and for any trait you mark trusted yourself: every impl of it must be trusted. The other way round is an error too: a trusted impl of an ordinary trait.",
    why: 'Fills in the trait case, with the exact rules the checker enforces.',
    svg: () => hd('Trusted traits') + rcode(40, 80, 460, ['pub struct S;', '', 'unsafe impl Send for S {}'], { s: 18 }) +
      term(520, 80, 440, ['{r|error}: Expected implementation of', '  trait `Send` for `S` to be marked', '  as `#[trusted]`'], { s: 15, title: 'cargo creusot · sketch' }) +
      frag(1, rcode(40, 220, 460, ['pub struct S;', '', '#[trusted]', 'mod m {', '    unsafe impl Send for super::S {}', '}'], { s: 18 }) + check(460, 336, 'g', 30)) +
      frag(2, box(520, 230, 440, 170, 'a', { fo: 0.06 }) + t(540, 270, '#[trusted] trait: every impl', { s: 16, w: 600 }) + t(540, 294, 'must be #[trusted]', { s: 16, w: 600 }) +
        t(540, 334, 'Send and Sync: the same', { s: 16, w: 600 }) + t(540, 374, '#[trusted] impl of an ordinary trait: error', { s: 16, c: 'r', w: 600 })) });

  const ROSE = ['#[trusted(terminates)]', '#[ensures(result@ == 0)]', 'pub fn rose<T>(r: Rose<T>) -> usize {', '    for r in r.1 {', '        rose(r);', '    }', '    0', '}'];
  add({ s: 4, ti: 'Trusting one thing', b: '5',
    tech: 'Left: a Rust panel from the test suite: #[trusted(terminates)] #[ensures(result@ == 0)] pub fn rose<T>(r: Rose<T>) -> usize, which recurses over a tree with no variant and returns 0. Caption "Rose: a tree type · rose has no variant". Step 1: a blue card "trusted(terminates)": "termination: taken on trust" · "callable from check(terminates)". Step 2: a dashed blue card "trusted(ghost) · for ghost code", a dim card "trusted(positive(T)) · on types", caption "none of these on logic functions".',
    mo: ['A recursive function.', 'Trust only termination.', 'The other narrow forms.'],
    vo: "Plain trusted switches off everything. There are narrower forms that trust just one property. {s1} Trusted terminates says: believe that this function terminates. Creusot skips its termination check, and lets functions that must terminate, the ones marked check terminates, call it anyway. Rose, here, walks a tree recursively with no variant, so its termination can't be checked. {s2} There's a matching form for ghost code, and one about the type parameters of recursive types. None of them is allowed on logic functions.",
    why: 'Shows that trust can be narrow, which is the safer default.',
    svg: () => hd('Trusting one thing') + rcode(40, 80, 520, ROSE, { s: 16 }) + cap(40, 320, 'Rose: a tree type  ·  rose has no variant', { s: 15 }) +
      frag(1, box(600, 80, 360, 120, 'b', { fo: 0.08 }) + t(620, 114, 'trusted(terminates)', { s: 18, m: 1, c: 'b', w: 700 }) + t(620, 148, 'termination: taken on trust', { s: 16 }) + t(620, 176, 'callable from check(terminates)', { s: 15, c: 'd' })) +
      frag(2, box(600, 220, 360, 56, 'b', { fo: 0.04, dash: 1 }) + t(620, 254, 'trusted(ghost)  ·  for ghost code', { s: 15, w: 600 }) +
        box(600, 290, 360, 56, 'd', { fo: 0.04 }) + t(620, 324, 'trusted(positive(T))  ·  on types', { s: 15, c: 'd', w: 600 }) + cap(600, 380, 'none of these on logic functions', { s: 15 })) });

  add({ s: 4, ti: 'Pause: still checked?', b: '5',
    tech: PAUSE + ' Card: #[trusted(terminates)] #[ensures(result@ == 0)] pub fn rose<T>(r: Rose<T>) -> usize { … }; question "Is its ensures still proved?". Step 1: green answer card: "Yes: only termination is trusted" / "rose is not a trusted item: the generated Coma has module M_rose, with goals" / "the ensures is one of them".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "A question. Rose is marked trusted terminates, and promises to return zero. Is that promise still checked? <gap 4> {s1} Yes. Trusted terminates takes only termination on trust. Rose isn't a trusted item, so it gets its own module and its own goals, and the ensures is one of them.",
    why: 'Separates narrow trust from plain trusted.',
    svg: () => hd('Your turn') + pz() + rcode(100, 90, 620, ['#[trusted(terminates)]', '#[ensures(result@ == 0)]', 'pub fn rose<T>(r: Rose<T>) -> usize { … }'], { s: 19 }) +
      t(100, 250, 'Is its ensures still proved?', { s: 24, w: 700 }) +
      frag(1, box(100, 290, 800, 160, 'g', { fo: 0.07 }) + t(130, 332, 'Yes: only termination is trusted', { s: 24, c: 'g', w: 800 }) +
        t(130, 372, 'rose is not a trusted item: the generated Coma has module M_rose,', { s: 17 }) + t(130, 398, 'with goals', { s: 17 }) + t(130, 430, 'the ensures is one of them', { s: 16, c: 'd' })) });

  /* ============ S5 · Keeping it small ============ */
  const LINT = ['#![deny(creusot::trusted_code)]', '', '#[trusted]', '#[ensures(result == 1i32)]', 'fn foo() -> i32 { 1i32 }', '', '#[allow(creusot::trusted_code)]', '#[trusted]', '#[ensures(is_two(result))]', 'pub fn bar() -> i32 { foo() + 1 }'];
  add({ s: 5, ti: 'Find every one', b: '6',
    tech: 'Left: a Rust panel trimmed from a test: #![deny(creusot::trusted_code)], a trusted foo, then #[allow(creusot::trusted_code)] on a trusted bar. Label by the first line: "the lint: off by default". Step 1: foo\'s #[trusted] boxed rose; a terminal sketch: error: used the `#[trusted]` attribute --> trusted_code.rs:6:1. Step 2: the allow line boxed green, label "accepted: on purpose".',
    mo: ['Deny the lint.', 'Every use is an error.', 'Allow it where you mean it.'],
    vo: "So how do you keep trust under control? First, know where it is. Creusot has a lint for exactly this, called trusted code. It's off by default. Deny it at the top of your crate, {s1} and every trusted attribute becomes an error, with its location. {s2} Where you really mean it, allow the lint on that one item. Now every trusted thing in the crate is listed, and each one is a choice someone made on purpose.",
    why: 'The practical tool for auditing trust.',
    svg: () => hd('Find every one') + rcode(40, 70, 560, LINT, { s: 16 }) + t(620, rY(70, 16, 0) + 5, 'the lint: off by default', { s: 15, c: 'd' }) +
      frag(1, markIn(40, 70, 16, 2, LINT[2], '#[trusted]', 'r') + term(620, 130, 340, ['{r|error}: used the', '  `#[trusted]` attribute', ' --> trusted_code.rs:6:1'], { s: 14, title: 'cargo creusot · sketch' })) +
      frag(2, markIn(40, 70, 16, 6, LINT[6], LINT[6], 'g') + t(620, rY(70, 16, 7) + 5, 'accepted: on purpose', { s: 16, c: 'g', w: 600 })) });

  const SPAWN = ['#[requires(…)]', '#[ensures(…)]', '#[trusted]', 'pub fn spawn<F, T>(f: F) -> JoinHandle<T>', 'where …', '{', '    ::std::thread::spawn(|| f(Tokens::new()))', '}'];
  add({ s: 5, ti: 'Thin, and tested', b: '6',
    tech: 'Left: Creusot\'s library\'s trusted thread spawn wrapper, contract elided: the body is one line, ::std::thread::spawn(|| f(Tokens::new())). Captions "Creusot\'s library: its thread spawn wrapper", "one line of body; the contract does the work". Step 1: right, a unit test: #[test] fn lie_keeps_its_promise() { assert_eq!(lie(), 10); }, then a rose "✗ left: 5, right: 10" and "cargo test: caught at once". Step 2: a gold band "your proofs also rest on the library\'s trusted parts".',
    mo: ['Keep it thin.', 'Test it.', 'The library counts too.'],
    vo: "Second, keep each trusted piece thin. Creusot's own library does this. Its version of thread spawn is trusted, but the body is a single line around the standard one, and the contract does the real work. There's little to read, and little to get wrong. {s1} Third, test it. A trusted function is still ordinary Rust, so a unit test can check its promise. This one catches lie straight away. {s2} And remember that your proofs rest on the library's trusted parts, as well as your own.",
    why: 'Turns the risk into habits: thin wrappers, tests, awareness of the library.',
    svg: () => hd('Thin, and tested') + rcode(40, 70, 500, SPAWN, { s: 15 }) + markIn(40, 70, 15, 6, SPAWN[6], SPAWN[6].trim(), 'b') +
      cap(40, 300, "Creusot's library: its thread spawn wrapper", { s: 15 }) + cap(40, 326, 'one line of body; the contract does the work', { s: 15 }) +
      frag(1, rcode(570, 70, 390, ['#[test]', 'fn lie_keeps_its_promise() {', '    assert_eq!(lie(), 10);', '}'], { s: 15 }) +
        t(570, 216, '✗  left: 5, right: 10', { s: 16, m: 1, c: 'r', w: 600 }) + cap(570, 244, 'cargo test: caught at once', { s: 15 })) +
      frag(2, box(40, 380, 920, 80, 'a', { fo: 0.06 }) + t(500, 428, "your proofs also rest on the library's trusted parts", { a: 'middle', s: 22, c: 'a', w: 700 })) });

  /* ============ S6 · Outro ============ */
  add({ s: 6, ti: 'What a tick means', b: '6',
    tech: 'A big green ✓ and the sentence "if everything trusted is right, the rest is right". Step 1: four pills: keep it small · list it: the lint · test it · read it twice. Step 2: title card "Taken on Trust".',
    mo: ['A tick, with a condition.', 'Four habits.', 'Taken on Trust.'],
    vo: "So a green tick always comes with a condition. It says: if everything trusted is right, then the rest is right. {s1} Keep the trusted part small, list it with the lint, test it, and read it twice. {s2} Taken on trust, but only where you chose.",
    why: 'Closes on the precise meaning of a proof that rests on trust.',
    svg: () => check(500, 150, 'g', 90) + t(500, 230, 'if everything trusted is right,', { a: 'middle', s: 28, w: 700 }) + t(500, 270, 'the rest is right', { a: 'middle', s: 28, c: 'g', w: 700 }) +
      frag(1, [['keep it small', 'b'], ['list it: the lint', 'a'], ['test it', 'g'], ['read it twice', 'v']].map(([l, c], i) => box(55 + i * 230, 320, 200, 50, c, { fo: 0.08, l, ls: 17 })).join('')) +
      frag(2, t(500, 480, 'Taken on Trust', { a: 'middle', s: 50, c: 'b', w: 800 })) });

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
