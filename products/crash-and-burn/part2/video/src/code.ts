// Every listing and output on screen, copied from ../../check (chapter cases, rustc/cargo 1.98.1)
// and ../check (this video's extra snippets). Nothing here is typed by hand from memory.
export const ENOENT = 'Os { code: 2, kind: NotFound, message: "No such file or directory" }';

export const SIG = 'fn read_username_from_file() -> Result<String, io::Error> {';

// check/cases/propagate_match: the function
export const MATCH_FN = `fn read_username_from_file() -> Result<String, io::Error> {
    let username_file_result = File::open("hello.txt");

    let mut username_file = match username_file_result {
        Ok(file) => file,
        Err(e) => return Err(e),
    };

    let mut username = String::new();

    match username_file.read_to_string(&mut username) {
        Ok(_) => Ok(username),
        Err(e) => Err(e),
    }
}`;

// check/cases/propagate_q
export const Q_FN = `fn read_username_from_file() -> Result<String, io::Error> {
    let mut username_file = File::open("hello.txt")?;
    let mut username = String::new();
    username_file.read_to_string(&mut username)?;
    Ok(username)
}`;

// check/cases/our_error
export const OUR_ENUM = `#[derive(Debug)]
enum OurError {
    Io(io::Error),
}

impl From<io::Error> for OurError {
    fn from(e: io::Error) -> Self {
        OurError::Io(e)
    }
}`;
export const OUR_FN = `fn read_username_from_file() -> Result<String, OurError> {
    let mut username_file = File::open("hello.txt")?;
    let mut username = String::new();
    username_file.read_to_string(&mut username)?;
    Ok(username)
}`;
export const OUR_OUT = `Err(Io(${ENOENT}))`;

// check/cases/propagate_chain (body) and propagate_fs
export const CHAIN_BODY = `let mut username = String::new();

File::open("hello.txt")?.read_to_string(&mut username)?;

Ok(username)`;
export const FS_FN = `fn read_username_from_file() -> Result<String, io::Error> {
    fs::read_to_string("hello.txt")
}`;
export const MISSING_OUT = `Err(${ENOENT})`;

// check/cases/q_in_main
export const Q_MAIN = `use std::fs::File;

fn main() {
    let greeting_file = File::open("hello.txt")?;
}`;
// check/expected/q_in_main.txt, the error proper. The header line is soft-wrapped after `Option`, as a
// terminal of about 100 columns would show it (the text is unchanged).
export const E0277_HEAD = 'error[E0277]: the `?` operator can only be used in a function that returns `Result` or `Option`';
export const E0277_HEAD2 = '(or another type that implements `FromResidual`)';
export const E0277 = `${E0277_HEAD}
 --> src/main.rs:4:48
  |
3 | fn main() {
  | --------- this function should return \`Result\` or \`Option\` to accept \`?\`
4 |     let greeting_file = File::open("hello.txt")?;
  |                                                ^ cannot use the \`?\` operator in a function that returns \`()\`
  |
help: consider adding return type
  |
3 ~ fn main() -> Result<(), Box<dyn std::error::Error>> {
4 |     let greeting_file = File::open("hello.txt")?;
5 +     Ok(())
  |`;

// part2/check/fix_return and fix_match
export const FIX_RETURN = `use std::fs::File;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let greeting_file = File::open("hello.txt")?;
    Ok(())
}`;
export const FIX_MATCH = `use std::fs::File;

fn main() {
    match File::open("hello.txt") {
        Ok(_file) => println!("opened"),
        Err(e) => println!("couldn't open: {e}"),
    }
}`;

// check/cases/last_char
export const LAST_FN = `fn last_char_of_first_line(text: &str) -> Option<char> {
    text.lines().next()?.chars().last()
}`;

// check/cases/convert
export const CONVERT = `let r: Result<i32, String> = Err(String::from("bad"));
let o: Option<i32> = None;
println!("{:?}", r.ok());
println!("{:?}", o.ok_or("nothing"));
let r2: Result<i32, String> = Ok(7);
println!("{:?} {:?}", r2.ok(), Some(7).ok_or("nothing"));`;
export const CONVERT_OUT = ['None', 'Err("nothing")', 'Some(7) Ok(7)'];

// check/cases/main_result, and part2/check/main_two (the added line)
export const MAIN_RESULT = `use std::error::Error;
use std::fs::File;

fn main() -> Result<(), Box<dyn Error>> {
    let greeting_file = File::open("hello.txt")?;

    Ok(())
}`;
export const MAIN_TWO_LINE = '    let count: i32 = "42".parse()?;';

// check/cases/ip_parse
export const IP = `use std::net::IpAddr;

let home: IpAddr = "127.0.0.1"
    .parse()
    .expect("Hardcoded IP address should be valid");`;

// part2/check/cards_example, cards_test
export const CARD_EXAMPLE = `let n: i32 = "42".parse().unwrap();`;
export const CARD_PROTO = `let config = fs::read_to_string("config.toml")
    .expect("TODO: handle a missing config");`;
export const CARD_TEST = `#[test]
fn parses_a_byte() {
    let n: u8 = "300".parse().unwrap();
    assert!(n > 0);
}`;

// check/cases/guess_range (the check inside the loop)
export const RANGE = `let guess: i32 = match guess.trim().parse() {
    Ok(num) => num,
    Err(_) => continue,
};

if guess < 1 || guess > 100 {
    println!("The secret number will be between 1 and 100.");
    continue;
}`;
export const RANGE_INPUTS = ['abc', '0', '150', '-5', '42'];
export const RANGE_MSG = 'The secret number will be between 1 and 100.';

// check/cases/guess_type/src/guessing_game.rs
export const GUESS = `pub struct Guess {
    value: i32,
}

impl Guess {
    pub fn new(value: i32) -> Guess {
        if value < 1 || value > 100 {
            panic!(
                "Guess value must be between 1 and 100, got {value}.",
            );
        }

        Guess { value }
    }

    pub fn value(&self) -> i32 {
        self.value
    }
}`;
