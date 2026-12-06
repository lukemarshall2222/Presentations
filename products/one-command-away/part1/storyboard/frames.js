/* Storyboard data for "One Command Away": one entry per frame.
   s: section index · d: seconds on screen (estimated from the narration when left out) · b: outline beat ids (OUTLINE.md §§ 1–6)
   mo: motion steps; mo[0] is the opening state, mo[n] follows the n-th fragment
   vo: the narration as recorded, with {sN} cues (step N appears there) and <gap 4> for pause beats
   svg: () => sketch in a 1000 x 562.5 viewBox
   The video stands alone: it never mentions a book, chapter, listing or section names. */
(function (G) {
  const D = G.SB_DRAW;
  const { t, box, pill, arr, line, frag, fragOut, check, cross, ring, doc, person,
    R_, C_, PA, lc, codeL, cells, col, MW } = D;

  const SECTIONS = [
    { id: 'S0', name: 'Cold open', fam: 'in' },
    { id: 'S1', name: 'Installing with rustup', fam: 'pe' },
    { id: 'S2', name: 'A first program with rustc', fam: 'em' },
    { id: 'S3', name: 'Cargo', fam: 'se' },
    { id: 'S4', name: 'Profiles and recap', fam: 'ac' },
  ];

  const F = [];
  const add = f => F.push(f);
  const RU = '#f0845a'; // Rust
  const hd = s => t(40, 50, s, { s: 24, w: 800 });
  const cap = (x, y, s, o = {}) => t(x, y, s, { s: 15, c: 'd', ...o });
  const pz = () => ring(930, 62, 4, { l: 'pause · 4 s' });
  const PAUSE = 'Pause beat: the question sits on screen, the ring counts 4, 3, 2, 1 through 4.0 s of spliced silence (<gap 4>), a tick on each number, a chime when it empties. Only the ring moves during the pause.';

  // Rust, coloured token by token: keywords lilac, types teal, strings and numbers gold, macros rose, comments dim, lifetimes rust
  const RKW = new Set(['fn', 'pub', 'let', 'mut', 'if', 'else', 'return', 'struct', 'enum', 'match', 'impl', 'use', 'mod', 'true', 'false', 'while', 'loop', 'for']);
  const RTOK = /(\/\/.*$)|('[a-zα-ω]\b)|("(?:[^"\\]|\\.)*")|([A-Za-z_]\w*!?)|(\d+\w*)|(\s+)|(.)/g;
  function rl(x, y, src, o = {}) {
    let out = '', m; RTOK.lastIndex = 0; const S = String(src);
    while ((m = RTOK.exec(S)) && m[0] !== '') {
      const [tok, com, lt, str, id, num] = m; let c = null;
      if (com) c = 'd'; else if (lt) c = RU; else if (str || num) c = 'a'; 
      else if (id) { if (RKW.has(id)) c = 'v'; else if (/!$/.test(id)) c = 'r'; else if (/^([ui](8|16|32|64|128|size)|bool|Int|[A-Z]\w*)$/.test(id)) c = 'c'; }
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
  // TOML, line by line: [headings] teal, keys ink, strings gold, comments dim
  const tomlL = (x, y, l, s = 18) => {
    let m;
    if (/^\[/.test(l)) return t(x, y, l, { s, m: 1, c: 'c', w: 700 });
    if (/^#/.test(l)) return t(x, y, l, { s, m: 1, c: 'd' });
    if ((m = /^(\w+)( = )(.*)$/.exec(l))) return t(x, y, m[1] + '{d|' + m[2] + '}{a|' + m[3] + '}', { s, m: 1 });
    return t(x, y, l, { s, m: 1 });
  };
  const toml = (x, y, w, lines, o = {}) => {
    const s = o.s || 18, lh = s * 1.45;
    return R_(x, y, w, 16 + lines.length * lh + 12, 'c', 0.04, { rx: 10, sw: 1.6 }) + lines.map((l, i) => tomlL(x + 16, y + 16 + i * lh + lh * 0.7, l, s)).join('');
  };
  // a file card: a name tab above a panel
  const tab = (x, y, name, c = 'd') => t(x, y - 8, name, { s: 13, c, m: 1 });

  const HELLO = ['fn main() {', '    println!("Hello, world!");', '}'];
  const TOML = ['[package]', 'name = "hello_cargo"', 'version = "0.1.0"', 'edition = "2024"', '', '[dependencies]'];
  const FIN = (p, s) => `    Finished \`${p}\` profile [${p === 'dev' ? 'unoptimized + debuginfo' : 'optimized'}] target(s) in ${s}`;
  const CMP = '   Compiling hello_cargo v0.1.0 (/…/hello_cargo)';
  const RUN = '     Running `target/debug/hello_cargo`';
  const OK = '{g|Hello, world!}';
  const label = (x, y, s, c = 'd', o = {}) => t(x, y, s, { s: 16, c, w: 600, ...o });

  /* ============ S0 · Cold open ============ */
  add({ s: 0, ti: 'An empty folder, then a running program', b: '1',
    tech: 'Left: a dashed folder outline labelled ~/projects/ with "(empty)" inside. Step 1: right, a terminal: $ cargo run, Compiling, Finished, Running, and a green Hello, world!. Step 2: between them, three pills in a row: rustup (blue) → rustc (rust) → cargo (green).',
    mo: ['An empty folder.', 'A running program.', 'Three tools in between.'],
    vo: "On the left, an empty folder. {s1} On the right, a few minutes later: a Rust program, built and running, printing hello, world. {s2} Between the two sit three tools. Rust-up, which installs Rust. Rust-C, the compiler. And Cargo, which builds and runs whole projects. Let's take them in order.",
    why: 'Shows the destination first, and names the three tools the video is built around.',
    svg: () => box(40, 150, 260, 180, 'd', { fo: 0.04, dash: 1 }) + t(60, 140, '~/projects/', { s: 18, m: 1, c: 'b', w: 600 }) + t(170, 250, '(empty)', { a: 'middle', s: 18, c: 'd' }) +
      frag(1, term(500, 110, 470, ['$ cargo run', CMP, '    Finished `dev` profile …', RUN, OK], { s: 14 })) +
      frag(2, [['rustup', 'b'], ['rustc', RU], ['cargo', 'g']].map(([n, c], i) => box(80 + i * 150, 410, 120, 50, c, { fo: 0.12, l: n, ls: 19, lm: 1 }) + (i ? arr(80 + i * 150 - 28, 435, 80 + i * 150 - 4, 435, 'd', { sw: 2 }) : '')).join('') +
        arr(530, 435, 600, 435, 'd', { sw: 2.4 }) + t(612, 441, 'Hello, world!', { s: 18, m: 1, c: 'g' })) });

  add({ s: 0, ti: 'Title: One Command Away', b: '1',
    tech: 'Title "One Command Away" large; subtitle "Rust, from install to cargo run". Step 1: three numbered stops joined by arrows: 1 rustup: install · 2 rustc: compile one file · 3 cargo: build projects.',
    mo: ['One Command Away.', 'Three stops.'],
    vo: "One command away. {s1} First we'll install the toolchain with rust-up. Then we'll compile one file by hand with rust-C, to see what really happens. And then we'll let Cargo do it for us, with a handful of commands you'll use every day.",
    why: 'A road map with three stops.',
    svg: () => {
      const st = [['rustup', 'install', 'b'], ['rustc', 'compile one file', RU], ['cargo', 'build projects', 'g']];
      return t(500, 170, 'One Command Away', { a: 'middle', s: 62, w: 800 }) + t(500, 216, 'Rust, from install to cargo run', { a: 'middle', s: 22, c: 'd' }) +
        frag(1, st.map(([n, s, c], i) => C_(220 + i * 280, 320, 26, c, 0.18, { sw: 2.2 }) + t(220 + i * 280, 329, String(i + 1), { a: 'middle', s: 22, c, w: 800 }) +
          t(220 + i * 280, 384, n, { a: 'middle', s: 20, m: 1, c, w: 700 }) + t(220 + i * 280, 412, s, { a: 'middle', s: 17, c: 'd' }) + (i ? arr(220 + (i - 1) * 280 + 32, 320, 220 + i * 280 - 32, 320, 'd', { sw: 2 }) : '')).join(''));
    } });

  /* ============ S1 · Installing with rustup ============ */
  add({ s: 1, ti: 'rustup installs the toolchain', b: '2',
    tech: 'Top: a terminal with the install one-liner, "…", and the green success line "Rust is installed now. Great!". Step 1: a box "what you get": rustc (the compiler) · cargo (build tool and package manager) · rustfmt (formatter) · the standard library, with its docs. Step 2: a slate card: "Windows: the installer from rust-lang.org; it asks for Visual Studio, which brings the linker and native libraries".',
    mo: ['One line installs it.', 'What lands on your machine.', 'Windows: an installer.'],
    vo: "Rust is installed with rust-up, a small command-line tool that manages Rust versions and the tools that come with them. On Linux or macOS it's one line in a terminal, which downloads an install script and runs it. When it's done, it says: Rust is installed now. Great! {s1} What you get is a toolchain. Rust-C, the compiler. Cargo, the build tool. Rust-format, a code formatter. And the standard library, with a local copy of its reference pages. {s2} On Windows, use the installer from the Rust website instead. Along the way it asks you to install Visual Studio, which supplies the linker and the native libraries Rust needs.",
    why: 'Installation in one frame: the command, what it installs, and the Windows route.',
    svg: () => hd('rustup installs the toolchain') +
      term(40, 80, 920, ["$ curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh", '{d|…}', '{g|Rust is installed now. Great!}'], { s: 16, title: 'terminal · Linux or macOS' }) +
      frag(1, box(40, 250, 500, 250, 'b', { fo: 0.05 }) + t(60, 284, 'what you get', { s: 15, c: 'd', w: 700 }) +
        [['rustc', 'the compiler', RU], ['cargo', 'build tool, package manager', 'g'], ['rustfmt', 'code formatter', 'b'], ['std', 'the standard library + its docs', 'c']].map(([n, d, c], i) => t(64, 330 + i * 44, n, { s: 20, m: 1, c, w: 700 }) + t(190, 330 + i * 44, d, { s: 17 })).join('')) +
      frag(2, box(580, 250, 380, 250, 's', { fo: 0.05 }) + t(600, 284, 'Windows', { s: 20, c: 's', w: 800 }) + t(600, 330, 'the installer from rust-lang.org', { s: 17 }) +
        t(600, 380, 'it asks for Visual Studio:', { s: 17 }) + t(600, 410, 'the linker and native libraries', { s: 17, c: 'd' })) });

  add({ s: 1, ti: 'The linker', b: '2',
    tech: 'A row: three small "compiled piece" tiles → a lilac box "linker" → one rust-coloured tile "one executable". Step 1: three OS lines: macOS: $ xcode-select --install · Linux: GCC or Clang (Ubuntu: build-essential) · Windows: comes with Visual Studio. Step 2: dim caption: "a C compiler helps anyway: some Rust packages build C code".',
    mo: ['Pieces joined into one file.', 'If you need one.', 'Why a C compiler helps.'],
    vo: "Rust also needs a linker. The compiler's output comes in pieces, and the linker joins them into a single file you can run. You very likely have one already. {s1} If you see linker errors, install a C compiler, which brings a linker with it. On macOS, that's x-code select, dash dash install. On Linux, GCC or Clang from your distribution: on Ubuntu, the build essential package. On Windows, Visual Studio already covered it. {s2} A C compiler is worth having anyway, because some common Rust packages depend on C code and need one to build.",
    why: 'The one prerequisite that trips people up, with the fix per platform.',
    svg: () => hd('The linker') + [0, 1, 2].map(i => box(60, 100 + i * 50, 150, 38, 's', { fo: 0.1, l: 'compiled piece', ls: 14 }) + arr(214, 119 + i * 50, 320, 170, 'd', { sw: 1.6 })).join('') +
      box(326, 140, 160, 60, 'v', { fo: 0.14, l: 'linker', ls: 20 }) + arr(492, 170, 572, 170, 'd', { sw: 2.4 }) + box(578, 140, 200, 60, RU, { fo: 0.12, l: 'one executable', ls: 18 }) +
      frag(1, [['macOS', '$ xcode-select --install'], ['Linux', 'GCC or Clang  (Ubuntu: build-essential)'], ['Windows', 'comes with Visual Studio']].map(([o, d], i) => t(60, 310 + i * 48, o, { s: 19, w: 800, c: 'b' }) + t(200, 310 + i * 48, d, { s: 18, m: /^\$/.test(d) })).join('')) +
      frag(2, cap(60, 490, 'a C compiler helps anyway: some Rust packages build C code', { s: 17 })) });

  add({ s: 1, ti: 'Did it work?', b: '2',
    tech: 'Terminal: $ rustc --version → rustc 1.98.1 (48a229cea 2026-09-01). A small note left of the panel: "$ is the prompt: don\'t type it". Step 1: three brackets under the output: version · commit hash · commit date, and a dim "yours will differ". Step 2: a slate card: "command not found? Rust\'s folder isn\'t on your PATH" with $ echo $PATH.',
    mo: ['Ask for the version.', 'Three parts.', 'If it is missing.'],
    vo: "To check, run rust-C dash dash version. A word on how commands appear: the dollar sign is the prompt. You don't type it, and lines without one are what the command printed. {s1} You should see a version number, the commit the compiler was built from, and that commit's date. Yours will differ from this one, and any recent stable version is fine. {s2} If the command isn't found, the usual cause is that Rust's folder isn't on your PATH. Echo dollar PATH shows what is.",
    why: 'The first success check, and the most common reason it fails.',
    svg: () => hd('Did it work?') + term(40, 90, 600, ['$ rustc --version', 'rustc 1.98.1 (48a229cea 2026-09-01)'], { s: 20 }) + cap(680, 140, '$ is the prompt:', { s: 16 }) + cap(680, 164, "you don't type it", { s: 16 }) +
      frag(1, [[56, 13, 'version', RU], [56 + 13 * 12, 11, 'commit hash', 'v'], [56 + 24 * 12, 11, 'commit date', 'c']].map(([x, n, l, c]) => line(x, 196, x + n * 12 - 6, 196, c, { sw: 3 }) + t(x + (n * 12 - 6) / 2, 222, l, { a: 'middle', s: 15, c, w: 700 })).join('') + cap(56, 256, 'yours will differ', { s: 15 })) +
      frag(2, box(40, 320, 600, 150, 's', { fo: 0.05 }) + t(60, 356, 'command not found?', { s: 20, w: 800 }) + t(60, 390, "Rust's folder isn't on your PATH", { s: 18, c: 'd' }) + t(60, 440, '$ echo $PATH', { s: 19, m: 1 })) });

  add({ s: 1, ti: 'Keeping it current', b: '2',
    tech: 'Three command cards: $ rustup update "the newest stable release" · $ rustup doc "reference pages, offline, in a browser" · $ rustup self uninstall "remove Rust and rustup". Step 1: a green card: "code that compiles keeps compiling on newer stable Rust" and dim "error messages and warnings may change: usually for the better".',
    mo: ['Three more commands.', 'Why updating is safe.'],
    vo: "Three more rust-up commands are worth knowing. Rust-up update brings you to the newest stable release. Rust-up doc opens the reference pages installed with Rust, the standard library's included, in your browser, and it works offline. And rust-up self uninstall removes Rust and rust-up completely. {s1} Updating is safe by design. Rust promises that code which compiles on one stable version keeps compiling on newer ones. What can change is the wording of error messages and warnings, and those usually get better.",
    why: 'Maintenance commands, and the stability promise that makes updating routine.',
    svg: () => hd('Keeping it current') + [['$ rustup update', 'the newest stable release'], ['$ rustup doc', 'reference pages, offline, in a browser'], ['$ rustup self uninstall', 'remove Rust and rustup']].map(([c, d], i) => box(40 + i * 310, 100, 290, 120, 'b', { fo: 0.06 }) + t(58 + i * 310, 146, c, { s: 18, m: 1, w: 600 }) + t(58 + i * 310, 186, d, { s: 16, c: 'd' })).join('') +
      frag(1, box(40, 280, 920, 130, 'g', { fo: 0.07 }) + t(500, 332, 'code that compiles keeps compiling on newer stable Rust', { a: 'middle', s: 24, w: 700 }) + t(500, 374, 'error messages and warnings may change: usually for the better', { a: 'middle', s: 18, c: 'd' })) });

  /* ============ S2 · A first program with rustc ============ */
  add({ s: 2, ti: 'A file called main.rs', b: '3',
    tech: 'Left: a terminal: $ mkdir ~/projects · $ cd ~/projects · $ mkdir hello_world · $ cd hello_world. Step 1: right, a file tree: projects/ › hello_world/ › main.rs (rust). Step 2: two name tiles under it: ✓ hello_world.rs (green), ✗ helloworld.rs (rose), and the caption ".rs: every Rust source file".',
    mo: ['A folder for projects.', 'A source file.', 'Naming files.'],
    vo: "Now a first program, built by hand. Make a folder for your projects, and inside it a folder called hello world, with an underscore. Rust doesn't care where your code lives; this just keeps things tidy. {s1} In it, create a file called main dot R-S. Rust source files always end in dot R-S. {s2} When a file name has more than one word, the convention is to join the words with an underscore: hello underscore world dot R-S, rather than the words run together.",
    why: 'Where the first file goes, and the naming convention.',
    svg: () => hd('A file called main.rs') + term(40, 90, 420, ['$ mkdir ~/projects', '$ cd ~/projects', '$ mkdir hello_world', '$ cd hello_world']) +
      frag(1, tree(540, 130, [['projects/', 0], ['hello_world/', 1], ['main.rs', 2, '', RU]])) +
      frag(2, check(560, 330, 'g', 26) + t(590, 330, 'hello_world.rs', { s: 20, m: 1, c: 'g' }) + cross(560, 376, 'r', 26) + t(590, 376, 'helloworld.rs', { s: 20, m: 1, c: 'r' }) + cap(540, 430, '.rs: every Rust source file', { s: 17 })) });

  add({ s: 2, ti: 'Compile, then run', b: '3',
    tech: 'Left: the program in a Rust panel, tab main.rs. Step 1: right, a terminal: $ rustc main.rs · $ ls · main  main.rs (main in rust). Step 2: the terminal continues: $ ./main · Hello, world! (green). Step 3: a slate card at the bottom: "Windows: main.exe, plus main.pdb (debugging information); run it with .\\main".',
    mo: ['Three lines of Rust.', 'Compile: a new file appears.', 'Run it.', 'On Windows.'],
    vo: "Type these three lines into main dot R-S. We'll take them apart in a moment. {s1} To compile, run rust-C main dot R-S. When it succeeds, it prints nothing. But list the folder and there's a new file beside the source: main, with no extension. That's the executable. {s2} Run it with dot slash main, and it prints hello, world. You've written and run a Rust program. {s3} On Windows the executable is called main dot exe, a main dot P-D-B file holds debugging information, and you run it with dot backslash main.",
    why: 'The whole compile-run cycle with nothing in between, and what appears on disk.',
    svg: () => hd('Compile, then run') + tab(40, 110, 'main.rs', RU) + rcode(40, 110, 420, HELLO, { s: 20 }) +
      frag(1, term(500, 90, 460, ['$ rustc main.rs', '$ ls', '{a|main}  main.rs'], { s: 18 })) +
      frag(2, term(500, 250, 460, ['$ ./main', OK], { s: 18 })) +
      frag(3, box(40, 400, 920, 90, 's', { fo: 0.05 }) + t(60, 436, 'Windows', { s: 18, c: 's', w: 800 }) + t(160, 436, 'main.exe, plus main.pdb (debugging information)', { s: 17 }) + t(160, 468, 'run it with  .\\main', { s: 17, c: 'd' })) });

  add({ s: 2, ti: 'The shape of a program', b: '3',
    tech: 'The program large (size 30) in a Rust panel. Opening: fn main lit lilac, label right "main: the first code to run". Step 1: () lit teal: "no parameters; returns nothing". Step 2: the two braces lit gold: "the body: curly brackets are required". Step 3: caption under the panel: "rustfmt formats code in the standard style (it came with rustc)".',
    mo: ['main runs first.', 'No parameters, no result.', 'Braces around the body.', 'rustfmt keeps the style.'],
    vo: "Let's read it. Fn main declares a function named main. Main is special: it's always the first code that runs in a Rust program. {s1} The empty parentheses mean it takes no parameters, and since nothing follows them, it returns nothing. {s2} The body sits in curly brackets, which Rust requires around every function body. {s3} By convention, the opening bracket goes on the same line as the declaration, with one space before it. You needn't memorise rules like that: rust-format, installed along with the compiler, lays code out in the standard style for you.",
    why: 'Names each piece of the smallest program.',
    svg: () => {
      const s = 30, x = 40, y = 100;
      return hd('The shape of a program') + rcode(x, y, 560, HELLO, { s }) +
        markIn(x, y, s, 0, HELLO[0], 'fn main', 'v') + label(640, 150, 'main: the first code to run', 'v') +
        frag(1, markIn(x, y, s, 0, HELLO[0], '()', 'c') + label(640, 194, 'no parameters; returns nothing', 'c')) +
        frag(2, markIn(x, y, s, 0, HELLO[0], '{', 'a') + mark(x, y, s, 2, 0, 1, 'a') + label(640, 238, 'the body: curly brackets required', 'a')) +
        frag(3, box(40, 330, 920, 100, 'b', { fo: 0.06 }) + t(70, 372, 'rustfmt', { s: 22, m: 1, c: 'b', w: 700 }) + t(200, 372, 'formats code in the standard style', { s: 19 }) + t(200, 404, 'it came with the compiler', { s: 16, c: 'd' }));
    } });

  add({ s: 2, ti: 'The line that does the work', b: '3',
    tech: 'One line large (size 30): println!("Hello, world!");. Step 1: the ! lit rose: "a macro, not a function". Step 2: the string lit gold: "the argument". Step 3: the ; lit teal: "the expression ends here". Step 4: below, a real compiler error in a terminal for println("Hello, world!") without the !: error[E0423]: expected function, found macro `println` … help: use `!` to invoke the macro.',
    mo: ['One line.', 'A macro.', 'Its argument.', 'The semicolon.', 'Forget the ! and the compiler says so.'],
    vo: "The body is a single line, and it does all the work. {s1} Print-line, with an exclamation mark, is a macro rather than an ordinary function. Macros are code that writes code, and the exclamation mark is how you can tell you're calling one. {s2} Inside the parentheses is the string, hello, world, passed as the argument to print. {s3} The line ends with a semicolon, which says this expression is over and the next one can begin. Most lines of Rust end that way. {s4} Leave off the exclamation mark, and the compiler stops you: it expected a function, but found a macro. And it suggests the fix: add the exclamation mark.",
    why: 'The three details on the one working line, and a first real compiler message.',
    svg: () => {
      const L = '    println!("Hello, world!");', s = 30, x = 40, y = 70;
      return hd('The line that does the work') + rcode(x, y, 640, [L.trim()], { s }) +
        frag(1, markIn(x, y, s, 0, L.trim(), '!', 'r') + label(720, 100, '!  a macro, not a function', 'r')) +
        frag(2, markIn(x, y, s, 0, L.trim(), '"Hello, world!"', 'a') + label(720, 132, 'the argument', 'a')) +
        frag(3, markIn(x, y, s, 0, L.trim(), ';', 'c') + label(720, 164, ';  the expression ends', 'c')) +
        frag(4, term(40, 210, 920, ['{r|error[E0423]}: expected function, found macro `println`', ' --> main.rs:2:5', '2 |     println("Hello, world!");', '  |     {r|^^^^^^^ not a function}', '{c|help}: use `!` to invoke the macro'], { s: 16, title: 'rustc · without the !' }));
    } });

  add({ s: 2, ti: 'Pause: drop the semicolon', b: '3',
    tech: 'Gold question card: the program with the semicolon removed from the println! line; "Does it still compile?". Ring top right. Step 1: green ✓ "Yes: nothing comes after it" and the output Hello, world!. Step 2: a second panel with two println! lines, the first without ;, and a rose error: expected `;`, found `println`.',
    mo: ['The question; the ring counts down.', 'Yes, it compiles.', 'Not with a line after it.'],
    vo: "Here's one to try. Take the semicolon off that line. Does the program still compile? <gap 4> {s1} It does, and it still prints hello, world. The semicolon separates one expression from the next, and here nothing comes next. {s2} Add a second print line after it, though, and the compiler complains: it expected a semicolon, and found print-line instead.",
    why: 'Makes the semicolon\'s job concrete, and checks it against the real compiler.',
    svg: () => hd('Your turn') + pz() + box(40, 90, 560, 170, 'a', { fo: 0.06 }) + rcode(60, 100, 520, ['fn main() {', '    println!("Hello, world!")', '}'], { s: 20 }) + t(60, 240, 'Does it still compile?', { s: 22, w: 800 }) +
      frag(1, check(660, 150, 'g', 40) + t(700, 150, 'yes', { s: 26, c: 'g', w: 800 }) + t(660, 190, 'nothing comes after it', { s: 17, c: 'd' }) + t(660, 226, 'Hello, world!', { s: 18, m: 1, c: 'g' })) +
      frag(2, rcode(40, 300, 560, ['fn main() {', '    println!("Hello, world!")', '    println!("Bye");', '}'], { s: 18 }) + cross(660, 380, 'r', 36) + t(700, 372, 'error:', { s: 18, c: 'r', w: 800 }) + t(660, 420, 'expected `;`, found `println`', { s: 18, m: 1, c: 'r' })) });

  add({ s: 2, ti: 'Compiled ahead of time', b: '3',
    tech: 'Row 1: main.rs → rustc → main (executable) → a person icon labelled "no Rust installed" with a green ✓ "it runs". Step 1: row 2: hello.py → a person labelled "needs Python installed"; and a note "but one command runs it from source". Step 2: a gold card: "two steps for you, nothing extra for them".',
    mo: ['The executable stands alone.', 'A script needs its language.', 'A trade-off.'],
    vo: "Notice that compiling and running were two separate steps. Rust is compiled ahead of time, and the executable stands on its own: you can hand it to someone who has never installed Rust, and it runs. {s1} Hand someone a Ruby, Python or JavaScript file instead, and they need that language installed to run it. In return, you can run those straight from the source with one command. {s2} So it's a trade-off, like most things in language design: two steps for you, nothing extra for the person running it.",
    why: 'Why compiling is a separate step, compared with languages the viewer knows.',
    svg: () => hd('Compiled ahead of time') + box(40, 100, 130, 50, RU, { fo: 0.1, l: 'main.rs', ls: 17, lm: 1 }) + arr(176, 125, 226, 125, 'd', { sw: 2 }) + box(232, 100, 110, 50, 'v', { fo: 0.12, l: 'rustc', ls: 17, lm: 1 }) + arr(348, 125, 398, 125, 'd', { sw: 2 }) +
      box(404, 100, 130, 50, 'g', { fo: 0.12, l: 'main', ls: 18, lm: 1 }) + arr(540, 125, 620, 125, 'd', { sw: 2 }) + person(660, 125, { c: 's' }) + t(700, 120, 'no Rust installed', { s: 17 }) + check(706, 154, 'g', 22) + t(726, 154, 'it runs', { s: 17, c: 'g' }) +
      frag(1, box(40, 230, 130, 50, 'a', { fo: 0.1, l: 'hello.py', ls: 17, lm: 1 }) + arr(176, 255, 620, 255, 'd', { sw: 2 }) + person(660, 255, { c: 's' }) + t(700, 250, 'needs Python installed', { s: 17, c: 'a' }) + cap(200, 300, 'but for you, one command runs it from source', { s: 16 })) +
      frag(2, box(160, 380, 680, 90, 'a', { fo: 0.07 }) + t(500, 434, 'two steps for you, nothing extra for them', { a: 'middle', s: 24, w: 700 })) });

  /* ============ S3 · Cargo ============ */
  add({ s: 3, ti: 'A build system and a package manager', b: '4',
    tech: 'Centre: a green box "cargo". Three arms: "builds your code" · "downloads your dependencies" · "builds those too". Dim label "dependencies: libraries your code needs". Step 1: a terminal: $ cargo --version → cargo 1.98.1 (797e8a9bc 2026-08-05).',
    mo: ['What Cargo does.', 'It is already installed.'],
    vo: "Rust-C on its own is fine for one file. Real projects grow: more files, and libraries written by other people. For that there's Cargo, Rust's build system and package manager. It builds your code, downloads the libraries your code depends on, called dependencies, and builds those too. Almost every Rust project uses it. {s1} Rust-up installed it along with the compiler. Cargo dash dash version confirms it's there.",
    why: 'What Cargo is for, before using it.',
    svg: () => hd('A build system and a package manager') + box(380, 200, 240, 80, 'g', { fo: 0.14, l: 'cargo', ls: 30, lm: 1 }) +
      [['builds your code', 120, 120], ['downloads your dependencies', 500, 110], ['builds those too', 880, 120]].map(([l, x, y]) => arr(500 + (x - 500) * 0.25, 196, x, y + 14, 'd', { sw: 1.8 }) + t(x, y, l, { a: 'middle', s: 18, w: 600 })).join('') +
      cap(500, 316, 'dependencies: libraries your code needs', { a: 'middle', s: 16 }) +
      frag(1, term(220, 370, 560, ['$ cargo --version', 'cargo 1.98.1 (797e8a9bc 2026-08-05)'], { s: 18 })) });

  add({ s: 3, ti: 'cargo new', b: '4',
    tech: 'Terminal: $ cargo new hello_cargo · "    Creating binary (application) `hello_cargo` package" · dim "note: see more `Cargo.toml` keys …". Step 1: right of it, a tree: hello_cargo/ · .git/ (dim) · .gitignore (tag "/target") · Cargo.toml (teal) · src/ · main.rs (rust). Step 2: slate caption: "inside an existing Git repository: no new repository · --vcs chooses another system, or none".',
    mo: ['One command.', 'What it made.', 'Git, optionally.'],
    vo: "Now the same program, the Cargo way. Cargo new hello cargo creates a project in a new folder of that name. {s1} Inside are two files and a folder: Cargo dot toml, and a source folder holding main dot R-S. Cargo also starts a Git repository, with a git ignore file that keeps the build output, the target folder, out of version control. {s2} Run cargo new inside an existing repository, and it doesn't start a second one. And the dash dash V-C-S flag lets you pick another version control system, or none at all.",
    why: 'The project layout Cargo creates, with its real output.',
    svg: () => hd('cargo new') + term(40, 80, 920, ['$ cargo new hello_cargo', '    {g|Creating} binary (application) `hello_cargo` package', '{d|note: see more `Cargo.toml` keys and their definitions at …}'], { s: 16 }) +
      frag(1, tree(80, 250, [['hello_cargo/', 0], ['.git/', 1, '', 'd'], ['.gitignore', 1, 'contains /target'], ['Cargo.toml', 1, '', 'c'], ['src/', 1], ['main.rs', 2, '', RU]], { tx: 260 })) +
      frag(2, box(560, 260, 400, 130, 's', { fo: 0.05 }) + t(580, 296, 'already inside a Git repository?', { s: 17, w: 700 }) + t(580, 324, 'no second repository', { s: 16, c: 'd' }) + t(580, 362, '--vcs', { s: 17, m: 1, c: 's' }) + t(650, 362, 'another system, or none', { s: 16, c: 'd' })) });

  add({ s: 3, ti: 'Cargo.toml', b: '4',
    tech: 'The generated Cargo.toml in a teal panel (size 22), 6 lines. Caption above: "TOML: Tom\'s Obvious, Minimal Language". Step 1: [package] marked teal: "a section heading". Step 2: name, version, edition marked gold: "what Cargo needs to compile it". Step 3: [dependencies] marked green: "crates this project uses: none yet".',
    mo: ['The file as generated.', 'A section heading.', 'Name, version, edition.', 'Dependencies.'],
    vo: "Here's Cargo dot toml, exactly as generated. It's written in TOML, short for Tom's Obvious, Minimal Language, Cargo's configuration format. {s1} The first line, package in square brackets, is a section heading: the lines that follow configure this package. {s2} Then the three settings Cargo needs to compile it: the name, the version, and the edition of Rust to use, here twenty twenty-four. {s3} The last line opens the dependencies section, where you list other packages your code uses. In Rust, packages of code are called crates. This project needs none.",
    why: 'Reads the manifest line by line.',
    svg: () => {
      const s = 22, x = 40, y = 100, lh = s * 1.45, ry = k => y + 16 + k * lh;
      const hl = (k0, k1, c) => R_(x + 8, ry(k0) + 1, 380, (k1 - k0 + 1) * lh - 2, c, 0.18, { rx: 4, sw: 1.6 });
      return hd('Cargo.toml') + cap(40, 86, "TOML: Tom's Obvious, Minimal Language", { s: 15 }) + toml(x, y, 420, TOML, { s }) +
        frag(1, hl(0, 0, 'c') + label(500, ry(0) + lh * 0.7, 'a section heading', 'c')) +
        frag(2, hl(1, 3, 'a') + label(500, ry(2) + lh * 0.7, 'what Cargo needs to compile it', 'a')) +
        frag(3, hl(5, 5, 'g') + label(500, ry(5) + lh * 0.7, 'crates this project uses: none yet', 'g'));
    } });

  add({ s: 3, ti: 'Everything in its place', b: '4',
    tech: 'Left: src/main.rs in a Rust panel: the same three lines. Step 1: right, a layout diagram: hello_cargo/ (top level) labelled "read-me, license, configuration: not code"; src/ labelled "the code". Step 2: slate card: "a project without Cargo? move the code into src/, then $ cargo init writes Cargo.toml".',
    mo: ['Hello again.', 'Code in src.', 'Converting a project.'],
    vo: "And source main dot R-S? It's the hello world program again, already written for you. {s1} What's different is where things live. Cargo expects source code inside the source folder. The top level is for everything else: a read-me file, license information, configuration files. There's a place for everything. {s2} If you started a project without Cargo, like our first one, you can convert it: move the code into a source folder, and run cargo init to create a matching Cargo dot toml.",
    why: 'Cargo\'s layout convention, and how to adopt it later.',
    svg: () => hd('Everything in its place') + tab(40, 110, 'src/main.rs', RU) + rcode(40, 110, 420, HELLO, { s: 20 }) +
      frag(1, box(520, 90, 440, 220, 'd', { fo: 0.03 }) + t(540, 124, 'hello_cargo/', { s: 19, m: 1, c: 'b', w: 600 }) + t(560, 158, 'read-me, license, configuration', { s: 16 }) + t(560, 182, 'everything that is not code', { s: 15, c: 'd' }) +
        box(540, 210, 400, 80, RU, { fo: 0.08 }) + t(560, 244, 'src/', { s: 19, m: 1, c: 'b', w: 600 }) + t(560, 272, 'the code', { s: 16 })) +
      frag(2, box(40, 360, 920, 110, 's', { fo: 0.05 }) + t(60, 396, 'a project without Cargo?', { s: 19, w: 800 }) + t(60, 436, 'move the code into src/, then', { s: 18, c: 'd' }) + t(340, 436, '$ cargo init', { s: 19, m: 1 }) + t(500, 436, 'writes Cargo.toml', { s: 18, c: 'd' })) });

  add({ s: 3, ti: 'cargo build', b: '4',
    tech: 'Terminal: $ cargo build · Compiling hello_cargo v0.1.0 (/…/hello_cargo) · Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.22s, with "dev" marked. Step 1: a second terminal: $ ./target/debug/hello_cargo · Hello, world!; caption "the executable lives in target/debug". Step 2: right, the real Cargo.lock in a teal panel; label "exact dependency versions; Cargo maintains it".',
    mo: ['Build.', 'Where the executable goes.', 'A lock file appears.'],
    vo: "To build, run cargo build. Cargo compiles the project, and reports that it used the dev profile: unoptimized, with debugging information. {s1} The executable doesn't land next to your code this time. It goes in target slash debug, named after the project. Run it from there, and out comes hello, world. {s2} The first build also creates a new file at the top level: Cargo dot lock. It records the exact version of every dependency. With none, it's short. You never edit it by hand; Cargo keeps it up to date.",
    why: 'What a build produces, and where.',
    svg: () => hd('cargo build') + term(40, 80, 920, ['$ cargo build', CMP.replace('Compiling', '{g|Compiling}'), FIN('dev', '0.22s').replace('Finished', '{g|Finished}')], { s: 16 }) +
      frag(1, term(40, 230, 470, ['$ ./target/debug/hello_cargo', OK], { s: 16 }) + cap(40, 350, 'the executable lives in target/debug', { s: 16 })) +
      frag(2, tab(550, 230, 'Cargo.lock', 'c') + toml(550, 230, 410, ['# This file is automatically @generated by Cargo.', '# It is not intended for manual editing.', 'version = 4', '', '[[package]]', 'name = "hello_cargo"', 'version = "0.1.0"'], { s: 13 }) +
        cap(550, 430, 'exact dependency versions; Cargo maintains it', { s: 15 })) });

  add({ s: 3, ti: 'Pause: will it compile again?', b: '4',
    tech: 'Gold question card: "You just ran cargo build. Without changing anything, you run cargo run. Does Cargo compile again?". Ring top right. Step 1: answer card: "No: nothing changed, so it goes straight to running" with a green ✓.',
    mo: ['The question; the ring counts down.', 'No: nothing changed.'],
    vo: "Here's a question. You've just built the project. Without changing anything, you now run cargo run. Will Cargo compile it again? <gap 4> {s1} No. Cargo sees that no source file has changed since the last build, so the executable is already up to date, and it goes straight to running it.",
    why: 'Sets up the next frame by predicting Cargo\'s behaviour.',
    svg: () => hd('Your turn') + pz() + box(100, 110, 800, 160, 'a', { fo: 0.07 }) + t(130, 160, 'You just ran  cargo build.', { s: 24, w: 600 }) + t(130, 200, 'Nothing changes. You run  cargo run.', { s: 24, w: 600 }) + t(130, 244, 'Does Cargo compile again?', { s: 24, w: 800, c: 'a' }) +
      frag(1, box(100, 320, 800, 110, 'g', { fo: 0.08 }) + t(130, 366, 'No', { s: 28, c: 'g', w: 800 }) + t(130, 404, 'nothing changed, so it goes straight to running', { s: 20 })) });

  add({ s: 3, ti: 'cargo run', b: '4',
    tech: 'Terminal 1, titled "nothing changed": $ cargo run · Finished `dev` profile … in 0.00s · Running `target/debug/hello_cargo` · Hello, world!. Step 1: terminal 2, titled "after an edit": $ cargo run · Compiling … · Finished … · Running … · Hello, world!, the Compiling line marked green.',
    mo: ['Build if needed, then run.', 'After an edit.'],
    vo: "That's cargo run: it builds if it needs to, then runs, in one step. It saves typing the path to the executable, so it's what most people use day to day. Here there's no compiling line, just finished, running, and the output. {s1} Edit a source file and run it again, and this time the compiling line comes back first.",
    why: 'The everyday command, and that it rebuilds only when needed.',
    svg: () => hd('cargo run') + term(40, 80, 920, ['$ cargo run', FIN('dev', '0.00s'), RUN, OK], { s: 16, title: 'terminal · nothing changed' }) +
      frag(1, term(40, 290, 920, ['$ cargo run', CMP.replace('Compiling', '{g|Compiling}'), FIN('dev', '0.11s'), RUN, OK], { s: 16, title: 'terminal · after an edit' })) });

  add({ s: 3, ti: 'cargo check', b: '4',
    tech: 'Terminal: $ cargo check · Checking hello_cargo v0.1.0 (/…/hello_cargo) · Finished `dev` profile … in 0.04s. Step 1: two rows: "cargo check: does it compile?" (no executable) and "cargo build: … and produce the executable", the check bar shorter. Step 2: a loop: write → cargo check → write …, with "cargo run when you want the program" off to the side.',
    mo: ['Check, without an executable.', 'Faster.', 'A working rhythm.'],
    vo: "A third everyday command is cargo check. It makes sure your code compiles, but doesn't produce an executable. {s1} Skipping that last step makes it faster, often much faster on a real project. {s2} So a common rhythm is: write a little, run cargo check, write a little more, and only build or run when you actually want the program.",
    why: 'The fast feedback loop while writing code.',
    svg: () => hd('cargo check') + term(40, 80, 920, ['$ cargo check', '    {b|Checking} hello_cargo v0.1.0 (/…/hello_cargo)', FIN('dev', '0.04s')], { s: 16 }) +
      frag(1, t(40, 270, 'cargo check', { s: 19, m: 1, c: 'b', w: 700 }) + R_(220, 252, 260, 24, 'b', 0.3, { rx: 4, sw: 0 }) + t(500, 270, 'does it compile?', { s: 17 }) +
        t(40, 316, 'cargo build', { s: 19, m: 1, c: 'g', w: 700 }) + R_(220, 298, 460, 24, 'g', 0.3, { rx: 4, sw: 0 }) + t(700, 316, '… and write the executable', { s: 17 })) +
      frag(2, box(80, 390, 160, 56, 'i', { fo: 0.06, l: 'write', ls: 19 }) + arr(246, 418, 330, 418, 'd', { sw: 2 }) + box(336, 390, 200, 56, 'b', { fo: 0.12, l: 'cargo check', ls: 19, lm: 1 }) +
        PA('M436 452 Q 300 520 160 452', 'd', { sw: 2 }) + t(600, 424, 'cargo run when you want the program', { s: 17, c: 'd' })) });

  /* ============ S4 · Profiles and recap ============ */
  add({ s: 4, ti: 'Two profiles', b: '5',
    tech: 'Terminal: $ cargo build --release · Compiling … · Finished `release` profile [optimized] target(s) in 0.22s. Step 1: two columns: dev → target/debug, "quick to compile: you rebuild often" (blue); release → target/release, "optimized: slower to compile, faster to run" (green).',
    mo: ['A release build.', 'Dev versus release.'],
    vo: "When the program is ready to ship, build it with dash dash release. Cargo compiles with optimizations, using the release profile, and puts the result in target slash release instead of target slash debug. {s1} That's why there are two profiles. The dev profile is for development: it compiles quickly, because you rebuild often. The release profile is for the finished program: compiling takes longer, but the result runs as fast as it can.",
    why: 'The difference between the two builds, and when to use each.',
    svg: () => hd('Two profiles') + term(40, 80, 920, ['$ cargo build --release', CMP, FIN('release', '0.22s').replace('`release`', '{g|`release`}')], { s: 16 }) +
      frag(1, [['dev', 'target/debug', 'quick to compile', 'you rebuild often', 'b'], ['release', 'target/release', 'optimized: slower to compile,', 'faster to run', 'g']].map(([p, d, a, b, c], i) =>
        box(40 + i * 470, 250, 450, 200, c, { fo: 0.06 }) + t(64 + i * 470, 294, p, { s: 26, m: 1, c, w: 800 }) + t(64 + i * 470, 334, d, { s: 18, m: 1, c: 'd' }) + t(64 + i * 470, 384, a, { s: 18 }) + t(64 + i * 470, 414, b, { s: 18 })).join('')) });

  add({ s: 4, ti: 'Pause: which build do you time?', b: '5',
    tech: 'Gold question card: "You want to measure how fast your program runs. Which executable do you time?" Two options: target/debug/hello_cargo · target/release/hello_cargo. Ring top right. Step 1: the release option turns green with ✓, the debug one dims: "unoptimized: its speed tells you little".',
    mo: ['The question; the ring counts down.', 'The release build.'],
    vo: "Last question. You want to measure how fast your program runs. Which executable should you time? <gap 4> {s1} The release one, built with cargo build dash dash release, in target slash release. The debug build skips optimizations, so timing it tells you little about the program's real speed.",
    why: 'Applies the profile distinction to a real decision.',
    svg: () => hd('Your turn') + pz() + box(100, 100, 800, 110, 'a', { fo: 0.07 }) + t(130, 146, 'You want to measure how fast your program runs.', { s: 22, w: 600 }) + t(130, 184, 'Which executable do you time?', { s: 22, w: 800, c: 'a' }) +
      fragOut(1, box(100, 260, 380, 70, 's', { fo: 0.06, l: 'target/debug/hello_cargo', ls: 17, lm: 1 }) + box(520, 260, 380, 70, 's', { fo: 0.06, l: 'target/release/hello_cargo', ls: 17, lm: 1 })) +
      frag(1, box(100, 260, 380, 70, 'd', { fo: 0.03, l: 'target/debug/hello_cargo', ls: 17, lm: 1, lc: 'd' }) + box(520, 260, 380, 70, 'g', { fo: 0.12, l: 'target/release/hello_cargo', ls: 17, lm: 1 }) + check(870, 250, 'g', 30) +
        cap(100, 372, 'unoptimized: its speed tells you little', { s: 16 }) + t(520, 372, 'cargo build --release', { s: 17, m: 1, c: 'g' })) });

  add({ s: 4, ti: 'Same commands, any machine', b: '6',
    tech: 'Three OS chips in a row: Linux · macOS · Windows, each with the same small command list (cargo new / build / run / check). Step 1: a terminal: $ git clone example.org/someproject · $ cd someproject · $ cargo build, captioned "almost any Rust project".',
    mo: ['The same everywhere.', 'Building someone else\'s project.'],
    vo: "One more advantage: these Cargo commands are exactly the same on Linux, macOS and Windows. {s1} It's also how you start on almost any existing Rust project. Clone it with Git, change into its folder, and run cargo build. Cargo takes care of the rest.",
    why: 'Cargo as the common interface to every Rust project.',
    svg: () => hd('Same commands, any machine') + ['Linux', 'macOS', 'Windows'].map((o, i) => box(40 + i * 310, 90, 290, 170, 's', { fo: 0.05 }) + t(60 + i * 310, 126, o, { s: 20, w: 800, c: 's' }) +
      ['cargo new', 'cargo build', 'cargo run', 'cargo check'].map((c, k) => t(60 + i * 310, 162 + k * 26, c, { s: 16, m: 1 })).join('')).join('') +
      frag(1, term(200, 310, 600, ['$ git clone example.org/someproject', '$ cd someproject', '$ cargo build'], { s: 18 }) + cap(500, 480, 'almost any Rust project', { a: 'middle', s: 16 })) });

  add({ s: 4, ti: 'One command away', b: '6',
    tech: 'Left: two small cards: rustup (update · doc) and rustc main.rs. Right: a column of five Cargo cards: new "start" · check "while you write" · run "try it" · build "a debug build" · build --release "ship it". Step 1: closing line, large: "One Command Away".',
    mo: ['The whole toolkit.', 'One command away.'],
    vo: "So, the whole toolkit. Rust-up installs Rust and keeps it current. Rust-C compiles a single file. And Cargo runs the project: cargo new to start, cargo check while you write, cargo run to try it, and cargo build dash dash release when it's done. {s1} From an empty folder, a running program is only ever one command away.",
    why: 'Recap of every command in one picture, and the title as the last line.',
    svg: () => hd('The toolkit') + box(40, 90, 380, 110, 'b', { fo: 0.06 }) + t(60, 126, 'rustup', { s: 20, m: 1, c: 'b', w: 700 }) + t(60, 164, 'update  ·  doc', { s: 17, m: 1, c: 'd' }) +
      box(40, 220, 380, 90, RU, { fo: 0.06 }) + t(60, 256, 'rustc main.rs', { s: 20, m: 1, c: RU, w: 700 }) + t(60, 288, 'one file, by hand', { s: 16, c: 'd' }) +
      [['cargo new', 'start'], ['cargo check', 'while you write'], ['cargo run', 'try it'], ['cargo build', 'a debug build'], ['cargo build --release', 'ship it']].map(([c, d], i) => box(470, 90 + i * 52, 490, 44, 'g', { fo: 0.06 }) + t(486, 118 + i * 52, c, { s: 18, m: 1, c: 'g', w: 600 }) + t(944, 118 + i * 52, d, { a: 'end', s: 15, c: 'd' })).join('') +
      frag(1, t(500, 440, 'One Command Away', { a: 'middle', s: 48, c: 'g', w: 800 })) });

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
