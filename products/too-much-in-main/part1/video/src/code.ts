// Every listing, compiler message and output on screen, copied from ../../check/cases and ../../check/expected
// (rustc/cargo 1.98.1). tools/verify-code.mjs checks them. Trimmed or assembled text is listed in ILLUS.

// ---------------------------------------------------------------- S1 (args_dbg, args_no_type, args_os)
export const ARGS_MAIN = `use std::env;

fn main() {
    let args: Vec<String> = env::args().collect();
    dbg!(args);
}`;
export const ARGS_LINE = `    let args: Vec<String> = env::args().collect();`;
export const ARGS_NOTYPE = `    let args = env::args().collect();`;
export const E0283 = `error[E0283]: type annotations needed
 --> src/main.rs:4:9
  |
4 |     let args = env::args().collect();
  |         ^^^^               ------- type must be known at this point
  |`;
export const DBG_OUT = `[src/main.rs:5:5] args = [
    "target/debug/minigrep",
    "needle",
    "haystack",
]`;
export const CMD_NEEDLE = '### cargo run -q -- needle haystack';
export const CMD_FF = "### target/debug/minigrep $'\\xff'";
export const FF_PANIC = 'called `Result::unwrap()` on an `Err` value: "\\xFF"';
export const FF_OS = `[src/main.rs:6:5] args = [
    "target/debug/minigrep",
    "\\xFF",
]`;

// ---------------------------------------------------------------- S2 (two_vars, read_file)
export const TWO_VARS = `    let query = &args[1];
    let file_path = &args[2];

    println!("Searching for {query}");
    println!("In file {file_path}");`;
export const CMD_TEST = '### cargo run -- test sample.txt';
export const TEST_OUT = `Searching for test
In file sample.txt`;
export const USE_FS = `use std::env;
use std::fs;`;
export const READ_LINES = `    let contents = fs::read_to_string(file_path)
        .expect("Should have been able to read the file");

    println!("With text:\\n{contents}");`;
export const CMD_THE = '### cargo run -- the poem.txt';
export const THE_OUT = `Searching for the
In file poem.txt
With text:
I'm nobody! Who are you?
Are you nobody, too?
Then there's a pair of us - don't tell!
They'd banish us, you know.

How dreary to be somebody!
How public, like a frog
To tell your name the livelong day
To an admiring bog!`;
export const MAIN_FULL = `fn main() {
    let args: Vec<String> = env::args().collect();

    let query = &args[1];
    let file_path = &args[2];

    println!("Searching for {query}");
    println!("In file {file_path}");

    let contents = fs::read_to_string(file_path)
        .expect("Should have been able to read the file");

    println!("With text:\\n{contents}");
}`;

// ---------------------------------------------------------------- S3 (read_file: missing.txt and src)
export const CMD_MISSING_Q = '### cargo run -q -- the missing.txt';
export const CMD_SRC_Q = '### cargo run -q -- the src';
export const MISS_PANIC = 'Should have been able to read the file: Os { code: 2, kind: NotFound, message: "No such file or directory" }';
export const DIR_PANIC = 'Should have been able to read the file: Os { code: 21, kind: IsADirectory, message: "Is a directory" }';

// ---------------------------------------------------------------- S4 (parse_config, config_struct, config_move, config_new)
export const QUERY_LINE = `    let query = &args[1];`;
export const PATH_LINE = `    let file_path = &args[2];`;
export const PARSE_FN = `fn parse_config(args: &[String]) -> (&str, &str) {
    let query = &args[1];
    let file_path = &args[2];

    (query, file_path)
}`;
export const PARSE_CALL = `    let (query, file_path) = parse_config(&args);`;
export const PC_MAIN = `fn main() {
    let args: Vec<String> = env::args().collect();

    let (query, file_path) = parse_config(&args);

    println!("Searching for {query}");
    println!("In file {file_path}");`;
export const CMD_THE_Q = '### cargo run -q -- the poem.txt';
export const THE_OUT4 = `Searching for the
In file poem.txt
With text:
I'm nobody! Who are you?`;
export const STRUCT = `struct Config {
    query: String,
    file_path: String,
}`;
export const CONFIG_MAIN = `    let config = parse_config(&args);

    println!("Searching for {}", config.query);
    println!("In file {}", config.file_path);`;
export const E0508 = `error[E0508]: cannot move out of type \`[String]\`, a non-copy slice
  --> src/main.rs:24:17
   |
24 |     let query = args[1];
   |                 ^^^^^^^`;
export const CLONES = `    let query = args[1].clone();
    let file_path = args[2].clone();`;
export const IMPL_NEW = `impl Config {
    fn new(args: &[String]) -> Config {
        let query = args[1].clone();
        let file_path = args[2].clone();

        Config { query, file_path }
    }
}`;
export const NEW_CALL = `    let config = Config::new(&args);`;

