// Every listing, compiler message and output on screen, copied from ../../check/cases and ../../check/expected
// (rustc/cargo 1.98.1). tools/verify-code.mjs checks each one; ILLUS lists what isn't a real file or message.
export const DANGLING = `fn main() {
    let r;

    {
        let x = 5;
        r = &x;
    }

    println!("r: {r}");
}`;
export const VALID = `fn main() {
    let x = 5;

    let r = &x;

    println!("r: {r}");
}`;
export const E_DANGLING = `error[E0597]: \`x\` does not live long enough
 --> src/main.rs:6:13
  |
5 |         let x = 5;
  |             - binding \`x\` declared here
6 |         r = &x;
  |             ^^ borrowed value does not live long enough
7 |     }
  |     - \`x\` dropped here while still borrowed
8 |
9 |     println!("r: {r}");
  |                   - borrow later used here`;
export const LET_R = `let r;`;
export const E_UNINIT = `error[E0381]: used binding \`r\` isn't initialized`;
export const O_VALID = `r: 5`;

export const LONGEST_BARE = `fn longest(x: &str, y: &str) -> &str {
    if x.len() > y.len() { x } else { y }
}`;
// up to its "= help" line; the long line is soft-wrapped on screen
export const E_BARE = `error[E0106]: missing lifetime specifier
 --> src/main.rs:9:33
  |
9 | fn longest(x: &str, y: &str) -> &str {
  |               ----     ----     ^ expected named lifetime parameter
  |
  = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from \`x\` or \`y\``;

export const REFS = `&i32        // a reference
&'a i32     // a reference with an explicit lifetime
&'a mut i32 // a mutable reference with an explicit lifetime`;

export const LONGEST = `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}`;
export const O_ABCD = `The longest string is abcd`;
export const LONGEST_SIG = `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {`;
export const LONGEST_BODY = `    if x.len() > y.len() { x } else { y }`;
export const CALL_OK = `        let result = longest(string1.as_str(), string2.as_str());`;

export const INNER = `fn main() {
    let string1 = String::from("long string is long");

    {
        let string2 = String::from("xyz");
        let result = longest(string1.as_str(), string2.as_str());
        println!("The longest string is {result}");
    }
}`;
export const O_LONG = `The longest string is long string is long`;
export const OUTER = `fn main() {
    let string1 = String::from("long string is long");
    let result;
    {
        let string2 = String::from("xyz");
        result = longest(string1.as_str(), string2.as_str());
    }
    println!("The longest string is {result}");
}`;
export const E_OUTER = `error[E0597]: \`string2\` does not live long enough
 --> src/main.rs:6:44
  |
5 |         let string2 = String::from("xyz");
  |             ------- binding \`string2\` declared here
6 |         result = longest(string1.as_str(), string2.as_str());
  |                                            ^^^^^^^ borrowed value does not live long enough
7 |     }
  |     - \`string2\` dropped here while still borrowed
8 |     println!("The longest string is {result}");
  |                                      ------ borrow later used here`;

export const FIRST_PARAM = `fn longest<'a>(x: &'a str, y: &str) -> &'a str {
    x
}`;
export const LOCAL_REF = `fn longest<'a>(x: &str, y: &str) -> &'a str {
    let result = String::from("really long string");
    result.as_str()
}`;
export const E_LOCAL = `error[E0515]: cannot return value referencing local variable \`result\`
  --> src/main.rs:11:5
   |
11 |     result.as_str()
   |     ------^^^^^^^^^
   |     |
   |     returns a value referencing data owned by the current function
   |     \`result\` is borrowed here`;
export const OWNED = `fn longest(_x: &str, _y: &str) -> String {
    let result = String::from("really long string");
    result
}`;

export const EXCERPT = `struct ImportantExcerpt<'a> {
    part: &'a str,
}`;
export const EXCERPT_USE = `    let i = ImportantExcerpt {
        part: first_sentence,
    };`;
export const E_NOVEL = `error[E0597]: \`novel\` does not live long enough`;

export const FW0 = `fn first_word(s: &str) -> &str {`;
export const FW1 = `fn first_word<'a>(s: &'a str) -> &str {`;
export const FW2 = `fn first_word<'a>(s: &'a str) -> &'a str {`;
export const RULE_ONE = `fn longest<'a, 'b>(x: &'a str, y: &'b str) -> &str {`;
export const LONGEST_BARE_SIG = `fn longest(x: &str, y: &str) -> &str {`;
export const E_MISSING = `error[E0106]: missing lifetime specifier`;

export const LEVEL = `impl<'a> ImportantExcerpt<'a> {
    fn level(&self) -> i32 {
        3
    }
}`;
export const E_IMPL = `error[E0726]: implicit elided lifetime not allowed here`;
export const ANNOUNCE = `fn announce_and_return_part(&self, announcement: &str) -> &str {
    println!("Attention please: {announcement}");
    self.part
}`;
export const O_ATT = `Attention please: a reading`;
export const O_ISH = `Call me Ishmael`;

export const STATIC = `let s: &'static str = "I have a static lifetime.";`;
export const H_STATIC = `help: consider using the \`'static\` lifetime, but this is uncommon unless you're returning a borrowed value from a \`const\` or a \`static\``;
export const H_OWNED = `help: instead, you are more likely to want to return an owned value`;
export const MAKE = `fn make_text() -> &str {
    let text = String::from("made in here");
    &text
}`;

export const ALL3 = `fn longest_with_an_announcement<'a, T>(
    x: &'a str,
    y: &'a str,
    ann: T,
) -> &'a str
where
    T: Display,
{
    println!("Announcement! {ann}");
    if x.len() > y.len() { x } else { y }
}`;
export const O_ALL3 = [`Announcement! 3`, `The longest string is abcd`];

// ../../part3/check: this video's own snippets, compiled with rustc (check/run.sh)
export const SIG3 = [`fn trim_end<'a>(s: &'a str) -> &'a str {`, `fn after_colon<'a>(line: &'a str) -> &'a str {`, `fn last_line<'a>(text: &'a str) -> &'a str {`];
export const SIG3A = SIG3[0], SIG3B = SIG3[1], SIG3C = SIG3[2];
export const BAD_CALL = `let result = longest(string1.as_str(), 5);`;
export const GOOD_CALL = `let result = longest(string1.as_str(), string2);`;

export const ILLUS: Record<string, string> = {
  SIG3: 'a list of SIG3A to SIG3C, which are checked one by one',
};
