/* Storyboard data: one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when not given) · b: outline beat ids (§ of OUTLINE.md, Part 6)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   On screen and in the VO, the video never mentions the documents it is drawn from.
   Code on screen comes from the checked files in vg/check/part6/ (screen variants: sb_*.rs, all re-run). */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, g, frag, fragOut, stamp, check, cross, ring, rs, tty, trust, verdict, mode, contract, col, n1 } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'What to carry in', fam: 'in' },
    { id: 'S2', name: 'A shared reference that changes', fam: 'ex' },
    { id: 'S3', name: 'A rule about what’s inside: InvCell', fam: 'sp' },
    { id: 'S4', name: 'The key travels separately: PCell', fam: 'pf' },
    { id: 'S5', name: 'Pointers: PPtr', fam: 'pf' },
    { id: 'S6', name: 'Locking a key in a box: invariants', fam: 'a' },
    { id: 'S7', name: 'A protocol made of tokens: VerusSync', fam: 'sp' },
    { id: 'S8', name: 'Logical atomicity', fam: 'a' },
    { id: 'S9', name: 'Writing a logically atomic function', fam: 'pf' },
    { id: 'S10', name: 'Calling a logically atomic function', fam: 'ex' },
    { id: 'S11', name: 'Outro', fam: 'in' },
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
  const PAUSE = 'Template pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';
  const RING = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const rect = (x, y, w, h, c, fo = 0.3, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx || 0}" fill="${col(c)}" fill-opacity="${fo}"${o.sw ? ` stroke="${col(o.sc || c)}" stroke-width="${o.sw}"` : ''}${o.dash ? ' stroke-dasharray="5 5"' : ''}/>`;
  const path = (d, c, o = {}) => `<path d="${d}" fill="${o.fill ? col(o.fill) : 'none'}" fill-opacity="${o.fo != null ? o.fo : 0.2}" stroke="${col(c)}" stroke-width="${o.sw || 2.5}" stroke-linecap="round" stroke-linejoin="round"${o.dash ? ' stroke-dasharray="6 6"' : ''}/>`;
  const BG = '#111318';
  // centre y of line i of a code card drawn by rs(x, y, …, { s })
  const LY = (y, i, s = 14) => n1(y + 9 + i * s * 1.5 + s * 0.75);
  // highlight bars behind lines of a code card already on screen (translucent, drawn over it)
  const hlb = (x, y, lines, is, c, s = 14) => rs(x, y, lines, { s, only: 'hl', hl: [].concat(is), hc: c });
  // a red strike-through across line i of a code card
  const strike = (x, y, i, w, s = 14) => line(x + 12, LY(y, i, s), x + w, LY(y, i, s), 'r', { sw: 2.5 });
  // a terminal for compiler output: rows may start with 'r|', 'g|', 'a|', 'd|', 'ex|' to colour the whole row
  const T = (x, y, w, rows, o = {}) => {
    const fs = o.s || 13;
    const R = rows.map(r => { const m = /^([a-z]{1,2})\|/.exec(r); return m ? [[r.slice(m[0].length), m[1]]] : r; });
    return tty(x, y, w, T.h(rows.length, fs), R, { s: fs, title: o.title });
  };
  T.h = (n, fs = 13) => n1(30 + n * fs * 1.45 + 8);
  // a permission token: a key card with a teal outline; n its name (mono), sub its second line
  const keyg = (x, y, c = 'pf') => `<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${col(c)}" stroke-width="2.2"/>` + line(x + 6, y, x + 19, y, c, { sw: 2.2 }) + line(x + 15, y, x + 15, y + 5, c, { sw: 2 }) + line(x + 19, y, x + 19, y + 5, c, { sw: 2 });
  const key = (x, y, n, sub, o = {}) => {
    const w = o.w || 200, h = o.h || 54, c = o.c || 'pf';
    return box(x, y, w, h, c, { fo: o.fo != null ? o.fo : 0.12, rx: 8, dash: o.dash }) + keyg(x + 16, y + h / 2, c) +
      t(x + 46, sub ? y + 22 : y + h / 2 + 5, n, { s: o.s || 14, m: 1, c: 'i' }) + (sub ? t(x + 46, y + 42, sub, { s: 13, m: 1, c }) : '');
  };
  // the second line of a key card on its own (to swap it at a step)
  const ksub = (x, y, s, c = 'pf') => t(x + 46, y + 42, s, { s: 13, m: 1, c });
  // a cell: a blue box with a number plate
  const cellb = (x, y, id, o = {}) => box(x, y, o.w || 120, o.h || 80, 'ex', { fo: 0.1 }) + (id ? pill(x + 10, y - 12, id, 'ex', { s: 13, h: 24, m: 1, fo: 0.35 }) : '');
  // an invariant's case: a box with a double rim and its rule engraved at the bottom
  const casee = (x, y, w, h, rule, c = 'a') => box(x, y, w, h, c, { fo: 0.05, rx: 6, sw: 3 }) + box(x + 5, y + 5, w - 10, h - 10, c, { fo: 0, rx: 4, sw: 1 }) +
    (rule ? t(x + w / 2, y + h - 14, rule, { a: 'middle', s: 13, c, it: 1 }) : '');
  // an atomic update: an envelope (sealed, or open with the flap up)
  const env = (x, y, o = {}) => {
    const w = o.w || 84, h = o.h || 54, c = o.c || 'pf';
    return box(x, y, w, h, c, { fo: 0.12, rx: 4 }) + (o.open ? path(`M${x} ${y} L${x + w / 2} ${y - h * 0.5} L${x + w} ${y}`, c, { sw: 2 }) : path(`M${x} ${y} L${x + w / 2} ${y + h * 0.55} L${x + w} ${y}`, c, { sw: 2 })) +
      (o.l ? t(x + w / 2, y + h + 18, o.l, { a: 'middle', s: 13, c: o.lc || c }) : '');
  };
  // a credit: a gold coin
  const coin = (x, y, o = {}) => `<circle cx="${x}" cy="${y}" r="${o.r || 14}" fill="${col('a')}" fill-opacity="${o.fo != null ? o.fo : 0.25}" stroke="${col('a')}" stroke-width="2.2"${o.dash ? ' stroke-dasharray="4 4"' : ''}/>` + t(x, y + 5, 'c', { a: 'middle', s: 15, c: 'a', w: 800 });
  // the experimental tag carried by every logical-atomicity frame (kept clear of the ring corner)
  const EXP = pill(690, 30, 'experimental feature', 'a', { s: 13, h: 24, fo: 0.12 });
  // a little arrow-pointer: a pill with its name and an arrow to (x2, y2)
  const ptr = (x, y, n, x2, y2, c = 'ex') => pill(x, y, n, c, { s: 14, h: 28, m: 1, fo: 0.2 }) + arr(x + pill.width(n, 14, 1), y + 14, x2, y2, c);
  // a timeline tick with a label above it
  const tick = (x, y, l, c = 'i', o = {}) => line(x, y - 9, x, y + 9, c, { sw: 3 }) + t(x, y - 16, l, { a: 'middle', s: o.s || 13, m: 1, c: o.lc || c });

  /* ---------------- shared code ---------------- */
  const PLAIN = ['fn main() {', '    let p: *mut u64 = Box::into_raw(Box::new(5));', '    unsafe {', '        *p = 17;', '        let x = *p;', '        drop(Box::from_raw(p));   // free', '        let y = *p;               // read after free', '        println!("{} {}", x, y);', '    }', '}'];
  const PPUAF = ['fn main() {', '    let (p, Tracked(mut perm)) = PPtr::<u64>::new(5);', '    p.write(Tracked(&mut perm), 17);', '    let x = p.read(Tracked(&perm));', '    let v = p.into_inner(Tracked(perm)); // free', '    let y = p.read(Tracked(&perm));      // read after free', '}'];
  const PRED = ['impl Predicate<Option<u64>> for MemoizedCellInvariant {', '    closed spec fn predicate(&self, v: Option<u64>) -> bool {', '        match v {', '            Option::Some(i) => i == result_of_computation(),', '            Option::None => true,', '        }', '    }', '}'];
  const MEMO = ['fn memoized_computation(cell: &InvCell<Option<u64>, MemoizedCellInvariant>) -> (res: u64)', '    ensures res == result_of_computation(),', '{', '    match cell.get() {', '        Option::Some(i) => i,', '        Option::None => {', '            let i = expensive_computation();', '            cell.replace(Option::Some(i));', '            i', '        },', '    }', '}'];
  const RAW = ['fn main() {', '    let cell = InvCell::<u64, spec_fn(u64) -> bool>::new(5, Ghost(|v: u64| v == 5 || v == 13));', '    let r1 = &cell;', '    let r2 = &cell;', '    r1.set(13);', '    let y = r2.get();', '    assert(y == 13);', '}'];
  const PC = ['fn main() {', '    let (cell, Tracked(mut perm)) = PCell::new(5u64);', '    assert(perm.id() == cell.id());', '    assert(perm.value() == 5);', '    let r1 = &cell;', '    let r2 = &cell;', '    r1.write(Tracked(&mut perm), 13);', '    let y = r2.read(Tracked(&perm));', '    assert(y == 13);', '    let x = cell.into_inner(Tracked(perm));', '    assert(x == 13);', '}'];
  const PP = ['fn main() {', '    let (p, Tracked(mut perm)) = PPtr::<u64>::empty();', '    assert(perm.pptr() == p);', '    assert(perm.is_uninit());', '    p.write(Tracked(&mut perm), 17);', '    assert(perm.value() == 17);', '    let x = p.read(Tracked(&perm));', '    assert(x == 17);', '    let v = p.take(Tracked(&mut perm));', '    assert(perm.is_uninit());', '    p.free(Tracked(perm));', '}'];
  const PCOPY = ['fn main() {', '    let (p, Tracked(perm)) = PPtr::<u64>::new(5);', '    let p2 = p;                       // the pointer is Copy', '    let v = p.into_inner(Tracked(perm));', '    let w = p2.read(Tracked(&perm));', '}'];
  const ADD2 = ['fn add_2(cell: &PCell<u8>, Tracked(inv): Tracked<&LocalInvariant<CellId, PointsTo<u8>, EvenCell>>)', '    requires inv.constant() == cell.id(),', '{', '    open_local_invariant!(inv => points_to => {', '        let x = cell.take(Tracked(&mut points_to));', '        let x_plus_2 = if x == 254 { 0 } else { x + 2 };', '        cell.put(Tracked(&mut points_to), x_plus_2);', '    });', '}'];
  const SHARED = ['struct Shared {', '    var: PAtomicU64,', '    inv: Tracked<AtomicInvariant<int, PermissionU64, EvenInv>>,', '}', 'fn add_two(s: &Shared)', '    requires s.wf(),', '{', '    open_atomic_invariant!(s.inv.borrow() => perm => {', '        s.var.fetch_add_wrapping(Tracked(&mut perm), 2);', '    });', '}'];
  const INC = ['fn increment(var: &AtomicU64) -> u64 {', '    let mut curr = var.load(SeqCst);', '    loop {', '        match var.compare_exchange_weak(curr, curr + 1, SeqCst, SeqCst) {', '            Ok(_) => return curr,', '            Err(new) => curr = new,', '        }', '    }', '}'];
  const RESET = ['fn reset(var: &PAtomicU64)', '    atomically (atomic_update) {', '        (perm: PermissionU64) -> (commit: Commit<PermissionU64>),', '        requires', '            perm@.patomic == var.id(),', '        ensures', '            commit@@.patomic == perm@.patomic,', '            commit@@.value == 0,', '        outer_mask any,', '        inner_mask none,', '    },', '{', '    try_open_atomic_update!(atomic_update, mut perm => {', '        var.store(Tracked(&mut perm), 0);', '        Tracked(Commit(perm))', '    });', '}'];
  const ISIG = ['fn increment(var: &PAtomicU64) -> (out: u64)', '    atomically (atomic_update) {', '        (perm: PermissionU64)', '            -> (res: Result<PermissionU64, (PermissionU64, OpenInvariantCredit)>),', '        requires', '            perm@.patomic == var.id(),', '        ensures match res {', '            Err((p, _)) => p@ == perm@,', '            Ok(p) => p@.patomic == perm@.patomic', '                  && p@.value == perm@.value.wrapping_add(1),', '        },', '        outer_mask any,', '        inner_mask none,', '    },', '    ensures', '        out == perm@.value,'];
  const ITOP = ['let wrapped_au = try_open_atomic_update!(au, perm => {', '    curr = var.load(Tracked(&perm));', '    Tracked(Err((perm, credit)))', '});', 'proof { au = wrapped_au.get().tracked_unwrap_err() };'];
  const ILOOP = ['loop invariant au == atomic_update {', '    …', '    let maybe_au = try_open_atomic_update!(au, mut perm => {', '        res = var.compare_exchange_weak(Tracked(&mut perm), curr, next);', '        Tracked(match res { Ok(_) => Ok(perm), Err(_) => Err((perm, credit)) })', '    });', '    match res {', '        Ok(_) => return curr,', '        Err(new) => { proof { au = maybe_au.get().tracked_unwrap_err() }; curr = new; },', '    }', '}'];
  const ONCE = ['{', '    …', '    let wrapped_au = try_open_atomic_update!(au, perm => {', '        curr = var.load(Tracked(&perm));', '        Tracked(Err((perm, credit)))', '    });', '    proof { au = wrapped_au.get().tracked_unwrap_err() };', '', '    // one try, no retry loop', '    let next = curr.wrapping_add(1);', '    let res;', '    try_open_atomic_update!(au, mut perm => {', '        res = var.compare_exchange_weak(Tracked(&mut perm), curr, next);', '        Tracked(Ok(perm))     // commit, whatever happened', '    });', '    curr', '}'];
  const RCLI = ['let (var, Tracked(mut perm)) = PAtomicU64::new(3);', 'reset(&var) atomically |update| {', '    perm = Commit::get(update(perm));', '};', 'assert(perm.is_for(var));', 'assert(perm.points_to(0));'];
  const ICLI = ['let (var, Tracked(mut perm)) = PAtomicU64::new(3);', 'let prev = increment(&var) atomically loop |update|', '    invariant', '        perm.is_for(var),', '        perm.points_to(3),', '{', '    match update(perm) {', '        Err((p, _)) => perm = p,', '        Ok(p) => { perm = p; break }', '    }', '};', 'assert(prev == 3);', 'assert(perm.is_for(var));', 'assert(perm.points_to(4));'];
  const ASET = ['let (var, Tracked(perm)) = PAtomicU64::new(6);', 'let tracked inv = AtomicInvariant::<int, PermissionU64, UserInv>::new(', '    perm.id(), perm, 235', ');'];
  const ACLI = ['let tracked mut credit = vstd::invariant::create_open_invariant_credit();', 'increment(&var) atomically loop |update| {', '    let tracked mut spare = None;', '    open_atomic_invariant!(credit => &inv => perm => {', '        let tracked res = update(perm);', '        match res {', '            Ok(p) => perm = p,', '            Err((p, c)) => { perm = p; spare = Some(c); }', '        }', '    });', '    match spare {', '        None => break,', '        Some(c) => credit = c,', '    }', '};'];

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'It compiles. It runs.', b: '6.1',
    tech: 'Plain Rust code card (00_plain_uaf.rs, 15 px) on the left. Right: a heap box holding 5, a pointer pill p with an arrow into it. Step 1: lines *p = 17 and let x = *p lit gold; the box now holds 17. Step 2: drop(Box::from_raw(p)) and the read after it lit red; the box turns to rubble (red dashed outline, "freed", a "?"), the arrow still points at it. Step 3: two terminals, release build 17 0 and debug build 17 2, and a two-line caption.',
    mo: ['Plain Rust: a heap box and a raw pointer p.', 'Write 17, read it back.', 'Free it; p still points there, and is read.', 'It compiles and runs: 17 0, or 17 2.'],
    vo: "Here's a few lines of ordinary Rust. It puts five on the heap and keeps a raw pointer to it, p. {s1} Inside an unsafe block, it writes seventeen through p, and reads it back. {s2} Then it frees the memory. But p still holds the old address, and the next line reads through it. {s3} It compiles with no warning, and it runs. A release build prints seventeen, zero. A debug build prints seventeen, two. The last read is of freed memory, and what it returns depends on the build.",
    why: 'A use-after-free that Rust accepts once it is inside unsafe: the problem the video solves.',
    svg: () => hd('It compiles. It runs.', 'plain Rust') +
      rs(40, 76, PLAIN, { s: 15 }) +
      t(700, 108, 'heap', { s: 14, c: 'd' }) + box(690, 120, 150, 90, 'ex', { fo: 0.1 }) + ptr(560, 151, 'p', 686, 165) +
      fragOut(1, t(765, 173, '5', { a: 'middle', s: 26, m: 1 })) +
      frag(1, hlb(40, 76, PLAIN, [3, 4], 'a', 15) + fragOut(2, t(765, 173, '17', { a: 'middle', s: 26, m: 1 }))) +
      frag(2, hlb(40, 76, PLAIN, [5, 6], 'r', 15) + box(690, 120, 150, 90, 'r', { fo: 0.08, dash: 1 }) + t(765, 176, '?', { a: 'middle', s: 30, c: 'r', w: 800 }) +
        t(765, 236, 'freed', { a: 'middle', s: 15, c: 'r', w: 700 }) + t(765, 258, 'p still points here', { a: 'middle', s: 14, c: 'd' })) +
      frag(3, tty(40, 345, 440, 84, ['$ rustc -O main.rs && ./main', [['17 0', 'a']]], { title: 'release build', s: 15 }) +
        tty(520, 345, 440, 84, ['$ rustc main.rs && ./main', [['17 2', 'a']]], { title: 'debug build', s: 15 }) +
        t(500, 474, 'It compiles, with no warning. The last read is of freed memory,', { a: 'middle', s: 19, w: 600 }) +
        t(500, 502, 'and what it returns depends on the build.', { a: 'middle', s: 19, c: 'a', w: 600 })) });

  add({ s: 0, ti: 'The same bug, caught', b: '6.1',
    tech: 'Code card: the same program in verus! with PPtr (21_pptr_uaf.rs). Right: pointer p into a heap box holding 17, and below it a teal key card "perm: PointsTo<u64> · holds 17". Step 1: the into_inner line lit teal; the key card fades out, the box turns to rubble, "token moved into into_inner". Step 2: the last line lit red; the E0382 terminal with its three labels on lines 6, 9 and 10 (no results line). Step 3: the last line struck through; a terminal "1 verified, 0 errors", ./main prints 17 17; caption on ghost erasure.',
    mo: ['The same program in Verus: a pointer and a token.', 'into_inner frees the memory and takes the token.', 'The read after free: a borrow error, before the solver.', 'Drop that line: verified; it prints 17 17.'],
    vo: "Now the same program in Verus, with a pointer type from Verus's library, vstd. Making the pointer hands back two things: the pointer p, and a permission token, perm, which says what the memory holds. Every read and write must show it. {s1} Freeing the memory, with into_inner, takes the token for good. {s2} So the read after the free has no token to show. And it's Rust's own borrow checker that says so: borrow of moved value, perm, on a value that doesn't exist at run time. {s3} Delete that line, and it verifies. Compiled, it prints seventeen, seventeen. No run-time checks: the permission was carried separately, and checked.",
    why: 'The whole idea in one picture: the permission travels separately from the pointer, and the borrow checker polices it.',
    svg: () => hd('The same bug, caught', 'Verus, with PPtr') +
      rs(40, 72, PPUAF, { s: 15, gut: 'eeeeeee' }) +
      t(760, 74, 'heap', { s: 14, c: 'd' }) + box(750, 84, 140, 70, 'ex', { fo: 0.1 }) + ptr(630, 105, 'p', 746, 119) +
      fragOut(1, t(820, 127, '17', { a: 'middle', s: 24, m: 1 }) + key(650, 172, 'perm: PointsTo<u64>', 'holds 17', { w: 250 })) +
      frag(1, hlb(40, 72, PPUAF, 4, 'pf', 15) + box(750, 84, 140, 70, 'r', { fo: 0.08, dash: 1 }) + t(820, 127, 'freed', { a: 'middle', s: 15, c: 'r', w: 700 }) +
        key(650, 172, 'perm', 'moved into into_inner', { w: 250, dash: 1, fo: 0.02 })) +
      frag(2, hlb(40, 72, PPUAF, 5, 'r', 15) + T(40, 258, 920, [
        'r|error[E0382]: borrow of moved value: `perm`',
        ' 6 |     let (p, Tracked(mut perm)) = PPtr::<u64>::new(5);',
        '   |                     -------- move occurs because `perm` has type `…PointsTo<u64>` …',
        '…',
        ' 9 |     let v = p.into_inner(Tracked(perm)); // free',
        '   |                                  ---- value moved here',
        '10 |     let y = p.read(Tracked(&perm));      // read after free',
        'r|   |                            ^^^^^ value borrowed here after move'])) +
      frag(3, strike(40, 72, 5, 520, 15) + T(40, 458, 500, ['g|verification results:: 1 verified, 0 errors', '$ ./main', 'a|17 17']) +
        t(570, 490, 'Same pointer, same memory, no run-time checks.', { s: 17, w: 600 }) +
        t(570, 518, 'The token: checked, then erased.', { s: 17, c: 'pf', w: 600 })) });

  add({ s: 0, ti: 'Title card', b: '6.1',
    tech: 'Three small motifs build across the top: a cell with a hatch and two & arrows into it; a raw pointer arrow into a box; two thread lanes reaching into one shared box. Each has a one-line label. Step 4: the title "Ownership You Can’t See" and the line "Verified Rust · video 6 of 9".',
    mo: ['Rust whose ownership hides from the types.', 'Cells written through a shared reference.', 'Raw pointers.', 'Memory shared between threads.', 'Ownership You Can’t See.'],
    vo: "This video is about Rust whose ownership doesn't show in the types. {s1} Cells you can write through a shared reference. {s2} Raw pointers. {s3} And memory shared between threads. {s4} Verus makes that ownership visible again.",
    why: 'Names the three kinds of hidden ownership and the title.',
    svg: () =>
      frag(1, box(140, 120, 120, 80, 'ex', { fo: 0.1 }) + rect(170, 110, 60, 10, 'ex', 0.6, { rx: 3 }) + t(200, 170, '5 ⇒ 13', { a: 'middle', s: 16, m: 1 }) +
        arr(70, 130, 136, 145, 'ex') + arr(70, 195, 136, 180, 'ex') + t(56, 135, '&', { s: 18, m: 1, c: 'ex', a: 'middle' }) + t(56, 200, '&', { s: 18, m: 1, c: 'ex', a: 'middle' }) +
        t(200, 250, 'cells written through &', { a: 'middle', s: 17 })) +
      frag(2, ptr(400, 146, '*mut u64', 516, 160) + box(520, 120, 110, 80, 'ex', { fo: 0.1 }) + t(575, 168, '17', { a: 'middle', s: 18, m: 1 }) +
        t(515, 250, 'raw pointers', { a: 'middle', s: 17 })) +
      frag(3, line(700, 130, 900, 130, 's', { sw: 3 }) + line(700, 200, 900, 200, 's', { sw: 3 }) + t(700, 120, 'thread 1', { s: 13, c: 'd' }) + t(700, 222, 'thread 2', { s: 13, c: 'd' }) +
        box(770, 145, 80, 40, 'a', { fo: 0.1 }) + arr(780, 130, 790, 143, 'a') + arr(840, 200, 830, 187, 'a') +
        t(800, 250, 'memory shared between threads', { a: 'middle', s: 17 })) +
      frag(4, rect(0, 320, 1000, 150, BG, 0.92) + t(500, 395, 'Ownership You Can’t See', { a: 'middle', s: 54, w: 800 }) +
        t(500, 438, 'Verified Rust · video 6 of 9', { a: 'middle', s: 18, c: 'd' })) });

  /* ============ S1 · What to carry in ============ */
  add({ s: 1, ti: 'What to carry in', b: '6.2',
    tech: 'Four tiles in a 2 × 2 grid, built one per step. 1 Contracts: the contract card of expensive_computation (ensures res == result_of_computation()), captions for requires and ensures. 2 Three modes: lilac spec, teal proof, blue exec chips with "what’s true / why / does the work", and "ghost: checked, then erased". 3 Rust ownership: a two-line move, "one owner; a move hands it on", "many & or one &mut". 4 A shared reference is its value: a box holding 5, a window &x onto it, a padlock; "to Verus, a &T is just the T".',
    mo: ['Four things to carry in.', 'Contracts.', 'Three modes.', 'Rust ownership.', 'A shared reference is its value.'],
    vo: "Four things to carry in. {s1} A function's contract. Requires is what callers must promise; ensures is what the function promises back. Callers see the card, never the body. {s2} Three modes. Spec says what's true, proof says why, and exec does the work. Spec and proof are ghost: checked, then erased. {s3} Rust's ownership rules. One owner; a move hands it on, and the old name is dead; and at any moment, many shared references or one mutable one. Verus keeps every rule. {s4} And one more. To Verus, a shared reference is just the value it points to. While the borrow lasts, that value can't change.",
    why: 'The refresher that makes the video stand alone; tile 4 is the rule the next frame breaks.',
    svg: () => {
      const tile = (x, y, title, c) => box(x, y, 450, 222, c, { fo: 0.04 }) + t(x + 20, y + 30, title, { s: 19, w: 800, c });
      return hd('What to carry in') +
        frag(1, tile(40, 76, 'Contracts', 'sp') + contract(60, 120, 'fn expensive_computation() -> (res: u64)', [], ['res == result_of_computation()'], { w: 410, s: 14 }) +
          t(60, 236, '{pf|requires}  what callers must promise', { s: 15 }) + t(60, 258, '{pf|ensures}   what the function promises', { s: 15 }) +
          t(60, 284, 'A caller sees the card, never the body.', { s: 15, c: 'd' })) +
        frag(2, tile(510, 76, 'Three modes', 'pf') + mode(540, 126, 'spec', { w: 110 }) + mode(675, 126, 'proof', { w: 110 }) + mode(810, 126, 'exec', { w: 110 }) +
          t(595, 178, 'what’s true', { a: 'middle', s: 15 }) + t(730, 178, 'why', { a: 'middle', s: 15 }) + t(865, 178, 'does the work', { a: 'middle', s: 15 }) +
          path('M545 200 V210 H780 V200', 'pf', { sw: 2 }) + t(662, 234, 'ghost: checked, then erased', { a: 'middle', s: 15, c: 'pf', w: 600 }) +
          t(865, 234, 'compiled, run', { a: 'middle', s: 15, c: 'ex', w: 600 })) +
        frag(3, tile(40, 318, 'Rust ownership', 'ex') + rs(60, 362, ['let a = v;', 'let b = a;   // a is dead now'], { s: 14 }) +
          t(60, 452, 'One owner; a move hands it on.', { s: 15 }) + t(60, 476, 'Many {ex|&}, or one {ex|&mut}, at any moment.', { s: 15 }) +
          t(60, 506, 'Checked before anything runs.', { s: 15, c: 'd' })) +
        frag(4, tile(510, 318, 'A shared reference is its value', 'a') + box(540, 378, 80, 60, 'ex', { fo: 0.1 }) + t(580, 415, '5', { a: 'middle', s: 22, m: 1 }) + t(580, 458, 'x', { a: 'middle', s: 14, m: 1, c: 'd' }) +
          box(680, 378, 110, 60, 'a', { fo: 0.05, dash: 1 }) + t(735, 415, '&x', { a: 'middle', s: 20, m: 1, c: 'a' }) + arr(676, 408, 626, 408, 'a') + trust(822, 404, { c: 's', s: 1.4 }) +
          t(530, 488, 'To Verus, a {a|&T} is just the {a|T}.', { s: 15 }) + t(530, 510, 'While the borrow lasts, it can’t change.', { s: 15, c: 'd' }));
    } });

  /* ============ S2 · A shared reference that changes ============ */
  add({ s: 2, ti: 'A shared reference that changes', b: '6.3',
    tech: 'Left: a plain-Rust code card (Cell::new(5u64), r1 = &c, r2 = &c, r1.set(13), r2.get()) and, under it, the rule from the refresher: a padlock and "what’s behind & never changes". Right: the cell as a blue box with a hatch, two arrows r1 and r2 into it, holding 5. Step 1: the set line lit; the contents become 13; the padlock gets a red crack and a cross. Step 2: the 13 slides out into a dashed tray; the box keeps only a number plate "id: #1"; the line "In a proof, a cell is its identity". Step 3: grey caption on Rust’s own Cell.',
    mo: ['A shared reference never changes.', 'A Cell changes through &.', 'In a proof, a cell is its identity.', 'vstd provides its own cells.'],
    vo: "Now the thing that breaks that rule. {s1} Rust lets you change a value through a shared reference, if it's inside a cell. Here r1 and r2 borrow the same cell, and r1 sets it to thirteen. That's called interior mutability, and it's good Rust. But Verus assumes what's behind a shared reference never changes. Both can't be true of the contents. {s2} So in a proof, the value of a cell is only its identity, like a pointer's address. It says where, not what. {s3} Rust's own Cell isn't supported inside Verus code. vstd provides cells built for proofs.",
    why: 'The contradiction, and its resolution: a cell is its identity.',
    svg: () => hd('A shared reference that changes') +
      rs(40, 90, ['let c = Cell::new(5u64);', 'let r1 = &c;', 'let r2 = &c;', 'r1.set(13);', 'let y = r2.get();   // 13'], { s: 15, title: 'plain Rust' }) +
      trust(66, 266, { c: 's', s: 1.4 }) + t(92, 272, 'assumed: what’s behind {a|&} never changes', { s: 16 }) +
      box(620, 120, 160, 100, 'ex', { fo: 0.1 }) + rect(670, 110, 60, 10, 'ex', 0.6, { rx: 3 }) +
      ptr(440, 126, 'r1', 616, 148) + ptr(440, 196, 'r2', 616, 196) +
      fragOut(1, t(700, 180, '5', { a: 'middle', s: 26, m: 1 })) +
      frag(1, hlb(40, 90, ['let c = Cell::new(5u64);', 'let r1 = &c;', 'let r2 = &c;', 'r1.set(13);', 'let y = r2.get();   // 13'], 3, 'a', 15) +
        fragOut(2, t(700, 180, '13', { a: 'middle', s: 26, m: 1 })) + t(800, 172, 'r1.set(13)', { s: 15, m: 1, c: 'a' }) +
        path('M56 252 L68 262 L60 270 L74 282', 'r', { sw: 2.5 }) + cross(100, 306) + t(118, 306, 'not with interior mutability', { s: 15, c: 'r', w: 600 })) +
      frag(2, pill(660, 156, 'id: #1', 'ex', { s: 16, h: 32, m: 1, fo: 0.3 }) + box(640, 270, 140, 56, 'd', { fo: 0.04, dash: 1 }) + t(710, 304, '13', { a: 'middle', s: 22, m: 1 }) +
        t(800, 296, 'contents: out of', { s: 14, c: 'd' }) + t(800, 314, 'the picture', { s: 14, c: 'd' }) + arr(700, 226, 705, 264, 'd') +
        t(500, 396, 'In a proof, a cell is its identity.', { a: 'middle', s: 24, w: 800 }) + t(500, 430, 'Like a pointer, it says where, not what.', { a: 'middle', s: 19, c: 'ex', w: 600 })) +
      frag(3, t(500, 500, 'Rust’s own Cell isn’t supported inside verus!; vstd provides cells built for proofs.', { a: 'middle', s: 16, c: 'd' })) });

  add({ s: 2, ti: 'Same contents, different cells', b: '6.3',
    tech: 'Left: two cells with plates #1 and #2, each with a tray holding 5. Step 1: assert(a == b) with a red cross and "assertion failed": same contents, different cells. Step 2: right, cell #1 again; its tray 5 is struck and 13 written; assert(a == a_before) green: the cell didn’t change, only what’s inside. Step 3: a fork in the road at the bottom: a lilac signpost "a rule about what’s inside" (InvCell) and a teal signpost "a key that knows exactly what’s inside" (PCell, PPtr).',
    mo: ['Two cells, both holding 5.', 'a == b fails: different cells.', 'Write 13: a is still a.', 'Two roads: a rule, or a key.'],
    vo: "Two consequences. {s1} Make two cells, both holding five. In a proof, assert a equals b fails: same contents, different cells. {s2} Now write thirteen into the first one. Is it still the same cell? Yes. The cell didn't change; only what's inside did. {s3} So how do you talk about what's inside? There are two roads. A rule about what the cell may hold. Or a key that knows exactly what's inside. The rule comes first.",
    why: 'Makes "a cell is its identity" concrete, and sets up the two halves of the cell story.',
    svg: () => {
      const tray = (x, y, v) => box(x, y, 120, 40, 'd', { fo: 0.04, dash: 1 }) + (v ? t(x + 60, y + 27, v, { a: 'middle', s: 18, m: 1 }) : '');
      return hd('Same contents, different cells') +
        cellb(70, 100, '#1', { h: 60 }) + cellb(250, 100, '#2', { h: 60 }) + tray(70, 176, '5') + tray(250, 176, '5') +
        frag(1, rs(70, 240, ['assert(a == b);'], { s: 15 }) + cross(250, 266) + t(266, 266, 'assertion failed', { s: 15, c: 'r', w: 700 }) +
          t(70, 316, 'same contents, different cells', { s: 16, c: 'd' })) +
        frag(2, cellb(600, 100, '#1', { h: 60 }) + tray(600, 176, '') + t(640, 203, '5', { a: 'middle', s: 18, m: 1, c: 'd' }) + line(630, 198, 650, 198, 'r', { sw: 2 }) +
          t(690, 203, '13', { a: 'middle', s: 18, m: 1 }) + t(740, 140, 'after writing 13', { s: 15, c: 'd' }) +
          rs(600, 240, ['assert(a == a_before);'], { s: 15 }) + check(845, 266) + t(600, 316, 'the cell didn’t change; only what’s inside did', { s: 16, c: 'd' })) +
        frag(3, path('M500 362 V392 M500 392 L290 420 M500 392 L710 420', 'd', { sw: 2.5 }) +
          box(100, 424, 380, 84, 'sp', { fo: 0.1 }) + t(290, 458, 'a rule about what’s inside', { a: 'middle', s: 18, c: 'sp', w: 700 }) + t(290, 486, 'InvCell', { a: 'middle', s: 15, m: 1, c: 'd' }) +
          box(520, 424, 380, 84, 'pf', { fo: 0.1 }) + t(710, 458, 'a key that knows exactly what’s inside', { a: 'middle', s: 18, c: 'pf', w: 700 }) + t(710, 486, 'PCell · PPtr', { a: 'middle', s: 15, m: 1, c: 'd' }));
    } });

  /* ============ S3 · InvCell ============ */
  add({ s: 3, ti: 'Memo with a rule', b: '6.4',
    tech: 'Top-left: the lilac Predicate impl (8 lines). Below: memoized_computation (12 lines, blue; sb_memo_compact.rs, 3 verified). Top-right: the InvCell drawn as a box with a lilac lid engraved "None, or Some(the right answer)", holding None. Step 1: call 1: the None arm lit blue; a pill expensive_computation() ⇒ 2 with an arrow up into the lid; the cell now holds Some(2); a green check at the lid. Step 2: call 2: the Some arm lit green; an arrow out of the box "returns 2". Step 3: a green "3 verified, 0 errors" and the caption "either path: the answer is right".',
    mo: ['A cell that may hold None, or the right answer.', 'Call 1: None, so compute and store Some(2).', 'Call 2: Some(2), so return it.', 'Verified, whichever path a call takes.'],
    vo: "First road: a rule. Say you want to compute an expensive value once, and remember it, in a cell that starts as None. vstd's InvCell takes a rule, called a predicate, about what the cell may hold. Here: None, or Some of the right answer, which is two. {s1} The first call finds None. It computes, and stores Some two, and the rule checks it at the door. {s2} The second call finds Some two, and returns it. {s3} Verified. The proof never predicts which path a call takes. Either way the answer is right, because of what the cell may hold.",
    why: 'The first road: a data invariant on a cell, in a realistic use (memoization).',
    svg: () => hd('Memo with a rule', 'InvCell') +
      rs(40, 70, PRED, { s: 14, gut: 'ssssssss' }) + rs(40, 268, MEMO, { s: 14, gut: 'esseeeeeeeee' }) +
      t(620, 92, 'rule: None, or Some(the right answer)', { s: 14, c: 'sp', w: 600 }) +
      box(650, 118, 170, 84, 'ex', { fo: 0.1 }) + rect(650, 104, 170, 14, 'sp', 0.5, { rx: 3 }) + t(832, 166, 'InvCell', { s: 14, c: 'd' }) +
      fragOut(1, t(735, 168, 'None', { a: 'middle', s: 20, m: 1 })) +
      frag(1, hlb(40, 268, MEMO, [5, 6, 7, 8], 'ex') + t(470, LY(268, 6), 'call 1: None ⇒ compute, store', { s: 14, c: 'ex', w: 600 }) +
        t(735, 168, 'Some(2)', { a: 'middle', s: 20, m: 1 }) + pill(620, 226, 'expensive_computation() ⇒ 2', 'ex', { s: 13, h: 26, m: 1, fo: 0.15 }) +
        arr(735, 224, 735, 206, 'ex') + check(636, 116)) +
      frag(2, hlb(40, 268, MEMO, 4, 'g') + t(470, LY(268, 4), 'call 2: Some(2) ⇒ return 2', { s: 14, c: 'g', w: 600 })) +
      frag(3, t(830, 300, '{g|✓ verified}', { s: 17, w: 700 }) + t(470, 506, 'Either path: the answer is right,', { s: 15, c: 'd' }) + t(470, 526, 'because of what the cell may hold.', { s: 15, c: 'd' })) });

  add({ s: 3, ti: 'Your turn: read after write', b: '6.4',
    tech: 'The 02 program (InvCell with rule v == 5 || v == 13; r1.set(13); y = r2.get(); assert(y == 13)). Below-left: the cell with its lilac lid "v == 5 || v == 13", two arrows r1, r2. Step 1: the question in gold, "You just wrote 13 through r1. Does assert(y == 13) verify?", and the ring. Step 2: the assert line lit red; the terminal: assertion failed, 0 verified, 1 errors. ' + PAUSE,
    mo: ['Write 13 through r1, read y through r2.', 'Does assert(y == 13) verify?', 'No: assertion failed.'],
    vo: "Here's an InvCell whose rule says it may hold five or thirteen. It starts at five. Take two shared references, r1 and r2. Through r1, set it to thirteen. Then read it back through r2. {s1} You just wrote thirteen. Does assert y equals thirteen verify? <gap 4> {s2} It doesn't. Assertion failed.",
    why: 'Pause beat 1: the viewer discovers that a read from an InvCell remembers nothing but the rule.',
    svg: () => hd('Your turn: read after write') +
      rs(40, 76, RAW, { s: 14, gut: 'eeeeeepe' }) +
      t(80, 300, 'v == 5 || v == 13', { s: 14, m: 1, c: 'sp' }) + box(110, 322, 130, 70, 'ex', { fo: 0.1 }) + rect(110, 310, 130, 12, 'sp', 0.5, { rx: 3 }) + t(175, 364, '5 ⇒ 13', { a: 'middle', s: 16, m: 1 }) +
      ptr(40, 330, 'r1', 106, 344) + ptr(40, 372, 'r2', 106, 372) +
      frag(1, RING() + t(640, 322, 'You just wrote 13 through r1.', { a: 'middle', s: 22, c: 'a', w: 700 }) + t(640, 354, 'Does assert(y == 13) verify?', { a: 'middle', s: 22, c: 'a', w: 700 })) +
      frag(2, hlb(40, 76, RAW, 6, 'r') + T(380, 392, 580, ['r|error: assertion failed', '11 |     assert(y == 13);', 'r|   |            ^^^^^^^ assertion failed', 'r|verification results:: 0 verified, 1 errors'])) });

  add({ s: 3, ti: 'Some value that obeys the rule', b: '6.4',
    tech: 'Top: the cell with its lid rule; an arrow out to a sealed lilac chip "y: 5 or 13". Text: a read gives some value that obeys the rule. Step 1: assert(y == 5 || y == 13) with a green check, 1 verified. Step 2: tile "Every write must obey the rule": cell.set(7), terminal precondition not satisfied. Step 3: tile "The rule has to say enough": the memo rule weakened to Option::Some(i) => true; terminal postcondition not satisfied … at the end of the function body. Step 4: gold caption "The rule is all you know: make it say what you need."',
    mo: ['A read gives some value that obeys the rule.', 'Ask for what the rule promises: verified.', 'Every write must obey the rule.', 'The rule has to say enough.', 'Make the rule say what you need.'],
    vo: "Here's why. A read from an InvCell gives you some value that obeys the rule. Nothing more. To the proof, a shared reference can't have changed, so it can't remember your write. {s1} Ask only for what the rule promises, five or thirteen, and it verifies. {s2} The other side of the deal: every write must obey the rule. Setting the cell to seven fails set's precondition. {s3} And the rule has to say enough. Weaken the memo's rule to allow any Some, and memoized computation can't promise the right answer. {s4} Every write must obey the rule, and in exchange, every read does. The rule is all you know, so make it say what you need.",
    why: 'Explains the pause-beat answer and shows the rule working in both directions.',
    svg: () => hd('Some value that obeys the rule') +
      t(56, 94, 'v == 5 || v == 13', { s: 14, m: 1, c: 'sp' }) + box(70, 116, 130, 70, 'ex', { fo: 0.1 }) + rect(70, 104, 130, 12, 'sp', 0.5, { rx: 3 }) +
      arr(206, 150, 262, 150, 'd') + pill(268, 136, 'y: 5 or 13', 'sp', { s: 15, h: 30, m: 1, fo: 0.2 }) +
      t(430, 116, 'A read gives some value that obeys the rule.', { s: 19, w: 700 }) + t(430, 144, 'Nothing more: it can’t remember what you wrote.', { s: 16, c: 'd' }) +
      frag(1, rs(430, 166, ['assert(y == 5 || y == 13);'], { s: 15 }) + check(712, 192) + t(730, 192, '1 verified, 0 errors', { s: 15, c: 'g', w: 700 })) +
      frag(2, t(40, 272, 'Every write must obey the rule', { s: 17, w: 700 }) + cap(40, 296, 'cell.set(7), with the rule v == 5 || v == 13') +
        T(400, 244, 560, ['r|error: precondition not satisfied', '7 |     cell.set(7);', 'r|  |     ^^^^^^^^^^^', '  = note: failed precondition'])) +
      frag(3, t(40, 398, 'The rule has to say enough', { s: 17, w: 700 }) + cap(40, 422, 'the memo’s rule, weakened:') + rs(40, 432, ['Option::Some(i) => true,'], { s: 14 }) +
        T(366, 370, 594, ['r|error: postcondition not satisfied', '44 |           res == result_of_computation(),', 'r|   |           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ failed this postcondition', '…', '   | |_____- at the end of the function body', 'r|verification results:: 1 verified, 1 errors'])) +
      frag(4, t(40, 506, 'The rule is all you know:', { s: 17, c: 'a', w: 700 }) + t(40, 530, 'make it say what you need.', { s: 17, c: 'a', w: 700 })) });

  /* ============ S4 · PCell ============ */
  add({ s: 4, ti: 'Two things, not one', b: '6.5',
    tech: 'Code card: the 10_pcell_ok program (blank lines dropped). Right: PCell::new(5u64) splits into a blue cell with a number plate #1 and no visible contents, "just an address", and a teal key card "perm: PointsTo<u64> · for #1 · holds 5". Step 1: the write line lit; the key card now reads holds 13; "&mut perm: lent, not handed over". Step 2: the read line and assert lit green; "&perm: shown · y == 13 ✓". Step 3: an inset comparing the InvCell pause beat (red) with this (green), and the closing line.',
    mo: ['PCell::new: a cell and a key.', 'write lends the key mutably: now it holds 13.', 'read shows the key: y == 13 verifies.', 'With the key, you know exactly what is there.'],
    vo: "Second road: a key. vstd's PCell, a permissioned cell, comes apart into two things. A cell, which is just an address, with an id. And a ghost token, perm, of type PointsTo, which says which cell it opens and what's inside: five. {s1} To write, you lend the token mutably. You keep it, but the write updates it. Now it holds thirteen. {s2} To read, you show it, with a shared borrow. And now assert y equals thirteen verifies, in the same two-reference program as the pause. {s3} With a rule, a read gave you something allowed. With the key, you know exactly what's there.",
    why: 'The central picture: the data and the right to touch it travel separately.',
    svg: () => hd('Two things, not one', 'PCell') +
      rs(40, 70, PC, { s: 14, gut: 'eeppeeeepepe' }) +
      arr(528, LY(70, 1), 600, 118, 'd') + arr(528, LY(70, 1), 600, 222, 'd') +
      cellb(610, 92, '#1', { w: 130, h: 60 }) + t(760, 128, 'just an address', { s: 15, c: 'd' }) +
      key(610, 196, 'perm: PointsTo<u64>', ' ', { w: 260 }) + fragOut(1, ksub(610, 196, 'for #1 · holds 5')) +
      frag(1, hlb(40, 70, PC, 6, 'pf') + ksub(610, 196, 'for #1 · holds 13') + t(610, 286, '{pf|&mut perm}  lent, not handed over', { s: 15 })) +
      frag(2, hlb(40, 70, PC, [7, 8], 'g') + t(610, 314, '{pf|&perm}  shown · {g|y == 13 ✓}', { s: 15 })) +
      frag(3, box(560, 346, 400, 74, 'd', { fo: 0.04 }) + t(578, 374, 'a rule (InvCell):  assert(y == 13)', { s: 14, m: 1 }) + cross(928, 374) +
        t(578, 402, 'a key (PCell):     assert(y == 13)', { s: 14, m: 1 }) + check(928, 402) +
        t(500, 470, 'With a rule, a read gives something allowed.', { a: 'middle', s: 19, w: 600 }) +
        t(500, 502, 'With the key, you know exactly what’s there.', { a: 'middle', s: 19, c: 'pf', w: 700 })) });

  add({ s: 4, ti: 'A new mode: tracked', b: '6.5',
    tech: 'Top: mode chips spec, proof, exec, then a fourth: tracked, "ghost, but owned". Three rows build. 1: let ghost g = perm; assert(g.value() == 5) ✓; cell.read(Tracked(&g)) ✗ with the real error "expression has mode spec, expected mode proof"; "a photo of a key doesn’t open the door". 2: let tracked t1 = perm; let tracked t2 = perm; "moved here" / "used after move"; E0382 use of moved value. 3: a.write(Tracked(&mut perm_b), 13) ✗ precondition not satisfied; "the key for #2 doesn’t open #1". Bottom: the summary line.',
    mo: ['A fourth mode: tracked, ghost but owned.', 'A ghost copy can describe the key, not use it.', 'A key can be handed on, never duplicated.', 'A key opens only its own cell.'],
    vo: "The token has a mode of its own: tracked. Ghost, so it's erased, but owned, like a real value. {s1} A ghost copy of the token can describe it: its value is five. But a copy isn't a permission. Pass it to read, and Verus says: expression has mode spec, expected mode proof. A photo of a key doesn't open the door. {s2} A tracked token can be moved, never copied. Move perm into t1, then into t2: use of moved value. {s3} And a key opens only its own cell. Write to a with b's token, and write's precondition fails. Tracked ghost state is checked by the borrow checker you already know, then erased.",
    why: 'What tracked means, shown by the three ways to misuse a key.',
    svg: () => {
      const row = (y, f, code, gut, marks, title, rows) => frag(f, rs(40, y, code, { s: 14, gut }) + marks + t(520, y + 18, title, { s: 17, w: 700 }) + T(520, y + 30, 440, rows));
      return hd('A new mode: tracked') +
        mode(40, 72, 'spec', { w: 80 }) + mode(132, 72, 'proof', { w: 80 }) + mode(224, 72, 'exec', { w: 80 }) +
        mode(330, 72, 'tracked', { l: 'tracked: ghost, but owned', w: 236 }) + t(584, 89, 'erased like ghost code, moved and borrowed like a value', { s: 15, c: 'd' }) +
        row(124, 1, ['let ghost g = perm;', 'assert(g.value() == 5);', 'let y = cell.read(Tracked(&g));'], 'ppe',
          check(352, LY(124, 1)) + cross(352, LY(124, 2)) + t(372, LY(124, 2) + 5, 'mode spec', { s: 13, c: 'r', m: 1 }),
          'a photo of a key doesn’t open the door', ['r|error: expression has mode spec, expected mode proof']) +
        row(250, 2, ['let tracked t1 = perm;', 'let tracked t2 = perm;'], 'pp',
          t(296, LY(250, 0) + 5, 'moved here', { s: 13, c: 'ex', m: 1 }) + cross(286, LY(250, 1)) + t(304, LY(250, 1) + 5, 'used after move', { s: 13, c: 'r', m: 1 }),
          'a key can be handed on, never duplicated', ['r|error[E0382]: use of moved value: `perm`']) +
        row(364, 3, ['a.write(Tracked(&mut perm_b), 13);'], 'e', cross(372, LY(364, 0)),
          'the key for #2 doesn’t open #1', ['r|error: precondition not satisfied', '  = note: failed precondition']) +
        frag(3, t(500, 526, 'Tracked ghost state: checked by the borrow checker you already know, then erased.', { a: 'middle', s: 18, c: 'pf', w: 700 }));
    } });

  add({ s: 4, ti: 'What it costs at run time', b: '6.5',
    tech: 'Left: the verified picture, cell #1 with its key card. An arrow labelled --compile. Step 1: the key card fades; right: a bare open box "UnsafeCell<u64>", and the caption "no run-time checks, no lock, no counter". Step 2: a three-level stack: an orange trusted core with a padlock (new · borrow · borrow_mut · into_inner, external_body), teal "write · read · replace: verified on top", lilac "InvCell: built and verified on top". Step 3: two thread lanes passing the bare cell: "PCell is Send and Sync"; "moving the bytes doesn’t matter if you can’t touch them without the key".',
    mo: ['Verified: a cell and its key.', 'Compiled: the key is gone; a bare UnsafeCell.', 'A small trusted core; the rest verified on top.', 'A PCell can even cross threads.'],
    vo: "So what does this cost at run time? {s1} Nothing. Compile it, and every token is erased. What's left is a bare UnsafeCell: no checks, no lock, no counter. {s2} Underneath sits a small trusted core: four primitive functions, taken on trust. Read, write and replace are verified on top of them, and InvCell is verified on top of PCell. {s3} That's also why a PCell can cross threads. Moving the bytes doesn't matter, if you can't touch them without the key.",
    why: 'Ghost erasure made concrete, and honesty about the trusted base.',
    svg: () => hd('What it costs at run time') +
      t(40, 96, 'verified', { s: 15, c: 'd' }) + cellb(60, 128, '#1', { w: 130, h: 64 }) + fragOut(1, key(220, 132, 'perm', 'for #1 · holds 13', { w: 200 })) +
      arr(450, 160, 540, 160, 's') + t(495, 146, '--compile', { a: 'middle', s: 14, m: 1, c: 's' }) +
      frag(1, key(220, 132, 'perm', 'erased', { w: 200, dash: 1, fo: 0, c: 'd' }) +
        t(560, 96, 'compiled', { s: 15, c: 'd' }) + path('M580 128 V192 H730 V128', 'ex', { sw: 2.5 }) + t(655, 172, '13', { a: 'middle', s: 20, m: 1 }) + t(750, 166, 'UnsafeCell<u64>', { s: 15, m: 1, c: 'ex' }) +
        t(40, 252, 'No run-time checks, no lock, no counter: the checking all happened before.', { s: 18, w: 600 })) +
      frag(2, box(40, 286, 470, 48, 'sp', { fo: 0.1, l: 'InvCell: built and verified on top', ls: 15 }) +
        box(40, 342, 470, 48, 'pf', { fo: 0.1, l: 'write · read · replace: verified on PCell’s core', ls: 15 }) +
        box(40, 398, 470, 48, 'tr', { fo: 0.12 }) + trust(64, 420) + t(84, 428, 'trusted core: new · borrow · borrow_mut · into_inner', { s: 15, c: 'tr', w: 600 }) +
        cap(40, 474, 'four small external_body functions, taken on trust')) +
      frag(3, line(560, 320, 940, 320, 's', { sw: 3 }) + line(560, 420, 940, 420, 's', { sw: 3 }) + t(560, 308, 'thread 1', { s: 13, c: 'd' }) + t(560, 442, 'thread 2', { s: 13, c: 'd' }) +
        path('M620 336 V380 H690 V336', 'ex', { sw: 2.5 }) + arr(700, 360, 800, 380, 'ex', { dash: 1 }) + path('M810 386 V404 H880 V386', 'ex', { sw: 2 }) +
        t(560, 486, 'PCell is Send and Sync: moving the bytes', { s: 15 }) + t(560, 508, 'doesn’t matter if you can’t touch them', { s: 15 }) + t(560, 530, 'without the key.', { s: 15, c: 'pf', w: 600 })) });

  /* ============ S5 · PPtr ============ */
  add({ s: 5, ti: 'The life of a heap cell', b: '6.6',
    tech: 'Code card: the 20_pptr_ok program (blank lines dropped). Right: PPtr is an address and Copy; the key card "perm: PointsTo<u64> · pptr() == p · Uninit or Init(v)"; three grips: &perm read, &mut perm write and take, perm moved free. Step 1: a timeline under it, five stations with mini key cards: empty() Uninit, write Init(17), read Init(17), take Uninit, free (gone). Step 2: red note, read right after empty(): precondition not satisfied. Step 3: red note, free while it holds 17: precondition not satisfied; take it out first, or into_inner.',
    mo: ['PPtr: an address, and a token that says what is there.', 'The token through the life of one heap cell.', 'Read before any write: precondition fails.', 'Free while full: precondition fails.'],
    vo: "Pointers work the same way. vstd's PPtr, a permissioned pointer, is just an address, and it's Copy. Its PointsTo token says which pointer it belongs to, and what the memory holds: uninitialised, or a value. Borrow the token to read, borrow it mutably to write, and own it to free. {s1} Follow one heap cell. Empty: uninit. Write seventeen. Read: still seventeen. Take it out: uninit again. Then free takes the token, and it's gone. {s2} Read straight after empty, and read's precondition fails: the token says uninit. {s3} Free while it still holds seventeen, and free's precondition fails: take the value out first, or use into_inner.",
    why: 'PPtr and its token, and how the token’s contents turn memory bugs into contract failures.',
    svg: () => {
      const ST = [['empty()', 'Uninit'], ['write  &mut', 'Init(17)'], ['read  &', 'Init(17)'], ['take  &mut', 'Uninit'], ['free  move', '(gone)']];
      return hd('The life of a heap cell', 'PPtr') +
        rs(40, 70, PP, { s: 14, gut: 'eeppepepepee' }) +
        ptr(560, 80, 'p', 700, 94) + box(704, 74, 80, 40, 'ex', { fo: 0.1 }) + t(800, 100, 'an address, Copy', { s: 15, c: 'd' }) +
        key(560, 132, 'perm: PointsTo<u64>', 'pptr() == p', { w: 270 }) + t(560, 210, 'contents:  {pf|Uninit}  or  {pf|Init(v)}', { s: 15, m: 1 }) +
        t(560, 250, '{pf|&perm}       read', { s: 15, m: 1 }) + t(560, 276, '{pf|&mut perm}   write · take', { s: 15, m: 1 }) + t(560, 302, '{pf|perm}        free (moved)', { s: 15, m: 1 }) +
        frag(1, ST.map(([op, st], i) => {
          const x = 40 + i * 186;
          return t(x + 80, 374, op, { a: 'middle', s: 13, m: 1, c: 'i' }) + box(x, 384, 160, 42, 'pf', { fo: i === 4 ? 0 : 0.12, rx: 8, dash: i === 4 }) +
            keyg(x + 16, 405, i === 4 ? 'd' : 'pf') + t(x + 92, 410, st, { a: 'middle', s: 15, m: 1, c: i === 4 ? 'd' : 'i' }) + (i < 4 ? arr(x + 162, 405, x + 184, 405, 'd', { h: 8 }) : '');
        }).join('')) +
        frag(2, box(40, 448, 450, 90, 'r', { fo: 0.06 }) + t(56, 474, 'read straight after empty()', { s: 16, w: 700 }) + t(56, 498, 'the token says Uninit', { s: 15, c: 'd' }) +
          t(56, 524, '✗ precondition not satisfied', { s: 15, m: 1, c: 'r' })) +
        frag(3, box(510, 448, 450, 90, 'r', { fo: 0.06 }) + t(526, 474, 'free while it holds 17', { s: 16, w: 700 }) + t(526, 498, 'take it out first, or use into_inner', { s: 15, c: 'd' }) +
          t(526, 524, '✗ precondition not satisfied', { s: 15, m: 1, c: 'r' }));
    } });

  add({ s: 5, ti: 'Your turn: a copy of the pointer', b: '6.6',
    tech: 'The 24_pptr_copy program. Right: two pointer pills p and p2 into one heap box holding 5, and one key card perm. Step 1: the question in gold under the picture, and the ring. Step 2: the read through p2 lit red; the E0382 terminal: value moved here at into_inner, value borrowed here after move at p2.read. ' + PAUSE,
    mo: ['p2 is a copy of p; one key.', 'Free through p, read through p2: accepted?', 'No: borrow of moved value.'],
    vo: "Your turn. A pointer is just an address, and it's Copy. So here p2 is a copy of p: two arrows, one cell, one token. The program frees the memory through p, then reads through p2. {s1} p2 is a perfectly good copy of the address. Does Verus accept it? <gap 4> {s2} No. Borrow of moved value, perm. The token moved into into_inner, and the read through p2 has no token to show.",
    why: 'Pause beat 2: copying a pointer does not copy the permission.',
    svg: () => hd('Your turn: a copy of the pointer') +
      rs(40, 76, PCOPY, { s: 15, gut: 'eeeeee' }) +
      ptr(630, 120, 'p', 776, 140) + ptr(630, 168, 'p2', 776, 166) + box(780, 124, 100, 60, 'ex', { fo: 0.1 }) + t(830, 162, '5', { a: 'middle', s: 22, m: 1 }) +
      key(660, 208, 'perm', 'holds 5', { w: 180 }) + t(850, 240, 'one key', { s: 14, c: 'd' }) +
      frag(1, RING() + t(500, 296, 'p2 is a copy of p. Free through p, then read through p2.', { a: 'middle', s: 21, c: 'a', w: 700 }) +
        t(500, 324, 'Does Verus accept it?', { a: 'middle', s: 21, c: 'a', w: 700 })) +
      frag(2, hlb(40, 76, PCOPY, 4, 'r', 15) + T(40, 340, 920, [
        'r|error[E0382]: borrow of moved value: `perm`',
        '6 |     let (p, Tracked(perm)) = PPtr::<u64>::new(5);',
        '  |                     ---- move occurs because `perm` has type `…PointsTo<u64>` …',
        '7 |     let p2 = p;                       // the pointer is Copy',
        '8 |     let v = p.into_inner(Tracked(perm));',
        '  |                                  ---- value moved here',
        '9 |     let w = p2.read(Tracked(&perm));',
        'r|  |                             ^^^^^ value borrowed here after move'])) });

  add({ s: 5, ti: 'Two arrows, one key', b: '6.6',
    tech: 'Top: two pointer arrows into one box, one key card; the line "Copying the pointer copies the address, not the key." Then a table, a row per step: use after free ⇒ error[E0382]: borrow of moved value; double free ⇒ error[E0382]: use of moved value; wrong pointer’s permission ⇒ error: precondition not satisfied, each with its two-line program in mono. Step 4: grey caption on vstd::raw_ptr.',
    mo: ['Two arrows, one key.', 'Use after free.', 'Double free.', 'The wrong pointer’s permission.', 'Raw pointers in general: the same idea.'],
    vo: "Copying the pointer copies the address. It doesn't copy the key, and there's only ever one. {s1} So the classic pointer bugs become errors you already know. Use after free is a borrow of a moved value. {s2} Double free is a use of a moved value: the first free took the token. {s3} And reading one pointer with another's token fails read's precondition. {s4} For general raw pointers, vstd's raw_ptr module uses the same idea, with more detail about how real pointers work.",
    why: 'Sums up the pointer section as a table: C-style bugs on the left, what Verus says on the right.',
    svg: () => {
      const row = (y, f, bug, code, err) => frag(f, line(40, y - 8, 960, y - 8, 'k', { sw: 1.5 }) + t(40, y + 22, bug, { s: 18, w: 700 }) +
        code.map((c, j) => t(40, y + 48 + j * 20, c, { s: 14, m: 1, c: 'p' })).join('') + t(500, y + 22, err, { s: 15, m: 1, c: 'r' }));
      return hd('Two arrows, one key') +
        ptr(60, 84, 'p', 206, 104) + ptr(60, 126, 'p2', 206, 130) + box(210, 88, 90, 56, 'ex', { fo: 0.1 }) + key(330, 90, 'perm', 'only one', { w: 170 }) +
        t(540, 112, 'Copying the pointer copies the address.', { s: 18, w: 600 }) + t(540, 140, 'It doesn’t copy the key.', { s: 18, c: 'pf', w: 700 }) +
        t(40, 196, 'C-style bug', { s: 15, c: 'd', w: 700 }) + t(500, 196, 'what Verus says', { s: 15, c: 'd', w: 700 }) +
        row(214, 1, 'use after free', ['p.into_inner(Tracked(perm));', 'p.read(Tracked(&perm));'], 'error[E0382]: borrow of moved value') +
        row(314, 2, 'double free', ['p.free(Tracked(perm));', 'p.free(Tracked(perm));'], 'error[E0382]: use of moved value') +
        row(414, 3, 'wrong pointer’s permission', ['p.read(Tracked(&perm_q));'], 'error: precondition not satisfied') +
        frag(4, t(500, 530, 'For general *mut T and *const T, vstd::raw_ptr uses the same idea, with more detail about real pointers.', { a: 'middle', s: 15, c: 'd' }));
    } });

  /* ============ S6 · Invariants ============ */
  add({ s: 6, ti: 'A key in a box', b: '6.7',
    tech: 'Top: a PCell<u8> (#1) and a teal case (local invariant) engraved "rule: initialised and even" holding its key card "points_to · holds 4". Bottom: add_2 (sb_even_add2.rs, 2 verified). Step 1: the open_local_invariant! line lit; the key leaves the case. Step 2: take/put lines lit; the key reads holds 6. Step 3: the key goes back in; a green check on the rule. Step 4: right, a lilac InvCell outline around a small cell-and-case pair: "an InvCell = a PCell whose key is locked in an invariant".',
    mo: ['An invariant owns the key, with a rule.', 'add_2 opens it and holds the key.', 'take 4, put 6.', 'The key goes back; the rule holds.', 'That is all an InvCell is.'],
    vo: "To share a key, lock it in a box. An invariant is a tracked object that owns a value, here a cell's token, together with a rule: the cell holds an even number. {s1} add_2 opens it with open_local_invariant, and for the length of the block, it holds the token. {s2} It takes the four out, and puts six back. {s3} When the block ends, the token goes back, and Verus checks the rule again. Anyone may borrow the key for a moment, as long as the rule holds when they give it back. {s4} And that's all an InvCell is: a PCell whose key is locked in an invariant, written and verified in vstd.",
    why: 'Invariants as owners of tokens; reveals how InvCell is built.',
    svg: () => hd('A key in a box', 'a local invariant') +
      cellb(50, 120, '#1', { w: 120, h: 70 }) + t(110, 214, 'PCell<u8>', { a: 'middle', s: 14, m: 1, c: 'd' }) +
      casee(230, 86, 290, 160, 'rule: initialised and even', 'pf') +
      fragOut(1, key(255, 112, 'points_to', 'holds 4', { w: 220 })) +
      frag(1, hlb(40, 330, ADD2, 3, 'pf') + fragOut(3, key(570, 112, 'points_to', ' ', { w: 220 }) + fragOut(2, ksub(570, 112, 'holds 4')) + arr(522, 140, 564, 140, 'pf') +
        t(570, 196, 'open_local_invariant!', { s: 14, m: 1, c: 'pf' }) + frag(2, ksub(570, 112, 'holds 6') + t(570, 220, 'take 4 · put 6', { s: 14, m: 1, c: 'i' })))) +
      frag(2, hlb(40, 330, ADD2, [4, 5, 6], 'ex')) +
      frag(3, key(255, 112, 'points_to', 'holds 6', { w: 220 }) + check(500, 236) + t(375, 286, 'the rule holds when it closes', { a: 'middle', s: 15, c: 'g', w: 700 })) +
      frag(4, box(600, 82, 340, 200, 'sp', { fo: 0.05, dash: 1 }) + t(616, 104, 'InvCell', { s: 15, m: 1, c: 'sp', w: 700 }) +
        cellb(620, 140, '', { w: 70, h: 50 }) + casee(710, 120, 120, 90, '', 'pf') + key(722, 140, '', '', { w: 96, h: 40 }) +
        t(616, 240, '= a PCell whose key is locked', { s: 15 }) + t(616, 262, '  in an invariant, verified in vstd', { s: 15 })) +
      rs(40, 330, ADD2, { s: 14, gut: 'eseppeepe' }) });

  add({ s: 6, ti: 'Across threads', b: '6.7',
    tech: 'Left: Shared (a PAtomicU64 and an AtomicInvariant over its PermissionU64 token) and add_two (one fetch_add_wrapping inside open_atomic_invariant!), from 35_threads_atomic_inv.rs (2 verified); below, the spawn lines and the EvenInv rule. Right: two horizontal thread lanes, a gold-rimmed case between them holding the key "perm · even". Step 1: each lane: open → fetch_add 2 → close ✓. Step 2: the case swapped for a LocalInvariant: the E0277 terminal, cannot be shared between threads safely; caption: an InvCell stays on one thread too.',
    mo: ['An atomic and its key, shared by two threads.', 'Each opens the case for one fetch_add: verified.', 'A local invariant here: rejected by Rust.'],
    vo: "Now two threads. Shared holds an atomic integer, a PAtomicU64, and an atomic invariant that owns its token, a PermissionU64, with the rule: the value is even. Both threads hold an Arc to it. {s1} Each thread opens the invariant around one fetch_add of two, and closes it. Verified. {s2} Make it a local invariant, and Rust itself refuses: cannot be shared between threads safely. A local invariant belongs to one thread. An atomic one can be shared, and that costs something.",
    why: 'Local versus atomic invariants, with Rust’s own Sync check doing the work.',
    svg: () => hd('Across threads', 'an atomic invariant') +
      rs(40, 70, SHARED, { s: 14, gut: 'eeeeeseppee' }) +
      rs(40, 332, ['let h = spawn(move || { add_two(&*s1); });', 'add_two(&*shared);'], { s: 14, gut: 'ee' }) +
      t(450, 350, 'EvenInv:', { s: 14, c: 'sp', w: 700 }) + t(450, 374, 'perm.id() == id && perm.value() % 2 == 0', { s: 14, m: 1, c: 'sp' }) +
      line(630, 128, 940, 128, 's', { sw: 3 }) + line(630, 300, 940, 300, 's', { sw: 3 }) + t(630, 118, 'thread 1', { s: 13, c: 'd' }) + t(630, 322, 'thread 2', { s: 13, c: 'd' }) +
      casee(690, 162, 200, 104, 'AtomicInvariant', 'a') + key(705, 174, 'perm', 'even', { w: 170 }) +
      frag(1, hlb(40, 70, SHARED, [7, 8, 9], 'a') + t(640, 148, 'open · fetch_add 2 · close', { s: 13, m: 1, c: 'i' }) + check(910, 148) +
        t(640, 286, 'open · fetch_add 2 · close', { s: 13, m: 1, c: 'i' }) + check(910, 286)) +
      frag(2, T(40, 400, 920, ['r|error[E0277]: `vstd::invariant::LocalInvariant<…>` cannot be shared between threads safely', '40 |     let h = spawn(move || { add_two(&*s1); });',
        'r|   |             ----- ^^^^^^^^^^^^^^^^^^^^^^^^^^ `…LocalInvariant<…>` cannot be shared between threads safely',
        '   = help: within `Shared`, the trait `std::marker::Sync` is not implemented for `…LocalInvariant<…>`']) +
        t(40, 538, 'An InvCell, built on a LocalInvariant, stays on one thread too.', { s: 15, c: 'd' })) });

  add({ s: 6, ti: 'The price: one step', b: '6.7',
    tech: 'Left: two stores (2, then 4) inside open_atomic_invariant!. Step 1: a red bracket round the block and the error "open_atomic_invariant cannot contain more than one atomic operation"; right, a vertical timeline: open, store 2, a gap where another thread looks in and finds the case open, store 4, close. Step 2: store 3 inside the block; cannot show invariant holds at end of block, 1 verified, 1 errors. Step 3: a teal chip #[verifier::atomic] and the caption about PAtomicU64.',
    mo: ['Two stores inside one atomic invariant block.', 'More than one atomic operation: rejected.', 'Store 3: the rule fails at the close.', 'One atomic step: #[verifier::atomic].'],
    vo: "What does sharing cost? {s1} Put two stores inside one atomic invariant block: two, then four. Both are even, but Verus refuses: no more than one atomic operation. Another thread could look between the two steps, and find the case open and the key gone. So an atomic invariant may be opened only around a single atomic step. {s2} And the rule must hold when it closes. Store three, and Verus cannot show the invariant holds at the end of the block. {s3} One atomic step means a function marked with the verifier atomic attribute. Every PAtomicU64 operation is one, and each takes the PermissionU64 token.",
    why: 'The rule that makes atomic invariants sound: open for exactly one atomic step.',
    svg: () => {
      const A = ['open_atomic_invariant!(inv => perm => {', '    var.store(Tracked(&mut perm), 2);', '    var.store(Tracked(&mut perm), 4);', '});'];
      const B = ['open_atomic_invariant!(inv => perm => {', '    var.store(Tracked(&mut perm), 3);', '});'];
      return hd('The price: one step') +
        rs(40, 72, A, { s: 14, gut: 'peep' }) +
        frag(1, path('M412 78 H424 V170 H412', 'r', { sw: 2.5 }) + T(40, 186, 600, ['r|error: open_atomic_invariant cannot contain more than one atomic operation']) +
          line(740, 92, 740, 400, 's', { sw: 3 }) + t(740, 82, 'this thread', { a: 'middle', s: 13, c: 'd' }) +
          tick(740, 130, '', 'a') + t(756, 135, 'open', { s: 14, m: 1, c: 'a' }) + tick(740, 190, '', 'i') + t(756, 195, 'store 2', { s: 14, m: 1 }) +
          rect(724, 210, 32, 100, 'r', 0.12, { rx: 4 }) + arr(870, 226, 762, 226, 'r', { dash: 1 }) + t(780, 252, 'another thread', { s: 13, c: 'r' }) + t(780, 270, 'looks: case open,', { s: 13, c: 'r' }) + t(780, 288, 'key gone', { s: 13, c: 'r' }) +
          tick(740, 330, '', 'i') + t(756, 335, 'store 4', { s: 14, m: 1 }) + tick(740, 380, '', 'a') + t(756, 385, 'close', { s: 14, m: 1, c: 'a' })) +
        frag(2, rs(40, 262, B, { s: 14, gut: 'pep' }) + T(40, 350, 600, ['r|error: cannot show invariant holds at end of block', 'r|verification results:: 1 verified, 1 errors'])) +
        frag(3, pill(40, 450, '#[verifier::atomic]', 'pf', { s: 15, h: 32, m: 1, fo: 0.2 }) + t(270, 471, 'one atomic step: every PAtomicU64 operation is one,', { s: 16 }) +
          t(270, 495, 'and each takes the PermissionU64 token', { s: 16, c: 'pf' }) +
          t(40, 530, 'load · store · compare_exchange_weak · fetch_add_wrapping · …', { s: 14, m: 1, c: 'd' }));
    } });

  /* ============ S7 · VerusSync ============ */
  add({ s: 7, ti: 'A protocol on paper', b: '6.8',
    tech: 'Top band: plain Rust, two lanes each fetch_add(1), then assert!(val == 2): rustc runs it and the assert passes; grey "a test, not a proof". Step 1: lilac excerpts of the tokenized state machine (sb_verussync_fields.rs, 6 verified): the invariant main_inv, the fields (one token each), and the transition tr_inc_a; "✓ every step keeps the rule". Step 2: the require line struck; the error "could not show invariant `main_inv` on the `post` state" at #[inductive(tr_inc_a)].',
    mo: ['Two threads, one counter, a test.', 'The protocol as a state machine.', 'Drop the guard: the invariant fails.'],
    vo: "Here's plain Rust: two threads each add one to a shared atomic, then main asserts it's two. It runs, and passes. But that's a test, not a proof. {s1} With VerusSync, you write the protocol down as a little state machine. The shared state: a counter, and a flag per thread. The rule every step must keep: the counter equals the number of flags that are set. And the allowed steps: thread A's step requires its flag unset, adds one, and sets the flag. Verus checks every step keeps the rule. {s2} Remove the guard, and the invariant fails on the post state. Without it, one thread could count twice.",
    why: 'VerusSync’s first half: a protocol written as a state machine whose steps are checked against an invariant.',
    svg: () => {
      const INV = ['#[invariant]', 'pub fn main_inv(&self) -> bool {', '    self.counter == (if self.inc_a { 1 as int } else { 0 }) + (if self.inc_b { 1 as int } else { 0 })', '}'];
      const FLD = ['fields {', '    #[sharding(variable)] pub counter: int,', '    #[sharding(variable)] pub inc_a: bool,', '    #[sharding(variable)] pub inc_b: bool,', '}'];
      const TR = ['transition!{', '    tr_inc_a() {', '        require(!pre.inc_a);', '        update counter = pre.counter + 1;', '        update inc_a = true;', '    }', '}'];
      return hd('A protocol on paper', 'VerusSync') +
        box(40, 76, 210, 34, 'ex', { fo: 0.1, l: 'thread 1: fetch_add(1)', ls: 14, lm: 1 }) + box(262, 76, 210, 34, 'ex', { fo: 0.1, l: 'thread 2: fetch_add(1)', ls: 14, lm: 1 }) +
        arr(478, 93, 506, 93, 'd') + box(512, 76, 210, 34, 'ex', { fo: 0.1, l: 'assert!(val == 2)', ls: 14, lm: 1 }) +
        t(736, 92, '{g|✓} runs, passes', { s: 15 }) + t(736, 112, 'a test, not a proof', { s: 14, c: 'd' }) +
        frag(1, rs(40, 140, INV, { s: 14, gut: 'ssss' }) + rs(40, 254, FLD, { s: 14, gut: 'sssss' }) + rs(450, 254, TR, { s: 14, gut: 'sssssss' }) +
          t(40, 404, '{g|✓} every step keeps the rule (6 verified)', { s: 15 }) + t(150, 276, 'shared state: one token per field', { s: 14, c: 'd' }) + t(840, 290, 'an allowed', { s: 14, c: 'd' }) + t(840, 310, 'step', { s: 14, c: 'd' })) +
        frag(2, strike(450, 254, 2, 280) + T(40, 428, 920, ['r|error: could not show invariant `main_inv` on the `post` state', '74 | /         #[inductive(tr_inc_a)]', '75 | |         fn tr_inc_a_preserves(pre: Self, post: Self) {', 'r|verification results:: 5 verified, 1 errors']));
    } });

  add({ s: 7, ti: 'The protocol, handed out as keys', b: '6.8',
    tech: 'Top: a pill X::Instance::initialize(). Three key cards: counter (in a gold case beside the atomic, AtomicU32), inc_a (thread 1 lane), inc_b (thread 2 lane). Step 1: each lane’s atomic_with_ghost! step: fetch_add(1) and the ghost transition together; inc_a and inc_b flip false ⇒ true, the counter card reads 2; bottom-left, the thread-1 code excerpt with tr_inc_a. Step 2: arrows down to finalize(&c, &inc_a_token, &inc_b_token) and a green x == 2. Step 3: the finalize call removed: terminal, assertion failed under x == 2.',
    mo: ['initialize() hands out three tokens.', 'Each thread: one atomic step, real and ghost together.', 'Join: the keys come back; finalize gives x == 2.', 'Without finalize: assertion failed.'],
    vo: "The state machine is tokenized: each field becomes a token of its own. Initialize hands out three. The counter token goes into the atomic's invariant, and each thread gets its own flag. {s1} In each thread, one atomic_with_ghost step does the real fetch_add and, in the same step, the ghost transition: the flag flips to true, and the counter goes up by one. {s2} When the threads are joined, they hand their tokens back. finalize takes all three, and gives you the total: x is two. {s3} Leave out finalize, and the assert fails. The tokens carry the fact. Each thread holds the key to its own part of the protocol.",
    why: 'VerusSync’s second half: the protocol’s fields become tokens that threads own.',
    svg: () => hd('The protocol, handed out as keys', 'one token per field') +
      pill(380, 72, 'X::Instance::initialize()', 'sp', { s: 14, h: 30, m: 1, fo: 0.15 }) +
      arr(420, 104, 200, 150, 'd', { dash: 1 }) + arr(500, 104, 500, 140, 'd', { dash: 1 }) + arr(580, 104, 790, 150, 'd', { dash: 1 }) +
      box(40, 150, 300, 150, 'ex', { fo: 0.03 }) + t(56, 172, 'thread 1', { s: 14, c: 'd' }) + key(60, 186, 'inc_a', ' ', { w: 180 }) + fragOut(1, ksub(60, 186, 'false')) +
      box(660, 150, 300, 150, 'ex', { fo: 0.03 }) + t(676, 172, 'thread 2', { s: 14, c: 'd' }) + key(680, 186, 'inc_b', ' ', { w: 180 }) + fragOut(1, ksub(680, 186, 'false')) +
      casee(380, 144, 240, 110, 'AtomicU32 ↔ counter', 'a') + key(400, 160, 'counter', ' ', { w: 200 }) + fragOut(1, ksub(400, 160, '0')) +
      frag(1, ksub(60, 186, 'true') + ksub(680, 186, 'true') + ksub(400, 160, '2') +
        t(56, 270, 'fetch_add(1) + tr_inc_a', { s: 14, m: 1, c: 'i' }) + t(676, 270, 'fetch_add(1) + tr_inc_b', { s: 14, m: 1, c: 'i' }) +
        rs(40, 384, ['atomic_with_ghost!(&globals.atomic => fetch_add(1);', '    ghost c => {', '        …', '        globals.instance.borrow().tr_inc_a(&mut c, &mut token);', '    }', ');'], { s: 14, gut: 'eppppe' })) +
      frag(2, arr(190, 304, 330, 330, 'pf') + arr(500, 258, 500, 318, 'pf') + arr(810, 304, 670, 330, 'pf') +
        box(260, 322, 480, 40, 'pf', { fo: 0.1, l: 'instance.finalize(&c, &inc_a_token, &inc_b_token);', ls: 14, lm: 1 }) + t(756, 348, '{g|✓ x == 2}', { s: 17, w: 800 })) +
      frag(3, t(612, 400, 'without the finalize call:', { s: 15, c: 'd' }) + T(612, 410, 348, ['r|error: assertion failed', '205 |     assert(x == 2);', 'r|    |            ^^^^^^ assertion failed'])) });

  /* ============ S8 · Logical atomicity ============ */
  add({ s: 8, ti: 'The gap', b: '6.9',
    tech: 'Amber tag "experimental feature" by the title (kept on every frame of this section and the next two). Plain-Rust increment (load, then a compare_exchange_weak retry loop) and reset (one store), from 38_plain_reset_increment.rs. Step 1: a timeline of one call: load, compare-exchange ✗, ✗, ✓, with two other threads’ lanes poking the atomic between the ticks. Step 2: a verified increment_plain holding &mut PermissionU64 (green on its own, 34b), then called inside open_atomic_invariant!: the error "cannot contain non-atomic operations", non-atomic here under the call (34).',
    mo: ['A lock-free increment, and reset.', 'Several steps, with other threads in between.', 'Inside an atomic invariant: non-atomic here.'],
    vo: "One gap is left. Here's a classic lock-free increment in plain Rust. Load the value, then try a compare-exchange from old to old plus one, again and again until it succeeds, and return the old value. And reset, which stores zero. {s1} One call of increment is several atomic steps, with other threads acting in between. Yet from outside it behaves like one atomic plus one. {s2} Verified the ordinary way, holding the counter's token the whole time, it's fine. But if that token is shared in an atomic invariant, you can't call it inside the block: non-atomic here. We need increment to promise that only one of its steps matters. That's logical atomicity. It's marked experimental.",
    why: 'The problem logical atomicity solves, in code the viewer already knows.',
    svg: () => hd('The gap', 'plain Rust') + EXP +
      rs(40, 72, INC, { s: 14 }) + rs(700, 120, ['fn reset(var: &AtomicU64) {', '    var.store(0, SeqCst);', '}'], { s: 14 }) +
      frag(1, line(60, 330, 940, 330, 'i', { sw: 3 }) + t(60, 316, 'one call', { s: 13, c: 'd' }) +
        tick(200, 330, 'load', 'i') + tick(400, 330, 'cmpxchg ✗', 'r') + tick(600, 330, 'cmpxchg ✗', 'r') + tick(800, 330, 'cmpxchg ✓', 'g') +
        line(60, 368, 940, 368, 's', { sw: 1.5, dash: 1 }) + line(60, 388, 940, 388, 's', { sw: 1.5, dash: 1 }) + t(944, 392, '', { s: 13 }) +
        [300, 500, 700].map(x => arr(x, 366, x, 342, 's', { h: 8 })).join('') + arr(520, 386, 520, 344, 's', { h: 8 }) + t(60, 362, 'other threads', { s: 13, c: 's' })) +
      frag(2, t(40, 424, '{g|✓} increment_plain, holding {pf|&mut PermissionU64} throughout: verified on its own. Inside the case:', { s: 15 }) +
        T(40, 434, 920, ['r|error: open_atomic_invariant cannot contain non-atomic operations', '37 | |         increment_plain(var, Tracked(&mut perm));', 'r|   | |         ---------------------------------------- non-atomic here'])) });

  add({ s: 8, ti: 'The linearization point', b: '6.9',
    tech: 'The same one-call timeline, larger. Step 1: the successful compare-exchange lit as the linearization point, a vertical gold line. Step 2: four flags: function pre at entry, atomic pre just before the LP, atomic post just after it, function post at return; with "ordinary contract: entry and return" under the outer two and "atomic contract: the instant of the change" under the inner two. Step 3: a code card #[verifier::atomic] fn reset_physical(…) (46_physically_atomic.rs, 3 verified) and the caption.',
    mo: ['One call, on a timeline.', 'The linearization point.', 'Four moments.', 'reset has one step: atomic for real.'],
    vo: "Step one of the proof: find the moment the change happens. {s1} For increment, it's the compare-exchange that succeeds: the linearization point. Every step before it only looked. {s2} Now there are four moments. The function's precondition, at entry. The atomic precondition, just before the linearization point. The atomic postcondition, just after. And the function's postcondition, at return. The ordinary contract talks about entry and return. The atomic contract talks about the instant the change happens. {s3} reset has only one step, so it's atomic for real. Just mark it with the verifier atomic attribute.",
    why: 'Names the linearization point and the four moments that atomic specs talk about.',
    svg: () => {
      const tk = (x, l, c) => line(x, 241, x, 259, c, { sw: 3 }) + t(x, 284, l, { a: 'middle', s: 13, m: 1, c });
      const flag = (x, y, c) => line(x, 250, x, y, c, { sw: 2 }) + path(`M${x} ${y} L${x + 16} ${y + 7} L${x} ${y + 14}`, c, { sw: 2, fill: c, fo: 0.6 });
      return hd('The linearization point') + EXP +
        line(80, 250, 920, 250, 'i', { sw: 3 }) + tk(140, 'entry', 'i') + tk(280, 'load', 'i') + tk(430, 'cmpxchg ✗', 'r') + tk(580, 'cmpxchg ✗', 'r') +
        tk(720, 'cmpxchg ✓', 'g') + tk(880, 'return', 'i') +
        frag(1, line(720, 128, 720, 262, 'a', { sw: 4 }) + t(720, 116, 'linearization point', { a: 'middle', s: 17, c: 'a', w: 800 })) +
        frag(2, flag(140, 150, 'sp') + t(140, 140, 'function pre', { a: 'middle', s: 15, c: 'sp', w: 700 }) +
          flag(880, 150, 'sp') + t(880, 140, 'function post', { a: 'middle', s: 15, c: 'sp', w: 700 }) +
          flag(690, 196, 'a') + t(680, 190, 'atomic pre', { a: 'end', s: 15, c: 'a', w: 700 }) +
          flag(750, 196, 'a') + t(772, 190, 'atomic post', { s: 15, c: 'a', w: 700 }) +
          t(80, 340, 'The {sp|ordinary contract} talks about entry and return.', { s: 18 }) + t(80, 370, 'The {a|atomic contract} talks about the instant the change happens.', { s: 18 })) +
        frag(3, rs(40, 430, ['#[verifier::atomic]', 'fn reset_physical(var: &PAtomicU64, Tracked(perm): Tracked<&mut PermissionU64>)'], { s: 14, gut: 'pe' }) +
          t(780, 454, 'one store: atomic', { s: 15, c: 'pf' }) + t(780, 476, 'for real (3 verified)', { s: 15, c: 'pf' }) +
          t(40, 522, 'reset has only one step: mark it physically atomic, and call it inside an atomic invariant.', { s: 15, c: 'd' }));
    } });

  add({ s: 8, ti: 'The atomic update', b: '6.9',
    tech: 'Left: the caller, holding a sealed teal envelope "atomic update". Right: increment, with its one-call timeline (load, ✗, ✗, ✓). Step 1: the envelope passes into increment; inside it, the key PermissionU64. Step 2: at the load and each failed compare-exchange, an open envelope and "abort ↺": looked, re-sealed unchanged, envelope back. Step 3: at the successful compare-exchange, a gold "commit": the key used for the one step, the result sealed in, the envelope gone. Bottom: the two definitions. Step 4: one caption on helping.',
    mo: ['A sealed envelope: the atomic update.', 'The caller builds it and hands it in.', 'Before the step: look, re-seal: abort.', 'At the step: use the key, seal the result: commit.', 'Helping: an envelope can go to another thread.'],
    vo: "How does a function make that promise? With a tracked ghost object called an atomic update. Think of it as a sealed envelope. {s1} The caller builds it and passes it in. Inside is the key to the shared state, here the PermissionU64. The function may open it only around one atomic step. {s2} At the first load, and at each failed compare-exchange, it opens the envelope, looks at the key, and seals it again, unchanged. That's an abort, and the envelope comes back. {s3} At the linearization point, it uses the key for its one real step, and seals the result in. That's a commit, and the envelope is gone. {s4} An envelope can even go to another thread through an atomic invariant, to be committed there on your behalf. That's called helping.",
    why: 'The atomic update as a tracked object the callee opens: commit and abort.',
    svg: () => {
      const X = [450, 590, 730, 870];
      return hd('The atomic update', 'a sealed envelope') + EXP +
        box(40, 90, 220, 230, 'ex', { fo: 0.03 }) + t(56, 114, 'caller', { s: 15, c: 'd' }) + fragOut(1, env(108, 170, { l: 'atomic update' })) +
        box(300, 90, 660, 230, 'ex', { fo: 0.03 }) + t(316, 114, 'increment', { s: 15, m: 1, c: 'ex' }) +
        line(330, 290, 930, 290, 'i', { sw: 3 }) + ['load', 'cmpxchg ✗', 'cmpxchg ✗', 'cmpxchg ✓'].map((l, i) => tick(X[i], 290, l, i === 3 ? 'g' : i ? 'r' : 'i')).join('') +
        frag(1, env(108, 170, { l: 'atomic update', dash: 1, c: 'd' }) + arr(214, 160, 312, 160, 'pf') + env(318, 130, { l: '' }) + t(360, 206, 'PermissionU64', { a: 'middle', s: 13, m: 1, c: 'pf' })) +
        frag(2, [0, 1, 2].map(i => env(X[i] - 30, 200, { open: 1, w: 60, h: 38, c: 'd' }) + t(X[i], 256, 'abort ↺', { a: 'middle', s: 13, c: 'd', w: 700 })).join('') +
          box(40, 360, 450, 82, 'd', { fo: 0.05 }) + t(60, 392, 'abort', { s: 18, w: 800, c: 'd' }) + t(60, 420, 'I looked, nothing happened, I’ll try again.', { s: 16 })) +
        frag(3, env(840, 200, { open: 1, w: 60, h: 38, c: 'a' }) + t(870, 256, 'commit', { a: 'middle', s: 14, c: 'a', w: 800 }) + line(870, 150, 870, 242, 'a', { sw: 2.5, dash: 1 }) + line(870, 280, 870, 310, 'a', { sw: 2.5, dash: 1 }) +
          box(510, 360, 450, 82, 'a', { fo: 0.06 }) + t(530, 392, 'commit', { s: 18, w: 800, c: 'a' }) + t(530, 420, 'This is the step. The envelope is gone.', { s: 16 })) +
        frag(4, t(500, 492, 'Helping: an envelope can be passed to another thread through an atomic invariant,', { a: 'middle', s: 16, c: 'd' }) +
          t(500, 516, 'which commits it on your behalf.', { a: 'middle', s: 16, c: 'd' }));
    } });

  /* ============ S9 · Writing a logically atomic function ============ */
  add({ s: 9, ti: 'reset, logically atomic', b: '6.10',
    tech: 'Code card: reset with its atomically block (40_logatom_full.rs, without the resolves assert: 41b, still verifies). A gold outline around the atomically block: "a second contract". Step 1: the try_open_atomic_update! lines lit; right: envelope opens, key out, store 0, key back in as Commit(perm), ✓; bottom caption on masks. Steps 2–4: three red tiles on the right: never opened (cannot show atomic update resolves at end of function), store 1 (cannot show atomic postcondition holds at end of block), opened twice (E0382 use of moved value: `atomic_update`).',
    mo: ['reset, with an atomically block.', 'Open, store 0, commit: verified.', 'Never opened: unresolved.', 'store 1: atomic postcondition fails.', 'Opened twice: use of moved value.'],
    vo: "Here's reset, written with logical atomicity. Beside its signature sits an atomically block: a second contract. Its input, perm, and output, commit, are the key going in and coming out. The atomic ensures says the key comes out holding zero. {s1} The body opens the atomic update with try_open_atomic_update: the key comes out, it stores zero, and the key goes back in, wrapped in Commit. Verified. The masks, any and none, are the most general choice. {s2} Three ways to get it wrong. Never open it, and the atomic update doesn't resolve: the function must reach its linearization point before it returns. {s3} Store one instead of zero, and the atomic postcondition fails. {s4} Open it twice, and it's use of moved value. The atomic update is tracked too. Once committed, it's gone.",
    why: 'The simplest logically atomic function, and its three failure modes.',
    svg: () => {
      const red = (y, f, title, msg) => frag(f, box(650, y, 310, 86, 'r', { fo: 0.06 }) + t(666, y + 24, title, { s: 15, w: 700 }) +
        msg.map((m, j) => t(666, y + 48 + j * 20, m, { s: 13, m: 1, c: 'r' })).join(''));
      return hd('reset, logically atomic') + EXP +
        rs(40, 70, RESET, { s: 14, gut: 'epp' + 'sssss' + 'pppepeppe' }) +
        rect(44, 98, 590, 210, 'a', 0, { rx: 6, sw: 2, sc: 'a' }) + t(650, 120, 'a second contract:', { s: 15, c: 'a', w: 700 }) + t(650, 142, 'the atomic one', { s: 15, c: 'a', w: 700 }) +
        frag(1, hlb(40, 70, RESET, [12, 13, 14, 15], 'pf') + env(650, 170, { open: 1, w: 56, h: 36 }) + t(716, 194, 'store 0 ⇒ Commit(perm)', { s: 13, m: 1 }) + t(716, 216, '{g|✓ verified}', { s: 14, w: 700 }) +
          t(40, 470, 'outer_mask any, inner_mask none: which invariants may be open', { s: 15, c: 'd' }) + t(40, 492, 'around the step; the most general choice.', { s: 15, c: 'd' })) +
        red(240, 2, 'never opened', ['cannot show atomic update', 'resolves at end of function']) +
        red(338, 3, 'store 1 instead of 0', ['cannot show atomic postcondition', 'holds at end of block']) +
        red(436, 4, 'opened twice', ['error[E0382]: use of moved', 'value: `atomic_update`']);
    } });

  add({ s: 9, ti: 'increment’s promise', b: '6.10',
    tech: 'Code card: increment’s signature with its atomically block and ordinary ensures (40_logatom_full.rs). Step 1: the Err arm lit grey, "abort: looked, didn’t touch". Step 2: the Ok arm lit gold, "commit: one higher, wrapping". Step 3: the ordinary ensures lit blue, "returns what it saw when it committed". Step 4: OpenInvariantCredit lit gold and a coin: "a credit handed back to the caller on every abort".',
    mo: ['increment’s output is a Result.', 'Err: abort, the key unchanged.', 'Ok: commit, the value one higher.', 'out: the value it saw when it committed.', 'Each abort also hands back a credit.'],
    vo: "increment's promise is richer, because it can abort. Its output is a Result. {s1} Err is an abort: the key comes back exactly as it went in. Looked, didn't touch. {s2} Ok is a commit: the key comes back with the value one higher, wrapping at the top. {s3} And the ordinary ensures says what it returns: the value the key held at the moment it committed. {s4} Err also carries an OpenInvariantCredit, handed back to the caller on every abort.",
    why: 'Reading an atomic spec with an abort case.',
    svg: () => hd('increment’s promise') + EXP +
      rs(40, 70, ISIG, { s: 14, gut: 'eppppsssssspppps' }) +
      frag(1, hlb(40, 70, ISIG, 7, 'd') + t(420, LY(70, 7) + 5, 'abort: looked, didn’t touch', { s: 14, c: 'd', w: 700 })) +
      frag(2, hlb(40, 70, ISIG, [8, 9], 'a') + t(785, LY(70, 8) + 5, 'commit:', { s: 15, c: 'a', w: 800 }) + t(785, LY(70, 9) + 5, 'one higher, wrapping', { s: 14, c: 'a' })) +
      frag(3, hlb(40, 70, ISIG, [14, 15], 'ex') + t(330, LY(70, 15) + 5, 'returns what it saw when it committed', { s: 15, c: 'ex', w: 600 })) +
      frag(4, hlb(40, 70, ISIG, 3, 'a') + coin(60, 470) + t(86, 476, '{a|OpenInvariantCredit}: a credit handed back to the caller on every abort.', { s: 17 })) });

  add({ s: 9, ti: 'increment’s proof', b: '6.10',
    tech: 'Two code panels (sb_logatom_screen.rs, 6 verified; the loop’s first three lines shown as "…"). Top: the initial load inside an open that returns Tracked(Err((perm, credit))), then tracked_unwrap_err: the envelope comes back. Step 1: the loop: each lap one compare-exchange inside an open that returns Ok(perm) or Err((perm, credit)); on Ok, return curr. Step 2: a timeline abort, abort, abort, commit, a green check, and the two attributes the loop needs.',
    mo: ['The initial load: open, read, abort.', 'The loop: each compare-exchange commits or aborts.', 'abort, abort, …, commit: verified.'],
    vo: "Here's the proof. The body first opens the atomic update for the initial load. It reads the value, and returns Err: an abort, handing back the key and a credit. tracked_unwrap_err recovers the envelope. {s1} Then the loop. Each lap opens the update around exactly one compare-exchange. If it succeeded, return Ok: commit. If it failed, return Err: abort, take the envelope back, and try again with the new value. {s2} So a call runs abort, abort, perhaps more, and finally one commit. Verified. The loop needs two attributes: one allows it to run without a decreases clause, since it may retry forever, and one turns off loop isolation.",
    why: 'The full commit/abort pattern in a real loop.',
    svg: () => hd('increment’s proof') + EXP +
      rs(40, 70, ITOP, { s: 14, gut: 'peppp' }) + t(560, 104, 'initial load: open, read,', { s: 15 }) + t(560, 126, 'abort ⇒ the envelope comes back', { s: 15, c: 'd' }) +
      frag(1, rs(40, 205, ILOOP, { s: 14, gut: 'eepepppeepe' }) + t(110, LY(205, 1) + 5, 'a fresh credit; next = curr.wrapping_add(1)', { s: 14, c: 'd' }) +
        hlb(40, 205, ILOOP, [3, 4], 'a')) +
      frag(2, line(60, 504, 520, 504, 'i', { sw: 3 }) + [['load', 'd', 'abort'], ['cmpxchg', 'd', 'abort'], ['cmpxchg', 'd', 'abort'], ['cmpxchg', 'a', 'commit']].map(([l, c, k], i) =>
        tick(100 + i * 135, 504, l, 'i') + t(100 + i * 135, 534, k, { a: 'middle', s: 14, c, w: 700 })).join('') + check(560, 510) +
        t(600, 486, 'needs two attributes:', { s: 14, c: 'd' }) + t(600, 508, 'exec_allows_no_decreases_clause', { s: 13, m: 1, c: 'pf' }) + t(600, 528, 'loop_isolation(false)', { s: 13, m: 1, c: 'pf' })) });

  add({ s: 9, ti: 'Your turn: one try', b: '6.10',
    tech: 'Code card: the 42c_increment_once_commit body (credit and au set-up shown as "…"): the initial load and abort as before, then one compare-exchange, and Tracked(Ok(perm)) whatever it returned. Step 1: the question in gold at the right, and the ring. Step 2: the second open lit red; right: the two errors in red; bottom terminal: cannot show atomic postcondition holds at end of block, postcondition not satisfied, 5 verified, 1 errors. ' + PAUSE,
    mo: ['One try, then commit whatever happened.', 'Does it verify?', 'No: two errors.'],
    vo: "Your turn. Here's an increment that skips the loop. It does the initial load and aborts, as before. Then it tries the compare-exchange once, and commits, whatever happened. {s1} Does it verify? <gap 4> {s2} No. Two errors. The atomic postcondition fails at the end of the second block. And the function's own postcondition, out equals the value, fails too.",
    why: 'Pause beat 3: committing is a claim, and it can be false.',
    svg: () => hd('Your turn: one try') + EXP +
      rs(40, 70, ONCE, { s: 14, gut: 'eppeppp eeepeppee' }) +
      frag(1, RING() + t(820, 170, 'Tries once,', { a: 'middle', s: 21, c: 'a', w: 700 }) + t(820, 198, 'commits whatever', { a: 'middle', s: 21, c: 'a', w: 700 }) +
        t(820, 226, 'happened.', { a: 'middle', s: 21, c: 'a', w: 700 }) + t(820, 264, 'Does it verify?', { a: 'middle', s: 21, c: 'a', w: 700 })) +
      frag(2, hlb(40, 70, ONCE, [11, 12, 13, 14], 'r') +
        t(700, 318, '✗ atomic postcondition', { s: 15, c: 'r', w: 700 }) + t(718, 338, 'at the second open', { s: 14, c: 'd' }) +
        t(700, 372, '✗ postcondition', { s: 15, c: 'r', w: 700 }) + t(718, 392, 'out == perm@.value', { s: 14, m: 1, c: 'd' }) +
        T(40, 452, 920, ['r|error: postcondition not satisfied', 'r|error: cannot show atomic postcondition holds at end of block', 'r|verification results:: 5 verified, 1 errors'])) });

  add({ s: 9, ti: 'Why one try fails', b: '6.10',
    tech: 'Two lanes. Top (green): load 3, compare-exchange(3, 4) succeeds, value 4; the commit row "value == 3 + 1" ✓. Step 1, bottom (red): load 6; another thread 6 ⇒ 7; compare-exchange(6, 7) fails, value stays 7; the commit row claims 8 ✗; return 6, stale. Line: committing is a claim that this was the step. Step 2: 42d (commit on Ok, abort on Err, no loop): terminal cannot show atomic update resolves at end of function, unresolved atomic update; "abort, and you still owe a commit".',
    mo: ['If the compare-exchange succeeds, the commit is right.', 'If another thread got in first, the commit is false.', 'Abort instead, but no loop: still unresolved.'],
    vo: "Split the one try in two. If the compare-exchange succeeds, the value goes from three to four, and the commit's promise, one higher, holds. {s1} But suppose another thread got in first. We loaded six, the other thread made it seven, so our compare-exchange fails, and the value stays seven. Committing claims it's now eight. It isn't. Committing is a claim that this was the step. When it wasn't, you have to abort and try again, and that's the loop. {s2} Commit on success and abort on failure, but with no loop, and the atomic update never resolves. Abort, and you still owe a commit.",
    why: 'Explains pause beat 3, and why the retry loop is part of the proof.',
    svg: () => {
      const lane = (y, c, title, items, claim, ok) => box(40, y, 920, 130, c, { fo: 0.04 }) + t(56, y + 26, title, { s: 16, w: 700, c }) +
        line(80, y + 76, 900, y + 76, 'i', { sw: 2.5 }) + items.map(([x, l, lc]) => tick(x, y + 76, l, lc || 'i', { s: 14 })).join('') +
        t(500, y + 112, claim, { a: 'middle', s: 16, m: 1, c: ok ? 'g' : 'r' }) + (ok ? check(760, y + 112) : cross(760, y + 112));
      return hd('Why one try fails') + EXP +
        lane(76, 'g', 'the compare-exchange succeeds', [[160, 'load: 3'], [460, 'cmpxchg(3, 4) ✓', 'g'], [760, 'value: 4']], 'commit: value == 3 + 1 == 4', 1) +
        frag(1, lane(222, 'r', 'another thread got in first', [[140, 'load: 6'], [340, 'other thread: 6 ⇒ 7', 's'], [580, 'cmpxchg(6, 7) ✗', 'r'], [800, 'value: 7']], 'commit claims: value == 7 + 1 == 8, but it is 7', 0) +
          t(500, 378, 'Committing is a claim that this was the step. If it wasn’t, abort and try again.', { a: 'middle', s: 17, w: 600 })) +
        frag(2, t(40, 422, 'commit on Ok, abort on Err,', { s: 16, w: 700 }) + t(40, 446, 'but no loop:', { s: 16, w: 700 }) + t(40, 484, 'Abort, and you still', { s: 16, c: 'a' }) + t(40, 506, 'owe a commit.', { s: 16, c: 'a' }) +
          T(330, 408, 630, ['r|error: cannot show atomic update resolves at end of function', ' 88 |       atomically (atomic_update) {', 'r|    |                   ^^^^^^^^^^^^^ unresolved atomic update', 'r|verification results:: 5 verified, 1 errors']));
    } });

  /* ============ S10 · Calling a logically atomic function ============ */
  add({ s: 10, ti: 'Owning the key outright', b: '6.11',
    tech: 'Left: the reset sync client (40_logatom_full.rs, blank lines dropped). Right: the increment sync client with atomically loop. Step 1: reset’s block lit; a slot update(perm): the key goes in and comes back via Commit::get, holding 0; points_to(0) ✓. Step 2: increment’s loop lit; abort ⇒ the key back unchanged (points_to(3), the loop invariant), commit ⇒ holding 4, break; prev == 3 and points_to(4) ✓. Step 3: the loop dropped (44c): terminal cannot show atomic update was committed, with the help line.',
    mo: ['A caller that owns the key outright.', 'reset: one update, the key back holding 0.', 'increment: atomically loop; abort again, commit and break.', 'No loop: cannot show atomic update was committed.'],
    vo: "Now the caller's side, with a caller that owns the key outright. {s1} To call reset, you write reset of var, atomically, and a block with an update function. The block builds the atomic update, and update stands for the moment the library opens it. The key goes in, and Commit's get hands it back, holding zero. {s2} increment can abort, so its call is an atomically loop. Each abort hands the key back unchanged, which is what the loop invariant says. The commit hands it back holding four, and the caller breaks out. {s3} Drop the loop, and Verus cannot show the atomic update was committed. As its help line says: if the update can abort, use atomically loop.",
    why: 'The client side of logical atomicity, with the key owned outright.',
    svg: () => hd('Owning the key outright') + EXP +
      rs(40, 70, RCLI, { s: 14, gut: 'eeppps' }) + rs(500, 112, ICLI, { s: 14, gut: 'eepppppppppppp' }) +
      frag(1, hlb(40, 70, RCLI, [1, 2, 3], 'pf') + check(470, LY(70, 5)) +
        box(60, 236, 160, 44, 'pf', { fo: 0.08, l: 'update(perm)', ls: 14, lm: 1 }) + arr(240, 258, 280, 258, 'pf') + key(286, 232, 'perm', 'holds 0', { w: 170, h: 50 })) +
      frag(2, hlb(500, 112, ICLI, [6, 7, 8, 9], 'a') + check(930, LY(112, 11)) + check(930, LY(112, 13)) +
        t(60, 316, '{d|abort} ⇒ key back unchanged:', { s: 15 }) + t(80, 338, 'points_to(3), the invariant', { s: 14, m: 1, c: 'pf' }) +
        t(60, 368, '{a|commit} ⇒ key back holding 4:', { s: 15 }) + t(80, 390, 'break', { s: 14, m: 1, c: 'pf' })) +
      frag(3, T(40, 430, 920, ['r|error: cannot show atomic update was committed', '163 |   let prev = increment(&var) atomically |update|', '    = help: if the atomic update has an abort case, please use `atomically loop` instead', 'r|verification results:: 5 verified, 1 errors'])) });

  add({ s: 10, ti: 'The key in a shared case', b: '6.11',
    tech: 'Top: the two set-up lines (PAtomicU64::new(6); an AtomicInvariant with UserInv). Below: the async increment client (sb_logatom_screen.rs, the Err arm on one line). Right: UserInv’s rule perm.id() == id; the gold case with the key, and the gold LP line through update(perm). Step 1: the open_atomic_invariant! block lit gold, update(perm) brighter; "open for one step at a time". Step 2: green ✓ beside a red reminder of the earlier non-atomic call; the masks caption.',
    mo: ['The key in a shared atomic invariant.', 'Open the case around one update.', 'Verified: the shared counter is callable.'],
    vo: "Now the key is shared. The counter's token lives in an atomic invariant, whose rule only says it's the token for this variable. {s1} Inside the atomically loop, the caller opens the invariant around exactly one thing: update, the library's step. On an abort, it keeps the credit handed back, for the next lap; on a commit, there's no spare, and the loop breaks. {s2} Verified. Before, the case couldn't stay open across four steps. Now it opens for one step at a time, and only the step that commits changes anything.",
    why: 'Logical atomicity paying off: the shared counter can now be incremented.',
    svg: () => hd('The key in a shared case') + EXP +
      rs(40, 70, ASET, { s: 14, gut: 'eppp' }) + rs(40, 184, ACLI, { s: 14, gut: 'peppppppppeeeee' }) +
      t(705, 128, 'UserInv:', { s: 14, c: 'sp', w: 700 }) + t(705, 150, 'perm.id() == id', { s: 14, m: 1, c: 'sp' }) +
      casee(720, 200, 210, 110, '', 'a') + key(740, 220, 'perm', 'counter', { w: 170 }) + t(825, 330, 'AtomicInvariant', { a: 'middle', s: 13, m: 1, c: 'a' }) +
      frag(1, hlb(40, 184, ACLI, [3, 4, 5, 6, 7, 8, 9], 'a') + hlb(40, 184, ACLI, 4, 'a') + line(700, LY(184, 4), 940, LY(184, 4), 'a', { sw: 3 }) +
        t(705, 380, 'open for one step', { s: 15, c: 'a', w: 700 }) + t(705, 400, 'at a time: update', { s: 15, c: 'a', w: 700 })) +
      frag(2, t(705, 444, '{g|✓} now callable', { s: 15, w: 700 }) + t(705, 468, '{r|✗} before: non-atomic', { s: 15 }) + t(724, 488, 'here', { s: 15, c: 'r' }) +
        t(40, 540, 'outer_mask any: the caller may open any invariant here · inner_mask none: the function opens none of its own.', { s: 14, c: 'd' })) });

  add({ s: 10, ti: 'Paying to open', b: '6.11',
    tech: 'Credits drawn as gold coins. Row 1: reset: one coin bought before the call (the create_open_invariant_credit() line), spent at the open. Step 2: increment: minting inside the loop is red (45c): creating an invariant credit in potentially-unbounded ghost code, "in this `atomically` block with a loop". Step 3: every abort pays a coin back: the Err((p, c)) arm and Some(c) => credit = c; a coin loop "funds the next lap". Step 4: dropping it (45): E0382 use of moved value: `credit`, value moved here, in previous iteration of loop; "a refund".',
    mo: ['Opening an invariant in proof code costs a credit.', 'reset: buy one before the call, spend it once.', 'increment: no minting inside the loop.', 'Each abort refunds a credit.', 'Drop the refund: the next lap can’t pay.'],
    vo: "One last detail. The atomically block is proof code, and opening an invariant in proof code costs a credit. Think of it as a coin. {s1} For reset, the caller buys one coin before the call, and spends it once. {s2} increment's loop might go round forever, so you can't mint coins inside it: creating an invariant credit in potentially unbounded ghost code. {s3} Instead, every abort pays a coin back, the second half of increment's Err, and that coin funds the next lap. {s4} Ignore it, and the next lap has nothing to pay with: use of moved value, credit. That's what the credit in Err was for: a refund.",
    why: 'Why the library hands a credit back on every abort.',
    svg: () => hd('Paying to open', 'invariant credits') + EXP + coin(470, 44, { r: 12 }) +
      frag(1, t(40, 96, 'reset: buy one coin before the call, spend it once', { s: 17, w: 700 }) +
        rs(40, 108, ['let tracked mut credit = vstd::invariant::create_open_invariant_credit();'], { s: 14, gut: 'p' }) +
        coin(720, 128) + arr(740, 128, 800, 128, 'a') + t(808, 133, 'spent at', { s: 14, c: 'd' }) + t(808, 153, 'the open', { s: 14, c: 'd' })) +
      frag(2, t(40, 190, 'increment: the loop may run forever, so no minting inside it', { s: 17, w: 700 }) +
        T(40, 202, 920, ['r|error: creating an invariant credit in potentially-unbounded ghost code', '191 | increment(&var) atomically loop |update| {', '    |                            ---- in this `atomically` block with a loop'])) +
      frag(3, t(40, 324, 'Instead, every abort pays a coin back', { s: 17, w: 700 }) +
        rs(40, 336, ['Err((p, c)) => { perm = p; spare = Some(c); }', '…', 'Some(c) => credit = c,'], { s: 14, gut: 'ppp' }) +
        coin(560, 378) + path('M580 370 C 660 330, 760 330, 820 370', 'a', { sw: 2 }) + arr(818, 368, 826, 376, 'a') + coin(845, 378) +
        t(700, 408, 'abort ⇒ refund ⇒ next lap', { a: 'middle', s: 14, c: 'a' })) +
      frag(4, T(40, 434, 920, ['r|error[E0382]: use of moved value: `credit`', '193 |     open_atomic_invariant!(credit => &inv => perm => {', 'r|    |                            ^^^^^^ value moved here, in previous iteration of loop'])) });

  /* ============ S11 · Outro ============ */
  add({ s: 11, ti: 'Ownership you can’t see', b: '6.12',
    tech: 'Right: the picture of two pointer arrows and one key card. Left: four recap lines built in turn, each with its colour chip: a cell is its identity (lilac); the data and the right to touch it travel separately (teal); share a key by locking it in an invariant (gold); logical atomicity (gold). Step 5: the one-line tease in lilac, and "Verified Rust · video 6 of 9".',
    mo: ['Two arrows, one key.', 'A cell is its identity.', 'The data and the right to touch it travel separately.', 'Share a key by locking it in an invariant.', 'Logical atomicity: one linearization point.', 'An invariant is the heart of a data structure.'],
    vo: "To sum up. {s1} A cell is its identity. Through a shared reference, its contents may be anything its invariant allows. {s2} The data and the right to touch it travel separately. A PCell or PPtr is an address; a tracked PointsTo token holds the permission and the contents. {s3} Share a key by locking it in an invariant: local for one thread, atomic for many, opened for one atomic step. VerusSync splits a whole protocol into keys. {s4} And with logical atomicity, many steps promise one linearization point, through an atomic update that commits once. {s5} An invariant on what a data structure may hold is the heart of verifying one, whether it's a cell or a whole search tree.",
    why: 'The four ideas of the video, and a true closing line.',
    svg: () => {
      const L = (i, c, title, sub) => frag(i + 1, rect(40, 92 + i * 86, 8, 62, c, 0.9, { rx: 3 }) + t(64, 114 + i * 86, title, { s: 19, w: 800, c }) +
        sub.map((s, j) => t(64, 138 + i * 86 + j * 20, s, { s: 15 })).join(''));
      return hd('Ownership you can’t see') +
        ptr(690, 120, 'p', 836, 140) + ptr(690, 168, 'p2', 836, 166) + box(840, 124, 90, 60, 'ex', { fo: 0.1 }) + key(720, 214, 'perm', 'the only key', { w: 190 }) +
        L(0, 'sp', 'A cell is its identity', ['Through &, its contents may be anything its invariant allows (InvCell).']) +
        L(1, 'pf', 'The data and the right to touch it travel separately', ['A PCell or PPtr is an address; a tracked PointsTo token holds', 'the permission and the contents, policed by the borrow checker.']) +
        L(2, 'a', 'Share a key by locking it in an invariant', ['Local for one thread, atomic for many, opened for one atomic step.', 'VerusSync splits a whole protocol into keys.']) +
        L(3, 'a', 'Logical atomicity', ['Many steps promise one linearization point, through a tracked', 'atomic update that commits once.']) +
        frag(5, t(500, 476, 'An invariant on what a data structure may hold is the heart of verifying one,', { a: 'middle', s: 18, c: 'sp', w: 600 }) +
          t(500, 500, 'whether it’s a cell or a whole search tree.', { a: 'middle', s: 18, c: 'sp', w: 600 }) +
          t(500, 540, 'Verified Rust · video 6 of 9', { a: 'middle', s: 15, c: 'd' }));
    } });

  let tsum = 0;
  F.forEach((f, i) => { f.no = i + 1; f.start = tsum; tsum += f.d; });
  G.SB = { SECTIONS, FRAMES: F, TOTAL: tsum };
})(typeof window !== 'undefined' ? window : globalThis);
