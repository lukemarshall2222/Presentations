// Every listing, message and output on screen, copied from ../../check/cases and ../../check/expected (cargo/rustc
// 1.98.1), and from ../check (Cargo.lock files made with `cargo generate-lockfile --offline` from two of those cases).
// Build times are shown as 0.00s ("yours will differ"). Trimmed or made-up text is in ILLUS with the reason.

// ---------------------------------------------------------------- apart / together (expected/apart.txt, together.txt)
export const APART_ADDER = [
  '   Compiling add_one v0.1.0 (/projects/add_one)',
  '   Compiling adder v0.1.0 (/projects/adder)',
];
export const APART_COUNTER = [
  '   Compiling add_one v0.1.0 (/projects/add_one)',
  '   Compiling counter v0.1.0 (/projects/counter)',
];
export const APART_TREE = [
  '├── add_one',
  '│   ├── Cargo.toml',
  '│   └── src',
  '│       └── lib.rs',
  '├── adder',
  '│   ├── Cargo.lock',
  '│   ├── Cargo.toml',
  '│   ├── src',
  '│   │   └── main.rs',
  '│   └── target',
  '└── counter',
  '    ├── Cargo.lock',
  '    ├── Cargo.toml',
  '    ├── src',
  '    │   └── main.rs',
  '    └── target',
];
export const TOGETHER_BUILD = [
  '   Compiling add_one v0.1.0 (/projects/add_one)',
  '   Compiling adder v0.1.0 (/projects/adder)',
  '   Compiling counter v0.1.0 (/projects/counter)',
];

// ---------------------------------------------------------------- the workspace file (cases/ws_new, expected/ws_new.txt, ws_no_resolver.txt)
export const WS_TOP = `[workspace]
resolver = "3"`;
export const WS_MEMBERS1 = `[workspace]
resolver = "3"
members = ["adder"]`;
// cases/ws_dep/Cargo.toml (cargo itself writes no space after the comma; see the notes)
export const WS_MEMBERS2 = `[workspace]
resolver = "3"
members = ["add_one", "adder"]`;
export const NO_RESOLVER_WARN = 'warning: virtual workspace defaulting to `resolver = "1"` …';
export const NEW_ADDER = [
  '    Creating binary (application) `adder` package',
  '      Adding `adder` as member of workspace at `/projects/add`',
];
export const NEW_ADD_ONE = [
  '    Creating library `add_one` package',
  '      Adding `add_one` as member of workspace at `/projects/add`',
];
// the tree of add after the first build (expected/ws_new.txt); the tree before it is the same without Cargo.lock and target
export const TREE_ADDER = [
  '├── Cargo.lock',
  '├── Cargo.toml',
  '├── adder',
  '│   ├── Cargo.toml',
  '│   └── src',
  '│       └── main.rs',
  '└── target',
];
export const TREE_BOTH = [
  '├── Cargo.lock',
  '├── Cargo.toml',
  '├── add_one',
  '│   ├── Cargo.toml',
  '│   └── src',
  '│       └── lib.rs',
  '├── adder',
  '│   ├── Cargo.toml',
  '│   └── src',
  '│       └── main.rs',
  '└── target',
];
export const FINISHED_DEV = '    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s';

// ---------------------------------------------------------------- using each other (cases/ws_dep, ws_undeclared, ws_cargo_add)
export const ADD_ONE_FN = `pub fn add_one(x: i32) -> i32 {
    x + 1
}`;
export const E0433 = `error[E0433]: cannot find module or crate \`add_one\` in this scope
 --> adder/src/main.rs:5:9
  |
5 |         add_one::add_one(num)
  |         ^^^^^^^ use of unresolved module or unlinked crate \`add_one\``;
export const ADDER_DEP = `[dependencies]
add_one = { path = "../add_one" }`;
export const CARGO_ADD = '      Adding add_one (local) to dependencies';
export const MAIN_RS = `fn main() {
    let num = 10;
    println!(
        "Hello, world! {num} plus one is {}!",
        add_one::add_one(num)
    );
}`;
export const DEP_BUILD = [
  '   Compiling add_one v0.1.0 (/projects/add_one)',
  '   Compiling adder v0.1.0 (/projects/adder)',
];
export const RUN_P = [
  '    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s',
  '     Running `target/debug/adder`',
];
export const RUN_OUT = 'Hello, world! 10 plus one is 11!';