// ---------------------------------------------------------------- S5 (config_new, length_check, build, build_old_main)
export const CMD_RUN = '### cargo run';
export const OOB = `index out of bounds: the len is 1 but the index is 1`;
export const PANIC_HEAD = `thread 'main' (45050861) panicked at src/main.rs:25:21:`;
export const PANIC3 = `thread 'main' (45050861) panicked at src/main.rs:25:21:
index out of bounds: the len is 1 but the index is 1
note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace`;
export const CLONE1 = `        let query = args[1].clone();`;
export const LEN_FN = `    fn new(args: &[String]) -> Config {
        if args.len() < 3 {
            panic!("not enough arguments");
        }

        let query = args[1].clone();
        let file_path = args[2].clone();

        Config { query, file_path }
    }`;
export const LEN_PANIC = `thread 'main' (45050861) panicked at src/main.rs:26:13:
not enough arguments
note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace`;
export const BUILD_FN = `    fn build(args: &[String]) -> Result<Config, &'static str> {
        if args.len() < 3 {
            return Err("not enough arguments");
        }

        let query = args[1].clone();
        let file_path = args[2].clone();

        Ok(Config { query, file_path })
    }`;
export const E0599 = `error[E0599]: no associated function or constant named \`new\` found for struct \`Config\` in the current scope
  --> src/main.rs:7:26
   |
 7 |     let config = Config::new(&args);
   |                          ^^^ associated function or constant not found in \`Config\``;
export const BUILD_MAIN = `    let config = Config::build(&args).unwrap_or_else(|err| {
        println!("Problem parsing arguments: {err}");
        process::exit(1);
    });`;
export const PROBLEM = 'Problem parsing arguments: not enough arguments';

// ---------------------------------------------------------------- S6 (build, run_fn, run_ignored, run_handled)
export const RUN_HEAD = `fn run(config: Config) {`;
export const BLOCK = `    let contents = fs::read_to_string(config.file_path)
        .expect("Should have been able to read the file");

    println!("With text:\\n{contents}");`;
export const MAIN_REST = `    println!("Searching for {}", config.query);
    println!("In file {}", config.file_path);

    run(config);
}`;
export const RUN_V1 = `fn run(config: Config) {
    let contents = fs::read_to_string(config.file_path)
        .expect("Should have been able to read the file");

    println!("With text:\\n{contents}");
}`;
export const RUN_V2 = `fn run(config: Config) -> Result<(), Box<dyn Error>> {
    let contents = fs::read_to_string(config.file_path)?;

    println!("With text:\\n{contents}");

    Ok(())
}`;
export const USE_ERROR = `use std::error::Error;`;
export const RUN_CALL = `    run(config);`;
export const CMD_MISSING = '### target/debug/minigrep the missing.txt';
export const CMD_SRC = '### target/debug/minigrep the src';
export const MISS_TWO = `Searching for the
In file missing.txt`;
export const UNUSED = `warning: unused \`Result\` that must be used
  --> src/main.rs:17:5
   |
17 |     run(config);
   |     ^^^^^^^^^^^
   |
   = note: this \`Result\` may be an \`Err\` variant, which should be handled`;
export const IF_LET = `    if let Err(e) = run(config) {
        println!("Application error: {e}");
        process::exit(1);
    }`;
export const MISS_HANDLED = `Searching for the
In file missing.txt
Application error: No such file or directory (os error 2)`;
export const DIR_HANDLED = `Searching for the
In file src
Application error: Is a directory (os error 21)`;

// ---------------------------------------------------------------- S7 (library_split)
export const LIB = `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    unimplemented!();
}`;
export const USE_SEARCH = `use minigrep::search;`;
export const RUN_FINAL = `fn run(config: Config) -> Result<(), Box<dyn Error>> {
    let contents = fs::read_to_string(config.file_path)?;

    for line in search(&config.query, &contents) {
        println!("{line}");
    }

    Ok(())
}`;
export const CMD_FROG = '### target/debug/minigrep frog poem.txt';
export const NOT_IMPL = `thread 'main' (45050861) panicked at src/lib.rs:2:5:
not implemented
note: run with \`RUST_BACKTRACE=1\` environment variable to display a backtrace`;
export const MAIN_FINAL = `fn main() {
    let args: Vec<String> = env::args().collect();

    let config = Config::build(&args).unwrap_or_else(|err| {
        println!("Problem parsing arguments: {err}");
        process::exit(1);
    });

    if let Err(e) = run(config) {
        println!("Application error: {e}");
        process::exit(1);
    }
}`;

// the command line planned in S0101 (from the outline; it names no real file)
export const CMD_WANT = '$ cargo run -- searchstring example-filename.txt';

// Commands are stored as the check files print them ("### cargo run ..."); cmd() gives the bare command.
export const cmd = (s: string) => s.replace(/^(###|\$) /, '');

// Made-up or reworded text. Cards cut by line are verbatim and tagged "shortened" on screen.
export const ILLUS: Record<string, string> = {};
