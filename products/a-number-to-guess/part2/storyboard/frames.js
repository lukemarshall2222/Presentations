/* Storyboard data for "Too Big, Too Small": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, Part 2 §§ 1–7)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a book, chapter, listing or other video. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, doc, person,
    R_, C_, PA, lc, codeL, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'A secret number', fam: 'em' },
    { id: 'S2', name: 'Comparing', fam: 'se' },
    { id: 'S3', name: 'Text to number', fam: 'ge' },
    { id: 'S4', name: 'Again and again', fam: 'ac' },
    { id: 'S5', name: 'Bad input', fam: 'er' },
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
  // macros (println!) blue
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for', 'break', 'continue', 'in', 'as', 'const', 'trait', 'self', 'Self', 'crate', 'where', 'ref', 'move']);
  const CK = {};
  const RTOK = /(\/\/.*$)|('[a-zα-ω]\b)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*!?)|(\d+\w*)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, lt, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lt) c = RU; else if (str || num) c = 'a'; 
      else if (id) { if (CK[id]) c = CK[id]; else if (RKW.has(id)) c = 'v'; else if (/!$/.test(id)) c = 'b'; else if (/^([ui](8|16|32|64|128|size)|bool|Int|[A-Z]\w*)$/.test(id)) c = 'c'; }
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

  const P1 = ['use std::io;', '', 'fn main() {', '    println!("Guess the number!");', '    println!("Please input your guess.");', '', '    let mut guess = String::new();', '', '    io::stdin()', '        .read_line(&mut guess)', '        .expect("Failed to read line");', '', '    println!("You guessed: {guess}");', '}'];
  const FL = ['use std::cmp::Ordering;', 'use std::io;', 'use rand::Rng;', '', 'fn main() {', '    println!("Guess the number!");', '', '    let secret_number = rand::thread_rng().gen_range(1..=100);', '', '    loop {', '        println!("Please input your guess.");', '', '        let mut guess = String::new();', '        io::stdin()', '            .read_line(&mut guess)', '            .expect("Failed to read line");'];
  const FR = ['        let guess: u32 = match guess.trim().parse() {', '            Ok(num) => num,', '            Err(_) => continue,', '        };', '', '        println!("You guessed: {guess}");', '', '        match guess.cmp(&secret_number) {', '            Ordering::Less => println!("Too small!"),', '            Ordering::Greater => println!("Too big!"),', '            Ordering::Equal => {', '                println!("You win!");', '                break;', '            }', '        }', '    }', '}'];
  const stop = (x, y, n, l, c) => C_(x, y, 26, c, 0.12, { sw: 2.4 }) + t(x, y + 8, String(n), { a: 'middle', s: 22, c, w: 800 }) + t(x, y + 56, l, { a: 'middle', s: 16, w: 600 });
  const filep = (x, y, w, h, title, lines, o = {}) => R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + t(x + 14, y + 22, title, { s: 13, c: 'd', m: 1 }) +
    lines.map((l, i) => t(x + 16, y + 56 + i * (o.lh || 28), l, { s: o.s || 17, m: 1, c: 'i', w: 500 })).join('');
  const cellRow = (x, y, chs, cs) => chs.map((ch, i) => R_(x + i * 50, y, 44, 50, cs[i], 0.08, { rx: 6, sw: 1.6 }) + t(x + i * 50 + 22, y + 33, ch, { a: 'middle', s: 20, m: 1, c: cs[i] })).join('');
  const bar = (x, y, s, k0, k1, c) => R_(x, rY(y, s, k0) - s * 0.62, 5, rY(y, s, k1) - rY(y, s, k0) + s * 1.24, c, 0.9, { rx: 2, sw: 0 });

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'It listens, but it can\'t judge', b: '1',
    tech: 'Left: a Rust panel with the one-guess program (14 lines, size 13). Right top: a terminal run (6 typed, gold) ending in You guessed: 6. Right below: a Cargo.toml panel [dependencies] rand = "0.8.5". Step 1: four pills read (blue, with ✓) · pick (gold) · compare (lilac) · repeat (green); caption "still to build: pick, compare, repeat".',
    mo: ['A program that reads.', 'What it still needs.'],
    vo: "Here's a small Rust program. It asks for a guess, reads a line from the keyboard into a string, and prints it back. Its Cargo dot toml already lists one dependency: rand, a widely used crate for random numbers. {s1} It can listen, but it can't judge. To become a guessing game, it needs three more things: a secret number, a way to compare a guess against it, and a loop that asks again until the player wins.",
    why: 'Recaps only what this video builds on.',
    svg: () => hd('It listens, but it can\'t judge') + rcode(40, 76, 420, P1, { s: 13 }) +
      term(500, 76, 460, ['$ cargo run', 'Guess the number!', 'Please input your guess.', '{a|6}', 'You guessed: 6'], { s: 14 }) +
      filep(500, 260, 460, 110, 'Cargo.toml', ['[dependencies]', 'rand = "0.8.5"'], { s: 16, lh: 26 }) +
      frag(1, pill(40, 420, 'read', 'b', { s: 16, w: 100 }) + check(162, 436, 'g', 20) + pill(194, 420, 'pick', 'a', { s: 16, w: 100 }) + pill(314, 420, 'compare', 'v', { s: 16, w: 110 }) + pill(444, 420, 'repeat', 'g', { s: 16, w: 100 }) +
        cap(40, 490, 'still to build: pick, compare, repeat', { s: 16, c: 'a' })) });

  add({ s: 0, ti: 'Title: Too Big, Too Small', b: '1',
    tech: 'Title "Too Big, Too Small" large; subtitle "A guessing game in Rust: pick a secret, compare, and loop until you win". Step 1: five numbered stops joined by arrows: 1 a secret number · 2 comparing · 3 text to number · 4 again and again · 5 bad input.',
    mo: ['Too Big, Too Small.', 'Five stops.'],
    vo: "Too Big, Too Small. {s1} Five stops: a secret number, comparing a guess with it, turning text into a number, asking again and again, and coping with input that isn't a number at all.",
    why: 'Names the road map.',
    svg: () => t(500, 190, 'Too Big, Too Small', { a: 'middle', s: 56, w: 800 }) + t(500, 236, 'A guessing game in Rust: pick a secret, compare, and loop until you win', { a: 'middle', s: 20, c: 'd' }) +
      frag(1, stop(120, 340, 1, 'a secret number', 'b') + arr(150, 340, 280, 340, 'd') + stop(310, 340, 2, 'comparing', 'a') + arr(340, 340, 470, 340, 'd') + stop(500, 340, 3, 'text to number', 'c') +
        arr(530, 340, 660, 340, 'd') + stop(690, 340, 4, 'again and again', 'v') + arr(720, 340, 850, 340, 'd') + stop(880, 340, 5, 'bad input', 'r')) });

  /* ============ S1 · A secret number ============ */
  add({ s: 1, ti: 'Pick a secret', b: '2',
    tech: 'Top: Rust panel use rand::Rng; (blank) let secret_number = rand::thread_rng().gen_range(1..=100); at size 16. Step 1: rand::thread_rng() marked teal; card "a random number generator: local to this thread, seeded by the operating system". Step 2: .gen_range(1..=100) marked gold; card "a number in the range 1 to 100". Step 3: a dim note at the bottom: "this is rand 0.8, as Cargo.toml says; rand 0.10 spells it use rand::RngExt; rand::rng().random_range(1..=100)".',
    mo: ['Two lines.', 'A generator.', 'A number in a range.', 'Spelling depends on the version.'],
    vo: "Picking a secret takes two lines. {s1} rand colon colon thread_rng gives us a random number generator. It's local to the current thread of execution, and the operating system seeds it. {s2} On it, we call gen range with a range: from one up to a hundred. The result is our secret number. {s3} One caution: this is how rand zero point eight spells it, the version in our Cargo dot toml. The newer zero point ten calls the same things rng and random range.",
    why: 'The two lines, with the version they belong to.',
    svg: () => { const L = 'let secret_number = rand::thread_rng().gen_range(1..=100);';
      return hd('Pick a secret') + rcode(40, 76, 620, ['use rand::Rng;', '', L], { s: 16 }) +
        frag(1, markIn(40, 76, 16, 2, L, 'rand::thread_rng()', 'c') + box(40, 210, 440, 120, 'c', { fo: 0.06 }) + t(60, 246, 'a random number generator', { s: 18, c: 'c', w: 700 }) + t(60, 280, 'local to this thread,', { s: 16 }) + t(60, 306, 'seeded by the operating system', { s: 16 })) +
        frag(2, markIn(40, 76, 16, 2, L, '.gen_range(1..=100)', 'a') + box(520, 210, 440, 120, 'a', { fo: 0.06 }) + t(540, 246, 'a number in the range', { s: 18, c: 'a', w: 700 }) + t(540, 290, '1 to 100', { s: 22, m: 1 })) +
        frag(3, cap(40, 390, 'this is rand 0.8, as Cargo.toml says. In rand 0.10:', { s: 16 }) + rl(40, 430, 'use rand::RngExt;', { s: 16 }) + rl(40, 462, 'rand::rng().random_range(1..=100)', { s: 16 }));
    } });

  add({ s: 1, ti: 'A trait brings methods', b: '2',
    tech: 'Top: a teal box "trait Rng" holding pills gen · gen_range · gen_bool · fill; beside it use rand::Rng; ⇒ "its methods can be called". Step 1: a terminal with the real error when the use line is missing (trimmed): error[E0599]: no method named `gen_range` found for struct `ThreadRng` in the current scope · = help: items from traits can only be used if the trait is in scope · help: trait `Rng` which provides `gen_range` is implemented but not in scope; perhaps you want to import it · 1 + use rand::Rng;',
    mo: ['A trait: shared methods.', 'Leave it out.'],
    vo: "Now the first line. gen range is a method of a trait called Rng. A trait describes a set of methods that different types can share. And a trait's methods can only be called when the trait is in scope; that's what use rand colon colon Rng does. {s1} Leave it out, and the compiler stops: no method named gen range. Then it explains: items from traits can only be used if the trait is in scope, and it shows the exact line to add. Traits are a big topic of their own. For now: when a crate's examples bring a trait in, do the same.",
    why: 'Why the use line is needed, with the compiler\'s own help.',
    svg: () => hd('A trait brings methods') + box(40, 80, 460, 150, 'c', { fo: 0.06 }) + t(60, 114, 'trait Rng', { s: 18, m: 1, c: 'c', w: 700 }) +
      ['gen', 'gen_range', 'gen_bool', 'fill'].map((n, i) => pill(60 + i * 108, 150, n, 'c', { s: 14, w: 100 })).join('') + t(60, 214, 'methods any generator can have', { s: 15, c: 'd' }) +
      rl(560, 140, 'use rand::Rng;', { s: 20 }) + t(560, 186, '⇒ its methods can be called', { s: 17, c: 'g' }) +
      frag(1, term(40, 270, 920, ['{r|error[E0599]}: no method named `gen_range` found for struct `ThreadRng`', '  in the current scope', '  = {b|help}: items from traits can only be used if the trait is in scope', '{b|help}: trait `Rng` which provides `gen_range` is implemented but not in scope;', '  perhaps you want to import it', '  {g|1 + use rand::Rng;}'], { s: 14, title: 'without the use line · cargo build, trimmed' })) });

  add({ s: 1, ti: 'Pause: does the range include 100?', b: '2',
    tech: 'Top: 1..=100 with a number line, filled dots at 1 and 100, "includes both ends". Gold question card: "gen_range(1..100): can it ever return 100?" Ring top right. Step 1: a second number line for 1..100 with a filled dot at 1 and an open dot at 100, "1 to 99: the end is excluded"; green note "..= brings the end in".',
    mo: ['The inclusive range, and the question; the ring counts down.', 'The answer.'],
    vo: "That range, one dot dot equals a hundred, includes both ends: one and a hundred. Now drop the equals sign. Could gen range of one dot dot a hundred ever return a hundred? <gap 4> {s1} No. Two dots on their own exclude the end, so that range stops at ninety-nine. It's the equals sign that brings a hundred in.",
    why: 'Pins down the inclusive range with one question.',
    svg: () => { const nl = (y, c, open) => line(160, y, 830, y, 's', { sw: 2 }) + R_(200, y - 6, 600, 12, c, 0.3, { rx: 4, sw: 0 }) + C_(200, y, 9, c, 1, { sw: 2 }) + C_(800, y, 9, c, open ? 0 : 1, { sw: 2.4 }) +
        t(200, y + 36, '1', { a: 'middle', s: 17, m: 1 }) + t(800, y + 36, '100', { a: 'middle', s: 17, m: 1 });
      return hd('Your turn') + pz() + rl(40, 150, '1..=100', { s: 22 }) + nl(142, 'g', 0) + t(850, 148, 'both ends', { s: 15, c: 'g' }) +
        box(100, 210, 800, 80, 'a', { fo: 0.07 }) + rl(130, 258, 'gen_range(1..100)', { s: 22 }) + t(400, 258, 'can it ever return 100?', { s: 22, w: 700 }) +
        frag(1, rl(40, 350, '1..100', { s: 22 }) + nl(342, 'r', 1) + t(850, 348, 'end left out', { s: 15, c: 'r' }) +
          box(100, 420, 800, 80, 'g', { fo: 0.08 }) + t(130, 468, 'No: 1 to 99.', { s: 20, w: 700, c: 'g' }) + rl(270, 468, '..=', { s: 20 }) + t(320, 468, 'is what brings the end in', { s: 18 }));
    } });

  add({ s: 1, ti: 'Peek while testing', b: '2',
    tech: 'Top: Rust panel println!("The secret number is: {secret_number}"); with "temporary" in gold. Two small terminals side by side, labelled run 1 and run 2: The secret number is: 23 · The secret number is: 63 (real runs). Step 1: terminal $ cargo doc --open; a sketched docs page box "rand · trait Rng · fn gen_range"; caption "docs for every dependency, built locally, opened in your browser".',
    mo: ['Print the secret, for now.', 'Look things up.'],
    vo: "While building the game, it helps to see the secret. One temporary line prints it, and every run picks a different number. {s1} And how would you discover a trait called Rng, or what gen range expects? cargo doc dash dash open builds reference pages for every crate your project depends on, and opens them in your browser.",
    why: 'A testing aid, and where to find a crate\'s methods.',
    svg: () => hd('Peek while testing') + rcode(40, 76, 620, ['println!("The secret number is: {secret_number}");'], { s: 17 }) + t(690, 112, 'temporary', { s: 17, c: 'a', w: 700 }) +
      term(40, 160, 300, ['The secret number is: 23'], { s: 14, title: 'one run' }) + term(370, 160, 300, ['The secret number is: 63'], { s: 14, title: 'another run' }) +
      frag(1, term(40, 290, 420, ['$ cargo doc --open'], { s: 16 }) + arr(470, 320, 530, 320, 'd') +
        box(540, 270, 420, 170, 's', { fo: 0.05 }) + t(560, 304, 'rand', { s: 18, m: 1, c: 'b', w: 700 }) + t(560, 340, 'trait Rng', { s: 16, m: 1, c: 'c' }) + t(580, 372, 'fn gen_range', { s: 16, m: 1 }) + t(580, 404, 'fn gen_bool …', { s: 16, m: 1, c: 'd' }) +
        cap(40, 400, 'docs for every dependency,', { s: 16 }) + cap(40, 426, 'built locally, opened in your browser', { s: 16 })) });

  /* ============ S2 · Comparing ============ */
  add({ s: 2, ti: 'Ordering: three answers', b: '3',
    tech: 'Top: Rust panel use std::cmp::Ordering;. Below, three pills Less · Greater · Equal in a teal box titled "enum Ordering". Step 1: guess.cmp(&secret_number) with an arrow to the box; captions: smaller ⇒ Less · bigger ⇒ Greater · same ⇒ Equal.',
    mo: ['An enum of three variants.', 'cmp returns one.'],
    vo: "Next, comparing. Another use line brings in Ordering, from the standard library. Ordering is an enum, a type whose value is one of a fixed set of variants, and it has three: Less, Greater and Equal. {s1} Anything that can be put in order has a method called cmp. guess dot cmp, with a reference to the secret number, returns an Ordering: Less if the guess is smaller, Greater if it's bigger, Equal if they match.",
    why: 'Three possible results, as a type.',
    svg: () => hd('Ordering: three answers') + rcode(40, 76, 420, ['use std::cmp::Ordering;'], { s: 18 }) +
      box(520, 150, 440, 160, 'c', { fo: 0.06 }) + t(540, 182, 'enum Ordering', { s: 17, m: 1, c: 'c', w: 700 }) +
      pill(540, 210, 'Less', 'a', { s: 17, w: 120 }) + pill(680, 210, 'Greater', 'a', { s: 17, w: 120 }) + pill(820, 210, 'Equal', 'a', { s: 17, w: 120 }) +
      frag(1, rl(40, 236, 'guess.cmp(&secret_number)', { s: 20 }) + arr(360, 230, 510, 230, 'd') +
        t(560, 290, 'smaller', { s: 14, c: 'd' }) + t(700, 290, 'bigger', { s: 14, c: 'd' }) + t(840, 290, 'the same', { s: 14, c: 'd' }) +
        cap(40, 380, 'any two values that can be put in order have cmp', { s: 17 })) });

  add({ s: 2, ti: 'match: one arm per answer', b: '3',
    tech: 'A Rust panel at size 18: match guess.cmp(&secret_number) { · Ordering::Less => println!("Too small!"), · Ordering::Greater => println!("Too big!"), · Ordering::Equal => println!("You win!"), · }. Step 1: on the Less line, "pattern" over Ordering::Less (gold) and "code to run" over the println (blue); right note "an arm". Step 2: a green card "checked in order · the first match runs · then the match is done · every variant must have an arm".',
    mo: ['A match expression.', 'Pattern, arrow, code.', 'The rules.'],
    vo: "To act on the answer, we use match. {s1} A match is made of arms. Each arm has a pattern, an arrow, and the code to run if the value fits that pattern. Here there's one arm per variant: Less prints too small, Greater prints too big, Equal prints you win. {s2} Rust checks the arms in order, runs the first one that matches, and then the match is done. And the compiler insists that every variant has an arm, so no case can be forgotten.",
    why: 'The shape and rules of match.',
    svg: () => { const s = 18, y = 76, A = '    Ordering::Less => println!("Too small!"),';
      return hd('match: one arm per answer') + rcode(40, y, 620, ['match guess.cmp(&secret_number) {', A, '    Ordering::Greater => println!("Too big!"),', '    Ordering::Equal => println!("You win!"),', '}'], { s }) +
        frag(1, markIn(40, y, s, 1, A, 'Ordering::Less', 'a') + markIn(40, y, s, 1, A, 'println!("Too small!")', 'b') +
          t(690, rY(y, s, 1) - 10, 'pattern ⇒ code', { s: 17, w: 700 }) + t(690, rY(y, s, 1) + 18, 'one arm', { s: 15, c: 'd' })) +
        frag(2, box(40, 300, 920, 150, 'g', { fo: 0.07 }) + ['checked in order, top to bottom', 'the first arm that matches runs', 'then the whole match is done', 'every variant must have an arm'].map((l, i) => t(70 + (i % 2) * 450, 350 + Math.floor(i / 2) * 56, l, { s: 18 })).join(''));
    } });

  add({ s: 2, ti: 'One guess, walked through', b: '3',
    tech: 'Left: gold box 50 (guess) and slate box 38 (secret_number). Right: the match at size 15. Step 1: arrow down from the boxes to a gold pill Greater. Step 2: rose ✗ on the Less arm, "skip". Step 3: Greater arm marked green with ✓, a terminal "Too big!"; Equal arm dimmed "never checked".',
    mo: ['Fifty against thirty-eight.', 'Greater.', 'Less doesn\'t match.', 'Greater does.'],
    vo: "Walk through one guess. Say the player types fifty, and the secret is thirty-eight. {s1} Fifty compared with thirty-eight is Greater. {s2} The first arm's pattern is Less. That doesn't match, so it's skipped. {s3} The next is Greater. It matches, so its code runs and prints too big. The match is finished; the last arm is never even looked at.",
    why: 'Makes "first match wins" concrete.',
    svg: () => { const s = 15, y = 80, G1 = '    Ordering::Greater => println!("Too big!"),';
      return hd('One guess, walked through') + box(40, 100, 140, 80, 'a', { l: '50', ls: 30, lm: 1, fo: 0.08 }) + t(110, 210, 'guess', { a: 'middle', s: 15, c: 'd', m: 1 }) +
        box(220, 100, 140, 80, 's', { l: '38', ls: 30, lm: 1, fo: 0.06 }) + t(290, 210, 'secret_number', { a: 'middle', s: 15, c: 'd', m: 1 }) +
        rcode(400, y, 500, ['match guess.cmp(&secret_number) {', '    Ordering::Less => println!("Too small!"),', G1, '    Ordering::Equal => println!("You win!"),', '}'], { s }) +
        frag(1, arr(200, 230, 200, 290, 'a') + pill(130, 300, 'Greater', 'a', { s: 18, w: 140 })) +
        frag(2, cross(930, rY(y, s, 1), 'r', 22) + t(400, 248, 'Less: no match, skip', { s: 16, c: 'r' })) +
        frag(3, mark(400, y, s, 2, 4, G1.length, 'g') + check(930, rY(y, s, 2), 'g', 22) + t(400, 276, 'Greater: match, run it', { s: 16, c: 'g' }) +
          term(400, 300, 300, ['Too big!'], { s: 16, title: 'output' }) + t(730, 350, 'Equal:\nnever checked', { s: 15, c: 'd' }));
    } });

  add({ s: 2, ti: 'It doesn\'t compile', b: '3',
    tech: 'Top: a terminal with the real error (trimmed): error[E0308]: mismatched types, --> src/main.rs:23:21, the source line, carets "expected `&String`, found `&{integer}`", "arguments to this method are incorrect", note: method defined here. Step 1: two cards: guess: String "made by String::new · text" (teal) vs secret_number: {integer} "some integer · i32 unless something says otherwise" (gold), with ≠ between. Step 2: caption "text has to become a number first".',
    mo: ['Mismatched types.', 'What Rust inferred.', 'What has to change.'],
    vo: "But this version doesn't compile. Mismatched types: expected a reference to a String, found a reference to an integer. {s1} Rust has a strong, static type system, and it infers types where it can. guess was made with String new, so it's a String. The secret is some kind of integer; with nothing else to go on, Rust picks i32, a signed thirty-two-bit number. {s2} A string can't be compared with a number. The text the player typed has to become a number first.",
    why: 'A real type error, and what causes it.',
    svg: () => hd('It doesn\'t compile') + term(40, 76, 920, ['{r|error[E0308]}: mismatched types', '  --> src/main.rs:23:21', '23 |     match guess.cmp(&secret_number) {', '   |                 --- {r|^^^^^^^^^^^^^^ expected `&String`, found `&{integer}`}', '   |                 |', '   |                 arguments to this method are incorrect', '{b|note}: method defined here'], { s: 14, title: 'cargo build · trimmed' }) +
      frag(1, box(40, 330, 400, 120, 'c', { fo: 0.06 }) + rl(60, 368, 'guess: String', { s: 18 }) + t(60, 408, 'made by String::new: text', { s: 15, c: 'd' }) +
        t(500, 398, '≠', { a: 'middle', s: 40, c: 'r', w: 800 }) +
        box(560, 330, 400, 120, 'a', { fo: 0.06 }) + rl(580, 368, 'secret_number: {integer}', { s: 18 }) + t(580, 408, 'some integer: i32 unless told otherwise', { s: 15, c: 'd' })) +
      frag(2, cap(40, 500, 'text has to become a number first', { s: 18, c: 'a' })) });

  /* ============ S3 · Text to number ============ */
  add({ s: 3, ti: 'One new line', b: '4',
    tech: 'A Rust panel: let mut guess = String::new(); · // … read_line … · let guess: u32 = guess.trim().parse().expect("Please type a number!"); Step 1: "let guess" on the new line marked lilac; card "shadowing: a new variable, same name · the old one is hidden from here on". Step 2: caption "no need for guess_str and guess_num".',
    mo: ['The line.', 'The same name again.', 'Why it helps.'],
    vo: "The fix is one new line, right after reading: let guess, colon u32, equals guess dot trim, dot parse, dot expect. {s1} Notice it says let guess again. Rust allows that. The new guess shadows the old one: from here on, the name guess means the number, and the string is out of sight. {s2} Shadowing is handy exactly here, when converting a value from one type to another. There's no need for two names like guess str and guess num.",
    why: 'Shadowing, introduced where it is useful.',
    svg: () => { const L = 'let guess: u32 = guess.trim().parse().expect("Please type a number!");';
      return hd('One new line') + rcode(40, 80, 760, ['let mut guess = String::new();', '// … read_line …', L], { s: 16 }) +
        frag(1, markIn(40, 80, 16, 2, L, 'let guess', 'v') + markIn(40, 80, 16, 0, 'let mut guess = String::new();', 'guess', 's') +
          box(40, 250, 560, 120, 'v', { fo: 0.06 }) + t(60, 286, 'shadowing', { s: 19, c: 'v', w: 700 }) + t(60, 320, 'a new variable with the same name;', { s: 16 }) + t(60, 346, 'the old one is hidden from here on', { s: 16 })) +
        frag(2, t(640, 300, 'no need for', { s: 16, c: 'd' }) + rl(640, 332, 'guess_str, guess_num', { s: 16 }));
    } });

  add({ s: 3, ti: 'trim', b: '4',
    tech: 'Row 1: cells · · 7 6 \\n (the dots and \\n rose, digits gold) → trim → cells 7 6. Label "typed: two spaces, 76, Enter". Step 1: row 2 (Windows): cells 7 6 \\r \\n → trim → 7 6, label "Windows: Enter adds \\r\\n".',
    mo: ['Whitespace off both ends.', 'Windows line endings too.'],
    vo: "Start with trim. Remember, the string holds whatever was typed, plus the newline from the Enter key. trim removes whitespace from both ends, and that includes the newline. Type two spaces, seven, six, and Enter, and trim leaves just seven six. {s1} On Windows, Enter adds a carriage return before the newline. trim removes both.",
    why: 'Why the newline is no longer a problem.',
    svg: () => hd('trim') + cap(40, 100, 'typed: two spaces, 76, Enter', { s: 16 }) +
      cellRow(40, 130, ['·', '·', '7', '6', '\\n'], ['r', 'r', 'a', 'a', 'r']) + arr(300, 155, 400, 155, 'g') + t(350, 140, 'trim', { a: 'middle', s: 15, c: 'g', m: 1 }) + cellRow(420, 130, ['7', '6'], ['a', 'a']) +
      frag(1, cap(40, 270, 'on Windows, Enter adds \\r\\n', { s: 16 }) + cellRow(40, 300, ['7', '6', '\\r', '\\n'], ['a', 'a', 'r', 'r']) + arr(300, 325, 400, 325, 'g') + t(350, 310, 'trim', { a: 'middle', s: 15, c: 'g', m: 1 }) + cellRow(420, 300, ['7', '6'], ['a', 'a'])) });

  add({ s: 3, ti: 'parse, guided by a type', b: '4',
    tech: 'Top: the new line at size 16, with ": u32" marked gold. Left card (gold): "u32: unsigned, 32 bits · 0 to 4,294,967,295" and pills i32 · u64 · i64 · u8. Step 1: right card (teal): guess.cmp(&secret_number) "guess is a u32 ⇒ secret_number is a u32 too". Step 2: bottom: pill Ok(76) → 76 (green) and Err(…) → "stop: Please type a number!" (rose).',
    mo: ['Which number type.', 'Inference does the rest.', 'parse can fail.'],
    vo: "Then parse, which converts a string into another type, such as a number. But which number type? parse can't tell on its own, so we say: colon u32, an unsigned thirty-two-bit integer, a good fit for a small positive number. Rust has others, like i32 and u64. {s1} That annotation does double duty. guess is now a u32, and it's compared with the secret number, so Rust infers that the secret is a u32 as well. Both sides match. {s2} Parsing can fail, so parse returns a Result too, and expect handles it the same way as before: if it's Ok, you get the number, and if it's an Err, the program stops with please type a number.",
    why: 'Type annotation, inference, and a second Result.',
    svg: () => { const L = 'let guess: u32 = guess.trim().parse().expect("Please type a number!");';
      return hd('parse, guided by a type') + rcode(40, 76, 760, [L], { s: 16 }) + markIn(40, 76, 16, 0, L, ': u32', 'a') +
        box(40, 160, 440, 150, 'a', { fo: 0.06 }) + t(60, 194, 'u32', { s: 20, m: 1, c: 'a', w: 700 }) + t(120, 194, 'unsigned, 32 bits', { s: 17 }) + t(60, 228, '0 to 4,294,967,295', { s: 16, c: 'd' }) +
        ['i32', 'u64', 'i64', 'u8'].map((n, i) => pill(60 + i * 100, 256, n, 's', { s: 14, w: 88 })).join('') +
        frag(1, box(520, 160, 440, 150, 'c', { fo: 0.06 }) + rl(540, 200, 'guess.cmp(&secret_number)', { s: 17 }) + t(540, 244, 'guess is a u32, so', { s: 16 }) + t(540, 274, 'secret_number is a u32 too', { s: 16, c: 'c', w: 700 })) +
        frag(2, pill(40, 360, 'Ok(76)', 'g', { s: 17, w: 120 }) + arr(170, 376, 230, 376, 'g') + t(244, 382, '76', { s: 20, m: 1, c: 'g' }) +
          pill(40, 420, 'Err(…)', 'r', { s: 17, w: 120 }) + arr(170, 436, 230, 436, 'r') + t(244, 442, 'stop:', { s: 17, c: 'r' }) + t(300, 442, 'Please type a number!', { s: 16, m: 1, c: 'r' }) +
          cap(560, 412, 'parse returns a Result too', { s: 17 }));
    } });

  add({ s: 3, ti: 'It runs', b: '4',
    tech: 'A terminal (one real run): $ cargo run · Guess the number! · The secret number is: 23 · Please input your guess. · "  76" in gold · You guessed: 76 · Too big!. Right: notes "trim: spaces and newline gone · parse: now a number". Step 1: a green note pointing just under You guessed: 76: "no blank line: guess holds a number now, not text ending in a newline".',
    mo: ['A real run.', 'The blank line is gone.'],
    vo: "Run it. This time the secret is twenty-three. Type a couple of spaces and seventy-six. trim cleans it up, parse makes it a number, and the game says: you guessed seventy-six. Too big. {s1} And notice the blank line that used to follow you guessed has gone. guess is a number now, with no newline inside it.",
    why: 'Proof that the conversion works, and the earlier quirk disappears.',
    svg: () => { const y = 80, s = 16;
      return hd('It runs') + term(40, y, 480, ['$ cargo run', 'Guess the number!', 'The secret number is: 23', 'Please input your guess.', '{a|  76}', 'You guessed: 76', 'Too big!'], { s, title: 'one run' }) +
        t(560, tY(y, s, 4), 'trim: spaces and newline gone', { s: 16, c: 'd' }) + t(560, tY(y, s, 5), 'parse: now a number', { s: 16, c: 'd' }) +
        frag(1, arr(560, 340, 430, tY(y, s, 5) + 6, 'g') + t(560, 360, 'no blank line now:', { s: 17, c: 'g', w: 700 }) + t(560, 388, 'guess holds a number, not text', { s: 16 }) + t(560, 414, 'ending in a newline', { s: 16 }));
    } });

  add({ s: 3, ti: 'Pause: what if you type -5?', b: '4',
    tech: 'Gold question card: you type -5: what happens? Ring top right. Step 1: a terminal with the real panic message line: Please type a number!: ParseIntError { kind: InvalidDigit }; green answer: "the program stops: a u32 has no minus sign". Small note: 5000000000 ⇒ PosOverflow (too big for a u32).',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. What happens if the player types minus five? <gap 4> {s1} The program stops. A u32 is unsigned: it has no room for a minus sign. So parse fails with an invalid digit, and expect stops the program with our message. A number that's simply too big, like five billion, fails too, with a different reason: positive overflow.",
    why: 'Checks what unsigned means, with the real error.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 110, 'a', { fo: 0.07 }) + t(130, 146, 'you type', { s: 20 }) + rl(230, 146, '-5', { s: 24 }) + t(130, 190, 'What happens?', { s: 24, w: 700 }) +
      frag(1, term(100, 240, 800, ['{r|Please type a number!: ParseIntError { kind: InvalidDigit }}'], { s: 16, title: 'the panic message · trimmed' }) +
        box(100, 340, 800, 130, 'g', { fo: 0.08 }) + t(130, 382, 'the program stops: a u32 has no minus sign', { s: 19, c: 'g', w: 700 }) +
        rl(130, 428, '5000000000', { s: 16 }) + t(250, 428, '⇒  PosOverflow: too big for a u32', { s: 16, c: 'd' })) });

  /* ============ S4 · Again and again ============ */
  add({ s: 4, ti: 'loop', b: '5',
    tech: 'Left: Rust panel loop { · println!("Please input your guess."); · // … read, parse, compare … · } with "loop" marked green. Step 1: right, a terminal (one real run, secret 63): 50 Too small! · 40 Too small! · Please input your guess. "… forever". Step 2: bottom, a terminal: quit typed (gold), then thread \'main\' (20538317) panicked at src/main.rs:22:47: · Please type a number!: ParseIntError { kind: InvalidDigit }; caption "Ctrl-C works too; the number in brackets varies".',
    mo: ['Repeat forever.', 'Guess after guess.', 'How do you stop?'],
    vo: "To let the player try again, wrap everything from the prompt to the match in loop. loop repeats its body forever. {s1} Now the player can guess and guess. Fifty, too small. Forty, too small. Even a right answer just says you win, and asks again. {s2} So how do you stop? Control C interrupts the program. Or type quit: it isn't a number, so parse fails and expect stops the program. That works, but only by accident.",
    why: 'A loop, and the problem it creates.',
    svg: () => hd('loop') + rcode(40, 76, 440, ['loop {', '    println!("Please input your guess.");', '    // … read, parse, compare …', '}'], { s: 16 }) + markIn(40, 76, 16, 0, 'loop {', 'loop', 'g') +
      frag(1, term(520, 76, 440, ['{a|50}', 'You guessed: 50', 'Too small!', 'Please input your guess.', '{a|40}', 'You guessed: 40', 'Too small!', 'Please input your guess.'], { s: 13, title: 'one run · secret 63' }) + t(940, 300, '… forever', { a: 'end', s: 15, c: 'd' })) +
      frag(2, term(40, 340, 920, ['{a|quit}', "thread 'main' (20538317) panicked at src/main.rs:22:47:", '{r|Please type a number!: ParseIntError { kind: InvalidDigit }}'], { s: 14, title: 'typing quit' }) +
        cap(40, 480, 'Ctrl-C works too · the number in brackets varies from run to run', { s: 15 })) });

  add({ s: 4, ti: 'break', b: '5',
    tech: 'A Rust panel: Ordering::Equal => { · println!("You win!"); · break; · } at size 20; "break;" marked green. Notes: "{ } lets an arm run several statements" · "break leaves the loop". Step 1: a small diagram: loop box → arrow out "break" → "end of main ⇒ the program exits".',
    mo: ['A block arm, with break.', 'Out of the loop, out of main.'],
    vo: "For winning, there's break. The Equal arm becomes a block, in curly brackets, so it can do two things: print you win, then break. break leaves the loop. {s1} Nothing comes after the loop in main, so main ends, and with it, the program.",
    why: 'How the game ends on a win.',
    svg: () => { const s = 20, y = 80;
      return hd('break') + rcode(40, y, 520, ['Ordering::Equal => {', '    println!("You win!");', '    break;', '}'], { s }) + markIn(40, y, s, 2, '    break;', 'break', 'g') +
        t(600, rY(y, s, 0) + 6, '{ } lets an arm run', { s: 17 }) + t(600, rY(y, s, 0) + 32, 'several statements', { s: 17 }) + t(600, rY(y, s, 2) + 6, 'break leaves the loop', { s: 17, c: 'g', w: 700 }) +
        frag(1, box(40, 320, 260, 110, 'v', { fo: 0.06, l: 'loop { … }', ls: 18, lm: 1 }) + arr(304, 375, 440, 375, 'g') + t(372, 362, 'break', { a: 'middle', s: 15, m: 1, c: 'g' }) +
          box(450, 340, 260, 70, 's', { l: 'end of main', ls: 18 }) + arr(714, 375, 790, 375, 'd') + t(800, 382, 'program exits', { s: 17 }));
    } });

  /* ============ S5 · Bad input ============ */
  add({ s: 5, ti: 'Bad input: ask again', b: '6',
    tech: 'Top: the expect line dimmed with a strike. Below: Rust panel let guess: u32 = match guess.trim().parse() { · Ok(num) => num, · Err(_) => continue, · }; at size 17. Step 1: Ok(num) => num marked green; note "the number inside becomes guess". Step 2: Err(_) => continue marked rose; notes "_ matches any error" and "continue: on to the next round of the loop".',
    mo: ['expect becomes a match.', 'Ok: use the number.', 'Err: ask again.'],
    vo: "Quitting by accident shouldn't be possible. Instead of crashing when parse fails, the game should ignore the bad input and ask again. So expect is replaced by a match on parse's Result. {s1} If it's Ok, the pattern Ok of num pulls out the number inside, and that arm's value, num, is what guess becomes. {s2} If it's Err, the underscore matches any error, whatever is inside, and continue skips straight to the next round of the loop: a fresh prompt.",
    why: 'Handling an error instead of crashing.',
    svg: () => { const s = 17, y = 140, O = '    Ok(num) => num,', E = '    Err(_) => continue,', X = 'let guess: u32 = guess.trim().parse().expect("Please type a number!");';
      return hd('Bad input: ask again') + rl(40, 100, X, { s: 14, op: 0.45 }) + line(40, 95, 40 + X.length * 14 * MW, 95, 'r', { sw: 2 }) +
        rcode(40, y, 560, ['let guess: u32 = match guess.trim().parse() {', O, E, '};'], { s }) +
        frag(1, markIn(40, y, s, 1, O, 'Ok(num) => num', 'g') + t(640, rY(y, s, 1) + 6, 'the number inside becomes guess', { s: 16, c: 'g' })) +
        frag(2, markIn(40, y, s, 2, E, 'Err(_) => continue', 'r') + t(640, rY(y, s, 2) + 6, '_ matches any error', { s: 16, c: 'r' }) +
          box(40, 330, 920, 90, 'v', { fo: 0.06 }) + rl(64, 384, 'continue', { s: 20 }) + t(200, 384, 'skip the rest of this round: back to the top of the loop', { s: 17 }));
    } });

  add({ s: 5, ti: 'A full game', b: '6',
    tech: 'Left: a terminal with a real run (secret 33): 8 Too small! · 63 Too big! · foo, then straight back to Please input your guess. · 33 You guessed: 33 · You win! (green), the program ends. Step 1: right note at the foo line: "not a number: ignored, asked again". Step 2: right: the println! secret line struck through, "delete the peek: the game is done".',
    mo: ['A real game.', 'Bad input ignored.', 'Hide the secret.'],
    vo: "Here's a real game, with the secret still showing: thirty-three. Eight, too small. Sixty-three, too big. {s1} Then foo. It's not a number, so it's ignored: no crash, just another prompt. Thirty-three. You win, and the program ends. {s2} One last edit: delete the line that prints the secret. Otherwise, it's not much of a game.",
    why: 'The finished behaviour, end to end.',
    svg: () => { const y = 64, s = 13;
      return hd('A full game') + term(40, y, 440, ['$ cargo run', 'Guess the number!', 'The secret number is: 33', 'Please input your guess.', '{a|8}', 'You guessed: 8', 'Too small!', 'Please input your guess.', '{a|63}', 'You guessed: 63', 'Too big!', 'Please input your guess.', '{a|foo}', 'Please input your guess.', '{a|33}', 'You guessed: 33', '{g|You win!}'], { s, title: 'one run' }) +
        frag(1, R_(46, tY(y, s, 12) - 15, 428, 42, 'r', 0.12, { rx: 4, sw: 1.4 }) + arr(560, tY(y, s, 12) + 4, 486, tY(y, s, 12) + 4, 'r') + t(570, tY(y, s, 12) - 6, 'not a number:', { s: 17, c: 'r', w: 700 }) + t(570, tY(y, s, 12) + 20, 'ignored, asked again', { s: 16 })) +
        frag(2, rl(540, 140, 'println!("The secret number is: {secret_number}");', { s: 11, op: 0.5 }) + line(540, 136, 540 + 52 * 11 * MW, 136, 'r', { sw: 2 }) + t(540, 180, 'delete the peek: the game is done', { s: 17, c: 'a' }));
    } });

  add({ s: 5, ti: 'The whole game', b: '6',
    tech: 'The complete program in two Rust panels at size 12 (left: imports to read_line; right: parse match to the closing brace). Step 1: coloured bars beside the lines: pick (gold) at the secret line; read (blue) from the prompt through parse; compare (lilac) at the match; repeat (green) spanning loop to its closing brace. Legend pills along the bottom.',
    mo: ['The whole program.', 'Its four jobs.'],
    vo: "And that's the whole game, about thirty lines. {s1} All four jobs are here. Pick a secret, once, before the loop. Then, every round, read a guess and turn it into a number, compare it with the secret, and repeat, until the player wins.",
    why: 'The finished program, with every job located.',
    svg: () => { const s = 12, y = 70;
      return hd('The whole game') + rcode(30, y, 478, FL, { s }) + rcode(540, y, 420, FR, { s }) +
        frag(1, bar(22, y, s, 7, 7, 'a') + bar(22, y, s, 10, 15, 'b') + bar(532, y, s, 0, 5, 'b') + bar(532, y, s, 7, 14, 'v') + bar(14, y, s, 9, 15, 'g') + bar(524, y, s, 0, 15, 'g') +
          pill(30, 420, 'pick', 'a', { s: 15, w: 96 }) + pill(140, 420, 'read', 'b', { s: 15, w: 96 }) + pill(250, 420, 'compare', 'v', { s: 15, w: 110 }) + pill(374, 420, 'repeat', 'g', { s: 15, w: 96 }));
    } });

  add({ s: 5, ti: 'Pause: when the input runs out', b: '6',
    tech: 'Gold question card: instead of a number, the player presses Ctrl-D, which closes the input: what does the finished game do? Ring top right. Step 1: left, a terminal of endless "Please input your guess." rows with "…" and "≈ 337,000 prompts a second, in one test"; right, the chain: read_line returns Ok(0) · guess stays "" · parse fails · continue. Step 2: bottom right, a Rust panel: let bytes = io::stdin() .read_line(&mut guess) .expect(…); if bytes == 0 { break; } with "an extra beyond the usual game: 0 bytes means input has ended".',
    mo: ['The question; the ring counts down.', 'It spins.', 'One possible fix.'],
    vo: "One last question. Instead of typing a number, the player presses Control D, which closes the input. What does the finished game do? <gap 4> {s1} It spins forever. With no input left, read line returns Ok with zero bytes, and guess stays empty. An empty string can't be parsed as a number, so continue asks again, and again: hundreds of thousands of prompts a second. {s2} The fix goes a step beyond the usual game. Keep the number of bytes that read line returns, and if it's zero, break.",
    why: 'An edge case the usual program misses, tested.',
    svg: () => hd('Your turn') + pz() + box(100, 90, 800, 130, 'a', { fo: 0.07 }) + t(130, 132, 'Instead of a number, the player presses Ctrl-D,', { s: 19 }) + t(130, 162, 'which closes the input.', { s: 19 }) + t(130, 202, 'What does the finished game do?', { s: 22, w: 700 }) +
      frag(1, term(40, 250, 420, ['Please input your guess.', 'Please input your guess.', 'Please input your guess.', 'Please input your guess.', '…'], { s: 13 }) + cap(40, 410, '≈ 337,000 prompts a second, in one test', { s: 14 }) +
        rl(500, 276, 'read_line', { s: 15 }) + t(590, 276, 'returns', { s: 15 }) + rl(660, 276, 'Ok(0)', { s: 15 }) + t(500, 304, 'guess stays "": parse fails', { s: 15 }) + rl(500, 332, 'continue', { s: 15 }) + t(580, 332, '⇒ ask again, forever', { s: 15, c: 'r' })) +
      frag(2, rcode(500, 352, 460, ['let bytes = io::stdin().read_line(&mut guess)', '    .expect("Failed to read line");', 'if bytes == 0 { break; }'], { s: 13 }) +
        t(500, 474, 'a step beyond the usual game:', { s: 15, c: 'g', w: 700 }) + t(500, 498, '0 bytes means the input has ended', { s: 15, c: 'g' })) });

  /* ============ S6 · Outro ============ */
  add({ s: 6, ti: 'Every line earns its place', b: '7',
    tech: 'Six cards (3 × 2), each a concept and the code that shows it: variables · let mut guess · shadowing · let guess: u32 · Result · .expect(…) / Err(_) => continue · enums and match · Ordering::Less => … · a crate and a trait · use rand::Rng; · loops · loop, break, continue. Step 1: closing line under them: "About thirty lines, and every one earns its place."',
    mo: ['What one small game needed.', 'The closing line.'],
    vo: "Look back at what one small game needed. Variables, mutable only when marked. Shadowing, to turn text into a number under the same name. Result, handled with expect, or with a match. An enum and a match, for comparing. A crate from outside, and a trait to call its methods. And a loop, with break to finish and continue to carry on. {s1} About thirty lines, and every one earns its place.",
    why: 'Recap by idea.',
    svg: () => { const C = [['variables', 'let mut guess', 'b'], ['shadowing', 'let guess: u32', 'v'], ['Result', 'Err(_) => continue', 'r'], ['enums and match', 'Ordering::Less => …', 'a'], ['a crate and a trait', 'use rand::Rng;', 'c'], ['loops', 'loop · break · continue', 'g']];
      return hd('Every line earns its place') + C.map(([h, code, c], i) => { const x = 40 + (i % 3) * 310, y = 90 + Math.floor(i / 3) * 150;
        return box(x, y, 290, 124, c, { fo: 0.06 }) + t(x + 20, y + 40, h, { s: 18, c, w: 700 }) + rl(x + 20, y + 86, code, { s: 15 }); }).join('') +
        frag(1, t(500, 470, 'About thirty lines, and every one earns its place.', { a: 'middle', s: 22, w: 700 }));
    } });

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
