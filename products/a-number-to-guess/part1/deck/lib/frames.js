/* Storyboard data for "A Line and a Crate": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md, Part 1 §§ 1–6)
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
    { id: 'S1', name: 'A new project', fam: 'em' },
    { id: 'S2', name: 'Reading a line', fam: 'se' },
    { id: 'S3', name: 'When reading fails', fam: 'tr' },
    { id: 'S4', name: 'A crate for randomness', fam: 'ac' },
    { id: 'S5', name: 'Outro', fam: 'in' },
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
  // a stop on a road map: numbered circle and label
  const stop = (x, y, n, l, c) => C_(x, y, 26, c, 0.12, { sw: 2.4 }) + t(x, y + 8, String(n), { a: 'middle', s: 22, c, w: 800 }) + t(x, y + 56, l, { a: 'middle', s: 16, w: 600 });
  // a panel with a title, for files like Cargo.toml
  const filep = (x, y, w, h, title, lines, o = {}) => R_(x, y, w, h, 's', 0.04, { rx: 10, sw: 1.6 }) + t(x + 14, y + 22, title, { s: 13, c: 'd', m: 1 }) +
    lines.map((l, i) => t(x + 16, y + 56 + i * (o.lh || 28), l, { s: o.s || 17, m: 1, c: 'i', w: 500 })).join('');
  const fY = (y, k, lh = 28) => y + 56 + k * lh;

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'A game in a terminal', b: '1',
    tech: 'Left: a terminal sketch of the finished game: guesses 50 (Too big!), 25 (Too small!) … 37 (You win!), typed guesses in gold. Step 1: right, a code silhouette of about 30 dim bars labelled "about 30 lines". Step 2: four pills under it: read (blue) · pick (gold) · compare (lilac) · repeat (green); a caption says this video builds "read" and the ingredients for "pick".',
    mo: ['The game, played.', 'About thirty lines.', 'Four jobs.'],
    vo: "Here's a tiny game. The computer picks a secret number between one and a hundred. You guess, and it tells you too big or too small, until you get it. {s1} The whole program is about thirty lines of Rust. Small, but nearly every line introduces something you'll use in every Rust program you ever write: variables, input, errors, other people's code, comparisons and loops. {s2} It does four jobs: read a guess, pick a secret, compare the two, and repeat. This video builds the first job, reading, and gathers the ingredients for the second.",
    why: 'Shows the destination first, so every line that follows has a purpose.',
    svg: () => {
      const W = [14, 0, 11, 30, 34, 0, 20, 24, 20, 30, 26, 22, 34, 8, 0, 26, 30, 30, 22, 26, 34, 30, 32, 12, 14, 10, 6, 4];
      return term(40, 70, 430, ['$ cargo run', 'Guess the number!', 'Please input your guess.', '{a|50}', 'You guessed: 50', 'Too big!', 'Please input your guess.', '{a|25}', 'You guessed: 25', 'Too small!', '…', 'You guessed: 37', '{g|You win!}'], { s: 15, title: 'terminal · one run, sketched' }) +
        frag(1, R_(520, 70, 440, 330, RU, 0.05, { rx: 10, sw: 1.6 }) + W.map((w, i) => w ? R_(540 + (i % 7 === 0 ? 0 : 24), 86 + i * 10.6, w * 11, 5, 'd', 0.5, { rx: 2, sw: 0 }) : '').join('') + t(940, 392, 'about 30 lines', { a: 'end', s: 14, c: 'd' })) +
        frag(2, pill(520, 425, 'read', 'b', { s: 16, w: 96 }) + pill(630, 425, 'pick', 'a', { s: 16, w: 96 }) + pill(740, 425, 'compare', 'v', { s: 16, w: 110 }) + pill(864, 425, 'repeat', 'g', { s: 16, w: 96 }) +
          R_(512, 417, 108, 48, 'b', 0, { rx: 24, sw: 2.4 }) + cap(520, 495, 'this video: read, plus the ingredients for pick', { s: 15, c: 'b' }));
    } });

  add({ s: 0, ti: 'Title: A Line and a Crate', b: '1',
    tech: 'Title "A Line and a Crate" large; subtitle "A guessing game in Rust, step one: reading a guess". Step 1: four numbered stops joined by arrows: 1 a new project · 2 reading a line · 3 when reading fails · 4 a crate for randomness.',
    mo: ['A Line and a Crate.', 'Four stops.'],
    vo: "A Line and a Crate. {s1} Four stops: a new project, reading a line from the keyboard, what happens when reading fails, and a crate, a package of someone else's code, for random numbers.",
    why: 'Names the road map.',
    svg: () => t(500, 190, 'A Line and a Crate', { a: 'middle', s: 56, w: 800 }) + t(500, 236, 'A guessing game in Rust, step one: reading a guess', { a: 'middle', s: 20, c: 'd' }) +
      frag(1, stop(170, 340, 1, 'a new project', 'b') + arr(200, 340, 360, 340, 'd') + stop(390, 340, 2, 'reading a line', 'a') + arr(420, 340, 580, 340, 'd') +
        stop(610, 340, 3, 'when reading fails', 'r') + arr(640, 340, 800, 340, 'd') + stop(830, 340, 4, 'a crate for randomness', 'g')) });

  /* ============ S1 · A new project ============ */
  add({ s: 1, ti: 'cargo new', b: '2',
    tech: 'Top left: terminal $ cargo new guessing_game, $ cd guessing_game. Step 1: a file tree (guessing_game/ · Cargo.toml · src/ · main.rs) and, right, a Cargo.toml panel: [package], name, version = "0.1.0", edition = "2024", [dependencies] with a dashed gold box "empty, for now". Step 2: bottom, terminal $ cargo run: Compiling …, Finished …, Running …, Hello, world!',
    mo: ['Make the project.', 'Two files.', 'Build and run.'],
    vo: "Start with Cargo, Rust's build tool and package manager. cargo new guessing game makes a folder for the project, and we step into it. {s1} Inside are two files. Cargo dot toml describes the project: its name, its version, and the edition of the language it's written in, twenty twenty-four. The dependencies section is empty for now; it gets a line later. And src slash main dot rs holds the code, which Cargo has already filled in with a hello world program. {s2} cargo run compiles it and runs it in one step. Hello, world. From here on, every change gets tested the same way.",
    why: 'The starting point on disk, and the one command used throughout.',
    svg: () => hd('A new project') + term(40, 72, 440, ['$ cargo new guessing_game', '$ cd guessing_game']) +
      frag(1, tree(64, 210, [['guessing_game/', 0], ['Cargo.toml', 1], ['src/', 1], ['main.rs', 2]]) +
        filep(520, 72, 440, 252, 'Cargo.toml', ['[package]', 'name = "guessing_game"', 'version = "0.1.0"', 'edition = "2024"', '', '[dependencies]']) +
        R_(528, fY(72, 5) - 22, 424, 34, 'a', 0.06, { rx: 6, sw: 1.6, dash: 1 }) + t(944, fY(72, 5), 'empty, for now', { a: 'end', s: 14, c: 'a' })) +
      frag(2, term(40, 362, 620, ['$ cargo run', '   {g|Compiling} guessing_game v0.1.0 (…)', '    {g|Finished} `dev` profile [unoptimized + debuginfo] target(s)', '     {g|Running} `target/debug/guessing_game`', 'Hello, world!'], { s: 14 }) +
        t(690, 470, 'build, then run:\none command', { s: 16, c: 'b' })) });

  /* ============ S2 · Reading a line ============ */
  add({ s: 2, ti: 'A program that listens', b: '3',
    tech: 'Left: the first program in a Rust panel (14 lines, size 15). Step 1: right, one dim label per job, level with its line: bring in input/output · print a prompt · make an empty string · read a line into it · stop with a message if reading failed · print what was read. Step 2: bottom right, a terminal: $ cargo run, the two prompts, 6 typed (gold), You guessed: 6.',
    mo: ['The whole program.', 'What each line does.', 'It runs.'],
    vo: "Here's the first version. It asks for a guess, reads what you type, and prints it back. {s1} In order: bring in the input and output library. Print a prompt. Make an empty string to hold the answer. Read a line from the keyboard into it. Stop with a message if reading failed. And print what was read. {s2} Run it, type six, and it says you guessed six. Now, one line at a time.",
    why: 'The whole before the parts.',
    svg: () => {
      const y = 70, s = 15, L = (k, txt, c = 'i') => line(470, rY(y, s, k), 492, rY(y, s, k), 'k', { sw: 1.4 }) + t(500, rY(y, s, k) + 5, txt, { s: 15, c });
      return hd('A program that listens') + rcode(40, y, 420, P1, { s }) +
        frag(1, L(0, 'bring in input and output') + L(3, 'print a prompt') + L(6, 'make an empty string') + L(9, 'read a line into it') + L(10, 'stop with a message if reading failed', 'r') + L(12, 'print what was read')) +
        frag(2, term(560, 382, 400, ['$ cargo run', 'Guess the number!', 'Please input your guess.', '{a|6}', 'You guessed: 6'], { s: 13 }));
    } });

  add({ s: 2, ti: 'use, and the prelude', b: '3',
    tech: 'Left card (slate) "the prelude: in every program" with pills String · Option · Result · Vec · Box. Right card (blue) "everything else: by name" with use std::io; and io::stdin(). Step 1: under it, "or the full path every time:" std::io::stdin(). Step 2: bottom, a Rust panel fn main() { … } with notes "() no parameters" and "{ opens the body · where every program starts".',
    mo: ['Free names, and names you ask for.', 'The full path works too.', 'Where it starts.'],
    vo: "Every Rust program starts with a small set of names already in scope, called the prelude: things like String, Option and Result. Anything else, you bring in by name. Reading input lives in the standard library's io module, so the first line says use std colon colon io. {s1} That's a convenience, not a requirement. Without it, you'd write the full path, std colon colon io colon colon stdin, every time. {s2} Then fn main: empty parentheses because it takes no parameters, and a curly bracket to open the body. Main is where every program begins.",
    why: 'Explains the first line without leaving the program.',
    svg: () => hd('use, and the prelude') + box(40, 80, 430, 180, 's', { fo: 0.05 }) + t(60, 112, 'the prelude: in every program', { s: 17, w: 700, c: 's' }) +
      ['String', 'Option', 'Result', 'Vec', 'Box'].map((n, i) => pill(60 + (i % 3) * 130, 140 + Math.floor(i / 3) * 50, n, 'c', { s: 15, w: 112 })).join('') +
      box(530, 80, 430, 180, 'b', { fo: 0.06 }) + t(550, 112, 'everything else: by name', { s: 17, w: 700, c: 'b' }) + rl(550, 160, 'use std::io;', { s: 20 }) + rl(550, 210, 'io::stdin()', { s: 20 }) + t(700, 210, '← now short', { s: 14, c: 'd' }) +
      frag(1, t(550, 300, 'or the full path, every time:', { s: 15, c: 'd' }) + rl(550, 336, 'std::io::stdin()', { s: 20 })) +
      frag(2, rcode(40, 390, 300, ['fn main() {', '    …', '}'], { s: 18 }) + t(360, 420, '()  no parameters', { s: 15, c: 'd' }) + t(360, 450, '{  opens the body', { s: 15, c: 'd' }) + t(360, 486, 'where every program begins', { s: 16, c: 'b', w: 600 })) });

  add({ s: 2, ti: 'Fixed unless marked', b: '3',
    tech: 'Top: Rust panel let apples = 5; // immutable · let mut bananas = 5; // mutable. Step 1: apples = 6; with a rose ✗ and bananas = 6; with a green ✓, then a terminal with the real error: error[E0384]: cannot assign twice to immutable variable `apples`, help: consider making this binding mutable. Step 2: bottom, our line let mut guess = String::new(); with "mut: it\'s about to be filled".',
    mo: ['let binds a name.', 'Only mut can change.', 'Our variable.'],
    vo: "Next, a variable. let creates one: let apples equal five binds the name apples to the value five. In Rust, variables are immutable by default. Once bound, the value stays put. {s1} Try to give apples a new value, and the compiler refuses: cannot assign twice to an immutable variable. It even suggests the fix. Add mut, short for mutable, and bananas can change freely. {s2} Our line says let mut guess: a variable that has to change, because we're about to fill it with whatever the player types.",
    why: 'Immutability by default, shown with the compiler\'s own words.',
    svg: () => hd('Fixed unless marked') + rcode(40, 76, 560, ['let apples = 5;        // immutable', 'let mut bananas = 5;   // mutable'], { s: 18 }) +
      frag(1, rcode(40, 182, 300, ['apples = 6;', 'bananas = 6;'], { s: 18 }) + cross(370, rY(182, 18, 0) + 8, 'r', 26) + check(370, rY(182, 18, 1) + 8, 'g', 26) +
        term(420, 176, 540, ['{r|error[E0384]}: cannot assign twice to', '  immutable variable `apples`', '{b|help}: consider making this binding mutable'], { s: 14, title: 'cargo build · trimmed' })) +
      frag(2, rcode(40, 400, 520, ['let mut guess = String::new();'], { s: 20 }) + markIn(40, 400, 20, 0, 'let mut guess = String::new();', 'mut', 'a') + t(590, 436, 'mut: it\'s about to be filled', { s: 17, c: 'a', w: 600 })) });

  add({ s: 2, ti: 'String::new()', b: '3',
    tech: 'Top: let mut guess = String::new(); at size 22. Step 1: "String" marked teal; card "String: growable text, encoded as UTF-8". Step 2: "::new" marked lilac; card ":: an associated function, belonging to the type" with String::new() and Vec::new() as examples ("new: make an empty one"); below, an empty string box "" labelled guess · empty, mutable.',
    mo: ['The right-hand side.', 'A type for text.', 'A function on the type.'],
    vo: "On the right of the equals sign: String colon colon new. {s1} String is the standard library's text type: growable, and encoded as U-T-F eight, so it can hold text in any language. {s2} The double colon says new is an associated function of String: a function that belongs to the type itself, not to any one string. New is the usual name for make an empty one, and you'll meet it on lots of types. So guess starts out as an empty, mutable string.",
    why: 'Associated functions, via the most common one.',
    svg: () => { const L = 'let mut guess = String::new();';
      return hd('String::new()') + rcode(40, 84, 560, [L], { s: 22 }) +
        frag(1, markIn(40, 84, 22, 0, L, 'String', 'c') + box(40, 190, 430, 120, 'c', { fo: 0.06 }) + t(60, 226, 'String', { s: 20, m: 1, c: 'c', w: 700 }) + t(60, 262, 'growable text,', { s: 17 }) + t(60, 290, 'encoded as UTF-8', { s: 17 })) +
        frag(2, markIn(40, 84, 22, 0, L, '::new', 'v') + box(520, 190, 440, 120, 'v', { fo: 0.06 }) + t(540, 226, ':: an associated function,', { s: 17, c: 'v', w: 700 }) + t(540, 254, 'belonging to the type', { s: 17 }) +
          rl(540, 290, 'String::new()   Vec::new()', { s: 16 }) + box(330, 360, 340, 70, 'a', { fo: 0.06 }) + t(500, 404, '""', { a: 'middle', s: 26, m: 1, c: 'a' }) + t(500, 460, 'guess: empty, mutable', { a: 'middle', s: 16, c: 'd' }));
    } });

  add({ s: 2, ti: 'Reading into a borrowed string', b: '3',
    tech: 'Left: Rust panel io::stdin() / .read_line(&mut guess). Right: flow keyboard → stdin() (blue) → read_line (blue) → guess box, with "appends" on the last arrow. Step 1: card "&: a reference. Lend it, don\'t copy it." Step 2: &guess with ✗ "read-only" and &mut guess with ✓ "may change it".',
    mo: ['A handle, and a method.', 'A reference.', 'A mutable reference.'],
    vo: "Now the reading. io colon colon stdin returns a handle to the terminal's standard input. On that handle we call read line. It takes whatever the player types and appends it to the string we pass in. Appends, not overwrites. {s1} We pass ampersand guess: a reference. A reference lets read line reach our string without copying it. References are one of Rust's biggest ideas, with a lot more to them than this. {s2} For now, one rule: like variables, references are immutable by default. read line has to change the string, so we write ampersand mut guess.",
    why: 'Just enough about references to read the line honestly.',
    svg: () => hd('Reading into a borrowed string') + rcode(40, 80, 440, ['io::stdin()', '    .read_line(&mut guess)'], { s: 20 }) +
      box(560, 80, 170, 46, 's', { l: 'keyboard', ls: 16 }) + arr(645, 128, 645, 168, 's') + box(560, 170, 170, 46, 'b', { l: 'stdin()', ls: 16, lm: 1 }) + arr(645, 218, 645, 258, 'b') +
      box(560, 260, 170, 46, 'b', { l: 'read_line', ls: 16, lm: 1 }) + arr(732, 283, 812, 283, 'a') + t(772, 270, 'appends', { a: 'middle', s: 13, c: 'a' }) + box(816, 254, 140, 58, 'a', { l: 'guess', ls: 17, lm: 1, fo: 0.08 }) +
      frag(1, box(40, 210, 440, 96, 's', { fo: 0.05 }) + t(60, 246, '&  a reference', { s: 19, m: 1, w: 700 }) + t(60, 280, 'lend it, don\'t copy it', { s: 16, c: 'd' })) +
      frag(2, rl(60, 380, 'read_line(&guess)', { s: 20 }) + cross(320, 382, 'r', 26) + t(350, 380, 'read-only', { s: 16, c: 'd' }) +
        rl(60, 440, 'read_line(&mut guess)', { s: 20 }) + check(370, 442, 'g', 26) + t(400, 440, 'may change it', { s: 16, c: 'g' })) });

  add({ s: 2, ti: 'Pause: what does guess hold?', b: '3',
    tech: 'Gold question card: guess already holds "hi\\n"; you type 5 and press Enter; "What does guess hold now?" Ring top right. Step 1: green answer "hi\\n5\\n" with "read_line appends; Enter comes along as \\n" and the checked debug output 2 bytes; guess is "hi\\n5\\n".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Quick check. Suppose guess already holds h i and a newline. The player types five and presses Enter. What does guess hold afterwards? <gap 4> {s1} h i, newline, five, newline. read line appends; it never clears the string first. And the Enter key comes along as a newline character. Hold on to that newline. It causes trouble later.",
    why: 'Makes "appends" and the trailing newline concrete before they matter.',
    svg: () => hd('Your turn') + pz() + box(100, 96, 800, 170, 'a', { fo: 0.07 }) + t(130, 140, 'guess already holds', { s: 20 }) + rl(340, 140, '"hi\\n"', { s: 22 }) +
      t(130, 184, 'you type', { s: 20 }) + rl(230, 184, '5', { s: 22 }) + t(260, 184, 'and press Enter', { s: 20 }) + t(130, 236, 'What does guess hold now?', { s: 24, w: 700 }) +
      frag(1, box(100, 300, 800, 170, 'g', { fo: 0.08 }) + rl(130, 352, '"hi\\n5\\n"', { s: 30 }) + t(130, 398, 'read_line appends, and Enter comes along as \\n', { s: 18, c: 'g' }) +
        t(130, 440, 'checked:', { s: 14, c: 'd' }) + t(200, 440, '2 bytes; guess is "hi\\n5\\n"', { s: 15, m: 1, c: 'd' })) });

  /* ============ S3 · When reading fails ============ */
  add({ s: 3, ti: 'Result: Ok or Err', b: '4',
    tech: 'Top: .read_line(&mut guess) → Result. Step 1: two cards: Ok(2) (green) "it worked · carries the value: here, the number of bytes read"; Err(e) (rose) "it failed · carries why: for read_line, an error from the operating system". Banner: "an enum: a value that is exactly one of a fixed set of variants".',
    mo: ['It returns something.', 'Two possible variants.'],
    vo: "read line does one more thing: it returns a value, of a type called Result. {s1} Result is an enum, short for enumeration: a type whose value is exactly one of a fixed set of variants. Result has two. Ok means it worked, and carries the value produced; for read line, that's the number of bytes read. Err means it failed, and carries information about why. For read line, a failure would come from the operating system.",
    why: 'The first enum, met through a real return value.',
    svg: () => hd('Result: Ok or Err') + rl(60, 118, '.read_line(&mut guess)', { s: 22 }) + arr(390, 112, 470, 112, 'd') + rl(490, 118, 'Result', { s: 24 }) +
      frag(1, box(60, 170, 420, 180, 'g', { fo: 0.07 }) + rl(84, 214, 'Ok(2)', { s: 24 }) + t(84, 256, 'it worked', { s: 18, c: 'g', w: 700 }) + t(84, 290, 'carries the value: here,', { s: 16 }) + t(84, 316, 'the number of bytes read', { s: 16 }) +
        box(520, 170, 420, 180, 'r', { fo: 0.07 }) + rl(544, 214, 'Err(e)', { s: 24 }) + t(544, 256, 'it failed', { s: 18, c: 'r', w: 700 }) + t(544, 290, 'carries why: for read_line,', { s: 16 }) + t(544, 316, 'an error from the operating system', { s: 16 }) +
        box(60, 390, 880, 60, 'c', { fo: 0.06 }) + t(84, 428, 'an enum: a value that is exactly one of a fixed set of variants', { s: 18, c: 'c' })) });

  add({ s: 3, ti: 'expect', b: '4',
    tech: 'Top: Rust panel io::stdin() / .read_line(&mut guess) / .expect("Failed to read line"); with .expect marked. Middle: Ok(2) → expect → 2 "you get the value" (green); Err(e) → expect → "the program stops: Failed to read line: …" (rose). Step 1: the same statement on one line, with "one statement, split at each dot".',
    mo: ['Ok gives the value; Err stops.', 'One statement.'],
    vo: "Values of type Result have methods, and expect is one of them. If the Result is Ok, expect hands you the value inside. If it's Err, expect crashes the program and prints the message you gave it. Crashing on failure is crude, but for a first program it's honest. {s1} By the way, those three lines are one statement. You could write it all on one line; breaking a chain of method calls at each dot just makes it easier to read.",
    why: 'What expect does in both cases, and why the code is split.',
    svg: () => { const L = '    .expect("Failed to read line");';
      return hd('expect') + rcode(40, 76, 520, ['io::stdin()', '    .read_line(&mut guess)', L], { s: 18 }) + markIn(40, 76, 18, 2, L, '.expect', 'a') +
        pill(60, 230, 'Ok(2)', 'g', { s: 17, w: 110 }) + arr(176, 246, 236, 246, 'd') + box(240, 226, 120, 40, 'a', { l: 'expect', ls: 16, lm: 1 }) + arr(364, 246, 424, 246, 'g') + t(436, 252, '2   you get the value', { s: 18, c: 'g' }) +
        pill(60, 300, 'Err(e)', 'r', { s: 17, w: 110 }) + arr(176, 316, 236, 316, 'd') + box(240, 296, 120, 40, 'a', { l: 'expect', ls: 16, lm: 1 }) + arr(364, 316, 424, 316, 'r') + t(436, 322, 'the program stops:', { s: 18, c: 'r' }) + t(612, 322, 'Failed to read line: …', { s: 16, m: 1, c: 'r' }) +
        frag(1, rl(40, 420, 'io::stdin().read_line(&mut guess).expect("Failed to read line");', { s: 14 }) + t(40, 460, 'one statement, split at each dot to read it', { s: 16, c: 'd' }));
    } });

  add({ s: 3, ti: 'Leave it off, and Rust warns', b: '4',
    tech: 'A terminal with the real warning (trimmed): warning: unused `Result` that must be used, the source line with carets, "= note: this `Result` may be an `Err` variant, which should be handled", "help: use `let _ = ...` to ignore the resulting value". Step 1: two cards: "silence it: let _ = …" (dim, ✗ "ignores the error") and "handle it: expect, for now" (green ✓).',
    mo: ['It compiles, with a warning.', 'Silencing is not handling.'],
    vo: "What if you call read line and ignore its Result? The program still compiles, but Rust warns you: an unused Result, which must be used. It may be an Err, which should be handled. It even shows a way to silence it: let underscore equals. {s1} But silencing isn't handling. The real answer is code that deals with the error, and recovering gracefully comes later. For now, expect is the choice: if reading fails, stop.",
    why: 'The compiler pushes you to deal with failure.',
    svg: () => hd('Leave it off, and Rust warns') + term(40, 76, 920, ['{a|warning}: unused `Result` that must be used', '  --> src/main.rs:10:5', '   |', '10 |     io::stdin().read_line(&mut guess);', '   |     {a|^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^}', '   = note: this `Result` may be an `Err` variant, which should be handled', '{b|help}: use `let _ = ...` to ignore the resulting value'], { s: 14, title: 'cargo build · trimmed' }) +
      frag(1, box(40, 320, 430, 110, 's', { fo: 0.04 }) + t(60, 356, 'silence it', { s: 18, w: 700, c: 'd' }) + rl(60, 394, 'let _ = …', { s: 18 }) + cross(440, 360, 'r', 26) + t(200, 394, 'the error is ignored', { s: 15, c: 'd' }) +
        box(530, 320, 430, 110, 'g', { fo: 0.07 }) + t(550, 356, 'handle it', { s: 18, w: 700, c: 'g' }) + rl(550, 394, '.expect("…")', { s: 18 }) + check(930, 360, 'g', 26) + t(700, 394, 'for now: stop', { s: 15, c: 'd' })) });

  add({ s: 3, ti: 'Placeholders', b: '4',
    tech: 'Top: println!("You guessed: {guess}"); with {guess} marked gold and "a name inside {} prints its value". Step 1: Rust panel let x = 5; let y = 10; println!("x = {x} and y + 2 = {}", y + 2); and an output panel: x = 5 and y + 2 = 12.',
    mo: ['A name in braces.', 'Empty braces take arguments.'],
    vo: "Last line: println, with an exclamation mark because it's a macro, not a function. The curly brackets are a placeholder. Put a variable's name inside, and its value is printed there. {s1} For anything more than a name, leave the brackets empty and list the expressions after the string, in order. With x five and y ten, this prints: x equals five, and y plus two equals twelve.",
    why: 'Format placeholders, both kinds.',
    svg: () => { const L = 'println!("You guessed: {guess}");';
      return hd('Placeholders') + rcode(40, 84, 560, [L], { s: 22 }) + markIn(40, 84, 22, 0, L, '{guess}', 'a') + t(630, 124, 'a name inside { }\nprints its value', { s: 17, c: 'a' }) +
        frag(1, rcode(40, 220, 620, ['let x = 5;', 'let y = 10;', 'println!("x = {x} and y + 2 = {}", y + 2);'], { s: 18 }) +
          term(40, 360, 520, ['x = 5 and y + 2 = 12'], { s: 18, title: 'output' }) + t(600, 400, 'empty { } take the next argument', { s: 16, c: 'd' }));
    } });

  add({ s: 3, ti: 'Pause: where does the blank line come from?', b: '4',
    tech: 'A terminal: $ cargo run, the prompts, 6 typed (gold), You guessed: 6, then an empty row highlighted gold with a "?". Right: "Where does the blank line come from?" Ring top right. Step 1: green answer card: "6\\n": the string keeps the newline from Enter · println! adds its own: two newlines, one blank line.',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Run it. Type six. You guessed: six. And then a blank line. Where did that come from? <gap 4> {s1} From the guess itself. The string holds six and the newline from the Enter key, and println adds a newline of its own. Two newlines, one blank line. It's harmless here, but that same newline has to be trimmed off before this text can become a number.",
    why: 'A real quirk of the first run, and the motive for trim later.',
    svg: () => hd('Your turn') + pz() + term(60, 84, 470, ['$ cargo run', 'Guess the number!', 'Please input your guess.', '{a|6}', 'You guessed: 6', '', '$'], { s: 17 }) +
      R_(66, tY(84, 17, 5) - 19, 458, 26, 'a', 0.16, { rx: 4, sw: 1.4 }) + t(500, tY(84, 17, 5), '?', { a: 'middle', s: 22, c: 'a', w: 800 }) +
      t(580, 170, 'Where does the\nblank line come from?', { s: 24, w: 700 }) +
      frag(1, box(60, 350, 880, 130, 'g', { fo: 0.08 }) + rl(84, 396, '"6\\n"', { s: 26 }) + t(200, 396, 'the string keeps the newline from Enter', { s: 18 }) +
        t(84, 440, 'println! adds its own: two newlines, one blank line', { s: 18, c: 'g' })) });

  /* ============ S4 · A crate for randomness ============ */
  add({ s: 4, ti: 'Borrowing code: crates', b: '5',
    tech: 'Caption: "no random numbers in the standard library". Left card (blue) "binary crate": guessing_game, "builds into a program you run". Step 1: right card (gold) "library crate": rand, "code for other programs; can\'t run on its own". Step 2: below, a slate box "crates.io · the registry" with an arrow up to rand, "Cargo downloads it".',
    mo: ['A crate we have.', 'A crate we want.', 'Where crates live.'],
    vo: "The game needs a secret number, and the standard library doesn't generate random numbers. So we borrow code. In Rust, a bundle of source code is called a crate. Ours is a binary crate: it builds into a program you can run. {s1} What we want is a library crate: code meant to be used by other programs, which can't run on its own. The widely used one for randomness is called rand. {s2} Crates are published on crates dot io, and Cargo fetches them for you.",
    why: 'The vocabulary for using other people\'s code.',
    svg: () => hd('Borrowing code: crates') + cap(40, 100, 'no random numbers in the standard library', { s: 16 }) +
      box(60, 140, 380, 150, 'b', { fo: 0.07 }) + t(80, 176, 'binary crate', { s: 18, c: 'b', w: 700 }) + t(80, 218, 'guessing_game', { s: 20, m: 1 }) + t(80, 260, 'builds into a program you run', { s: 16, c: 'd' }) +
      frag(1, box(560, 140, 380, 150, 'a', { fo: 0.07 }) + t(580, 176, 'library crate', { s: 18, c: 'a', w: 700 }) + t(580, 218, 'rand', { s: 20, m: 1 }) + t(580, 260, 'for other programs; can\'t run alone', { s: 16, c: 'd' })) +
      frag(2, box(560, 380, 380, 70, 's', { l: 'crates.io  ·  the registry', ls: 18 }) + arr(750, 376, 750, 296, 's') + t(766, 342, 'Cargo downloads it', { s: 15, c: 'd' })) });

  add({ s: 4, ti: 'One line in Cargo.toml', b: '5',
    tech: 'Left: Cargo.toml panel [dependencies] / rand = "0.8.5" with the second line marked gold. Step 1: a version line with ticks 0.8.5 and 0.9.0; a green bracket from 0.8.5 up to (not including) 0.9.0: "at least 0.8.5, below 0.9.0" and "shorthand for ^0.8.5". Step 2: caption "for 0.x versions, the middle number marks breaking changes".',
    mo: ['One line.', 'A range, not a version.', 'Which number matters.'],
    vo: "To use rand, add one line to Cargo dot toml, under dependencies: rand equals zero point eight point five. {s1} That number is a range, not an exact version. Cargo follows semantic versioning, and zero point eight point five is shorthand for any version at least zero point eight point five, but below zero point nine. {s2} For versions that start with zero, the middle number is the one that signals breaking changes. Anything inside the range promises to work with code written for zero point eight point five.",
    why: 'What a version requirement actually means.',
    svg: () => hd('One line in Cargo.toml') + filep(40, 80, 440, 150, 'Cargo.toml', ['[dependencies]', 'rand = "0.8.5"'], { s: 20, lh: 36 }) + R_(48, fY(80, 1, 36) - 26, 424, 38, 'a', 0.12, { rx: 6, sw: 1.6 }) +
      frag(1, line(80, 360, 920, 360, 's', { sw: 2 }) + line(180, 350, 180, 370, 'i', { sw: 2 }) + t(180, 400, '0.8.5', { a: 'middle', s: 17, m: 1 }) + line(620, 350, 620, 370, 'i', { sw: 2 }) + t(620, 400, '0.9.0', { a: 'middle', s: 17, m: 1 }) +
        R_(180, 330, 436, 14, 'g', 0.25, { rx: 4, sw: 0 }) + t(400, 318, 'at least 0.8.5, below 0.9.0', { a: 'middle', s: 17, c: 'g', w: 700 }) + t(540, 150, 'shorthand for', { s: 16, c: 'd' }) + rl(540, 190, '^0.8.5', { s: 24 })) +
      frag(2, cap(80, 470, 'for 0.x versions, the middle number marks breaking changes', { s: 17, c: 'a' })) });

  add({ s: 4, ti: 'Pause: which version may Cargo pick?', b: '5',
    tech: 'Gold question card: rand = "0.8.5": which may Cargo pick? Three pills: 0.8.8 · 0.9.0 · 0.10.4. Ring top right. Step 1: green ✓ on 0.8.8, rose ✗ on the others, "outside the range: free to change in ways that break your code".',
    mo: ['The question; the ring counts down.', 'The answer.'],
    vo: "Your turn. Three versions of rand exist: zero point eight point eight, zero point nine point zero, and zero point ten point four. With this line, which may Cargo pick? <gap 4> {s1} Only zero point eight point eight. Zero point nine and zero point ten are outside the range. They're allowed to change things in ways that break your code.",
    why: 'Checks the range rule on the exact versions that exist today.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 110, 'a', { fo: 0.07 }) + rl(130, 146, 'rand = "0.8.5"', { s: 24 }) + t(130, 190, 'Which version may Cargo pick?', { s: 22, w: 700 }) +
      pill(150, 260, '0.8.8', 'i', { s: 22, w: 160, h: 50 }) + pill(420, 260, '0.9.0', 'i', { s: 22, w: 160, h: 50 }) + pill(690, 260, '0.10.4', 'i', { s: 22, w: 160, h: 50 }) +
      frag(1, check(230, 360, 'g', 40) + cross(500, 360, 'r', 40) + cross(770, 360, 'r', 40) + box(100, 400, 800, 70, 'g', { fo: 0.08 }) +
        t(130, 444, 'only 0.8.8: the others may change in ways that break your code', { s: 18 })) });

  add({ s: 4, ti: 'cargo build: fetch, lock, compile', b: '5',
    tech: 'Terminal (trimmed, versions vary): $ cargo build, Locking 14 packages…, Adding rand v0.8.8 (available: v0.10.4), Compiling libc …, getrandom …, rand_core …, …, rand v0.8.8, guessing_game, Finished. Step 1: the Adding row marked gold with "the newest release in range, not 0.8.5". Step 2: the libc/getrandom/rand_core rows bracketed: "rand\'s own dependencies, fetched and built too".',
    mo: ['It fetches and builds.', 'Which version it chose.', 'More than one crate.'],
    vo: "Now build, without changing any code. Cargo updates its copy of the registry, works out which versions to use, downloads them, and compiles everything. {s1} Notice which rand it chose: zero point eight point eight, the newest release inside the range, not the zero point eight point five we typed. It even mentions that zero point ten exists, and stays out of it. {s2} And it compiled more than rand. rand depends on other crates, like getrandom and libc, and Cargo fetches and builds those too.",
    why: 'Real output, including the version actually chosen.',
    svg: () => { const y = 74, s = 14;
      return hd('cargo build: fetch, lock, compile') + term(40, y, 640, ['$ cargo build', '     {b|Locking} 14 packages to latest compatible versions', '      {b|Adding} rand v0.8.8 (available: v0.10.4)', '   {g|Compiling} libc v0.2.191', '   {g|Compiling} getrandom v0.2.17', '   {g|Compiling} rand_core v0.6.4', '   …', '   {g|Compiling} rand v0.8.8', '   {g|Compiling} guessing_game v0.1.0 (…)', '    {g|Finished} `dev` profile [unoptimized + debuginfo]'], { s, title: 'terminal · trimmed; versions vary' }) +
        frag(1, R_(48, tY(y, s, 2) - 16, 624, 22, 'a', 0.16, { rx: 4, sw: 1.4 }) + t(700, tY(y, s, 2) + 2, 'the newest release\nin range, not 0.8.5', { s: 16, c: 'a', w: 600 })) +
        frag(2, line(690, tY(y, s, 3) - 12, 690, tY(y, s, 5) + 4, 'v', { sw: 3 }) + t(706, tY(y, s, 6) + 4, 'rand\'s own\ndependencies,\nfetched and built too', { s: 15, c: 'v' }));
    } });

  add({ s: 4, ti: 'Build again', b: '5',
    tech: 'Top: terminal $ cargo build → only "Finished …"; note "nothing changed: nothing to do". Step 1: terminal "after editing main.rs": $ cargo build → Compiling guessing_game v0.1.0 (…), Finished …; note "only what changed is rebuilt".',
    mo: ['Nothing to do.', 'Only what changed.'],
    vo: "Build again straight away, and there's almost no output: just Finished. Nothing changed, so there's nothing to do. {s1} Make a small edit to main dot rs and build, and only our own crate recompiles. The dependencies haven't changed, so Cargo reuses what it already built.",
    why: 'Incremental builds, so the first slow build isn\'t alarming.',
    svg: () => hd('Build again') + term(40, 90, 620, ['$ cargo build', '    {g|Finished} `dev` profile [unoptimized + debuginfo]'], { s: 15 }) + t(690, 150, 'nothing changed:\nnothing to do', { s: 17, c: 'd' }) +
      frag(1, term(40, 270, 620, ['$ cargo build', '   {g|Compiling} guessing_game v0.1.0 (…)', '    {g|Finished} `dev` profile [unoptimized + debuginfo]'], { s: 15, title: 'after editing main.rs' }) + t(690, 340, 'only what changed\nis rebuilt', { s: 17, c: 'g', w: 600 })) });

  add({ s: 4, ti: 'Cargo.lock', b: '5',
    tech: 'Left: file tree with Cargo.toml ("what you asked for: ^0.8.5") and a new Cargo.lock in gold ("what was chosen: 0.8.8"). Right: a Cargo.lock excerpt [[package]] name = "rand" version = "0.8.8". Step 1: "every build uses these versions · commit it with your code". Step 2: terminal $ cargo update → Updating rand v0.8.8 -> v0.8.9 (sketch: if 0.8.9 existed) and "stays inside ^0.8.5; to reach 0.10, edit Cargo.toml".',
    mo: ['A file appears.', 'Reproducible builds.', 'Moving on, on purpose.'],
    vo: "The first build also wrote a new file, Cargo dot lock. It records the exact version of every crate that was chosen. {s1} From now on, every build uses those versions, even if a newer zero point eight release comes out next week. That's a reproducible build, and it's why the lock file usually goes into version control with your code. {s2} When you do want newer versions, cargo update ignores the lock, picks the newest releases that still fit Cargo dot toml, and writes them back. It never leaves the range. To move to zero point ten, you'd edit Cargo dot toml yourself.",
    why: 'Why builds are repeatable, and how to update deliberately.',
    svg: () => hd('Cargo.lock') + tree(60, 110, [['guessing_game/', 0], ['Cargo.toml', 1, 'what you asked for: ^0.8.5'], ['Cargo.lock', 1, 'what was chosen: 0.8.8', 'a'], ['src/', 1], ['main.rs', 2]], { tx: 200, lh: 32 }) +
      filep(600, 80, 360, 150, 'Cargo.lock · excerpt', ['[[package]]', 'name = "rand"', 'version = "0.8.8"'], { s: 16, lh: 26 }) +
      frag(1, box(60, 280, 420, 70, 'g', { fo: 0.07 }) + t(80, 310, 'every build uses these versions', { s: 17, c: 'g', w: 700 }) + t(80, 336, 'commit it with your code', { s: 15, c: 'd' })) +
      frag(2, term(520, 270, 440, ['$ cargo update', '    {b|Updating} rand v0.8.8 -> v0.8.9'], { s: 14, title: 'sketch: if 0.8.9 existed' }) +
        t(520, 400, 'stays inside ^0.8.5', { s: 16, c: 'b' }) + t(520, 430, 'to reach 0.10, edit Cargo.toml yourself', { s: 16, c: 'd' })) });

  add({ s: 4, ti: 'Why the range matters', b: '5',
    tech: 'Left card (green) rand = "0.8.5": use rand::Rng; rand::thread_rng().gen_range(1..=100) with ✓ "compiles". Right card (rose) rand = "0.10": the same two lines with ✗ and the real error "error[E0425]: cannot find function `thread_rng` in crate `rand`". Step 1: bottom teal card "the same idea in rand 0.10": use rand::RngExt; rand::rng().random_range(1..=100).',
    mo: ['Same code, two versions.', 'The new spelling.'],
    vo: "Why be so careful? Here's a real example. The line we'll use to pick a secret number works with any zero point eight release. Point Cargo dot toml at zero point ten instead, and the same line no longer compiles: cannot find function thread R-N-G in crate rand. {s1} The newer release renamed things. The same idea is now rand colon colon rng, then random range. Neither is wrong; they're different versions. The range in Cargo dot toml, and the lock file, keep you on the one your code was written for.",
    why: 'A concrete breaking change, compiled both ways.',
    svg: () => hd('Why the range matters') + box(40, 80, 440, 200, 'g', { fo: 0.06 }) + rl(60, 116, 'rand = "0.8.5"', { s: 18 }) + rl(60, 166, 'use rand::Rng;', { s: 16 }) + rl(60, 196, 'rand::thread_rng().gen_range(1..=100)', { s: 15 }) + check(70, 252, 'g', 26) + t(94, 250, 'compiles', { s: 16, c: 'g' }) +
      box(520, 80, 440, 200, 'r', { fo: 0.06 }) + rl(540, 116, 'rand = "0.10"', { s: 18 }) + rl(540, 166, 'use rand::Rng;', { s: 16, op: 0.6 }) + rl(540, 196, 'rand::thread_rng().gen_range(1..=100)', { s: 15, op: 0.6 }) + cross(550, 252, 'r', 26) +
      t(574, 240, '{r|error[E0425]}: cannot find function', { s: 13, m: 1 }) + t(574, 260, '`thread_rng` in crate `rand`', { s: 13, m: 1 }) +
      frag(1, box(40, 320, 920, 140, 'c', { fo: 0.06 }) + t(60, 354, 'the same idea in rand 0.10', { s: 17, c: 'c', w: 700 }) + rl(60, 398, 'use rand::RngExt;', { s: 18 }) + rl(60, 432, 'rand::rng().random_range(1..=100)', { s: 18 }) +
        t(560, 416, 'both compiled; neither is wrong', { s: 16, c: 'd' })) });

  /* ============ S5 · Outro ============ */
  add({ s: 5, ti: 'The game can listen', b: '6',
    tech: 'Left: the program so far, small (size 13). Right: green checklist: a project made by Cargo · a mutable String · read_line through &mut · a Result, handled by expect · rand in Cargo.toml, pinned by Cargo.lock. Step 1: dim open circles: a secret to hide · a way to compare · a reason to ask again.',
    mo: ['What we have.', 'What the game still needs.'],
    vo: "So far: a project made by Cargo, a mutable string, a line read into it through a mutable reference, and a Result that either hands back a value or stops the program. Plus one line in Cargo dot toml, and a lock file that keeps it steady. {s1} The game can listen. It still needs a secret to hide, a way to compare, and a reason to ask again. The ingredients are all in place.",
    why: 'Recap, and what is still missing.',
    svg: () => hd('The game can listen') + rcode(40, 76, 380, P1, { s: 13 }) +
      ['a project, made by Cargo', 'a mutable String', 'read_line through &mut', 'a Result, handled by expect', 'rand in Cargo.toml, pinned by Cargo.lock'].map((l, i) => check(470, 112 + i * 40, 'g', 22) + t(494, 112 + i * 40, l, { s: 18 })).join('') +
      frag(1, ['a secret to hide', 'a way to compare', 'a reason to ask again'].map((l, i) => C_(470, 336 + i * 40, 8, 'd', 0, { sw: 2 }) + t(494, 342 + i * 40, l, { s: 18, c: 'd' })).join('')) });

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