// ---------------------------------------------------------------- outside code (cases/ws_rand*, expected/ws_rand*.txt, ../check/*/Cargo.lock)
export const ADD_ONE_RAND = `[dependencies]
rand = "0.8.5"`;
export const COMPILING_RAND = '   Compiling rand v0.8.8';
export const LOCK_RAND = `[[package]]
name = "rand"
version = "0.8.8"`;
export const LOCK_RAND9 = `[[package]]
name = "rand"
version = "0.9.5"`;
export const USE_RAND = 'use rand;';
export const E0432 = `error[E0432]: unresolved import \`rand\`
 --> adder/src/main.rs:1:5
  |
1 | use rand;
  |     ^^^^ no external crate \`rand\``;
export const ADDER_RAND = `[dependencies]
add_one = { path = "../add_one" }
rand = "0.8.5"`;
export const ADDER_RAND9 = `[dependencies]
add_one = { path = "../add_one" }
rand = "0.9"`;

// ---------------------------------------------------------------- tests (cases/ws_test, expected/ws_test.txt)
export const TEST_FN = `#[test]
fn it_works() {
    assert_eq!(3, add_one(2));
}`;
export const T_RUN1 = ['running 1 test', 'test tests::it_works ... ok'];
export const T_RUN0 = 'running 0 tests';
export const T_DOC = '   Doc-tests add_one';
export const T_HEAD_LIB = '     Running unittests src/lib.rs (target/debug/deps/add_one-…)';
export const T_HEAD_MAIN = '     Running unittests src/main.rs (target/debug/deps/adder-…)';
export const T_OK1 = 'test result: ok. 1 passed; 0 failed; …';
export const T_OK0 = 'test result: ok. 0 passed; 0 failed; …';

// ---------------------------------------------------------------- cargo install (expected/tool.txt, ripgrep_install.txt)
export const INSTALL_RAND_ERR = `error: there is nothing to install in \`rand v0.8.5\`, because it has no binaries
\`cargo install\` is only for installing programs, and can't be used with libraries.
To use a library crate, add it as a dependency to a Cargo project with \`cargo add\`.`;
export const RG_DOWN = '  Downloaded ripgrep v16.0.0';
export const RG_COMPILE = [
  '   Compiling memchr v2.8.4',
  '   Compiling rustversion v1.0.23',
  '   Compiling regex-syntax v0.8.12',
  '   Compiling log v0.4.35',
];
export const RG_COMPILE_RG = '   Compiling ripgrep v16.0.0';
export const RG_FINISHED = '    Finished `release` profile [optimized + debuginfo] target(s) in 11.77s';
export const RG_INSTALLING = '  Installing ~/.cargo/bin/rg';
export const RG_INSTALLED = '   Installed package `ripgrep v16.0.0` (executable `rg`)';
export const RG_WARN = 'warning: be sure to add `~/.cargo/bin` to your PATH to be able to run the installed binaries';

// ---------------------------------------------------------------- your own command (cases/custom, expected/custom.txt)
export const NO_HELLO = 'error: no such command: `hello`';
export const HELLO_MAIN = `fn main() {
    let args: Vec<String> = std::env::args().skip(1).collect();
    println!("hello from a separate program");
    println!("arguments: {args:?}");
}`;
export const HELLO_OUT = ['hello from a separate program', 'arguments: ["hello", "world"]'];
export const LIST3 = [
  '    build                Compile a local package and all of its dependencies',
  '    hello',
  '    run                  Run a binary or example of the local package',
];

export const ILLUS = {
  NO_RESOLVER_WARN: "first 57 characters of the warning's first line (output trimmed)",
  T_HEAD_LIB: 'the binary hash is cut off (output trimmed)',
  T_HEAD_MAIN: 'the binary hash is cut off (output trimmed)',
  T_OK1: 'test result line cut after the failed count (output trimmed)',
  T_OK0: 'test result line cut after the failed count (output trimmed)',
  RG_INSTALLING: 'recorded with a scratch --root; shown as ~/.cargo, as without --root (output trimmed)',
  RG_WARN: 'recorded with a scratch --root; shown as ~/.cargo, as without --root (output trimmed)',
};
