// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs, rustc/cargo 1.98.1,
// trpl 0.3.0) and ../check (two small programs of this video's own and the macro pair, compiled and run with tokio 1.54.2).
// Recorded runs (*_R) keep their "[ 0.3 s] " stamps; parse() splits them. Made-up or trimmed text is in ILLUS.
// part1/check/two_moves.rs
export const TWO_MOVES = `async fn two_moves() {
    println!("my first move");
    their_reply().await;
    println!("my second move");
    their_reply().await;
    println!("my third move");
}`;
// check/cases/p1_title.rs
export const PT = `async fn page_title(url: &str) -> Option<String> {
    let response = trpl::get(url).await;
    let response_text = response.text().await;
    Html::parse(&response_text)
        .select_first("title")
        .map(|title| title.inner_html())
}`;
// part1/check/page_title_short.rs
export const PT_SHORT = `async fn page_title(url: &str) -> Option<String> {
    let text = trpl::get(url).await.text().await;
    Html::parse(&text)
        .select_first("title")
        .map(|title| title.inner_html())
}`;
// check/cases/p1_title_desugared.rs
export const PT_LONG = `fn page_title(url: &str) -> impl Future<Output = Option<String>> {
    async move {
        let text = trpl::get(url).await.text().await;
        Html::parse(&text)
            .select_first("title")
            .map(|title| title.inner_html())
    }
}`;
// check/cases/p1_title_chained.rs
export const CHAIN = `let response_text = trpl::get(url).await.text().await;`;
// check/cases/p1_lazy.rs
export const LAZY = `async fn greet() {
    println!("hello from the future");
}

fn main() {
    trpl::block_on(async {
        println!("before");
        greet();
        println!("after");
    });
}`;
// check/cases/p1_lazy_await.rs
export const LAZY_AWAIT_LINE = `greet().await;`;
// check/expected/p1_lazy.txt
export const W_LAZY = `warning: unused implementer of \`Future\` that must be used
 --> src/main.rs:8:9
  |
8 |         greet();
  |         ^^^^^^^
  |
  = note: futures do nothing unless you \`.await\` or poll them`;
// check/cases/p1_async_main.rs
export const ASYNC_MAIN = `async fn main() {
    let args: Vec<String> = std::env::args().collect();
    let url = &args[1];
    match page_title(url).await {
        Some(title) => println!("The title for {url} was {title}"),
        None => println!("{url} had no title"),
    }
}`;
// check/expected/p1_async_main.txt
export const E0752 = `error[E0752]: \`main\` function is not allowed to be \`async\`
 --> src/main.rs:3:1
  |
3 | async fn main() {
  | ^^^^^^^^^^^^^^^ \`main\` function is not allowed to be \`async\``;
// check/cases/p1_title.rs
export const MAIN = `fn main() {
    let args: Vec<String> = std::env::args().collect();
    trpl::block_on(async {
        let url = &args[1];
        match page_title(url).await {
            Some(title) => println!("The title for {url} was {title}"),
            None => println!("{url} had no title"),
        }
    })
}`;
// part1/check/tokio_main.rs
export const TOKIO_MAIN = `#[tokio::main]
async fn main() {
    println!("hello");
}`;
// part1/check/tokio_main_by_hand.rs
export const TOKIO_HAND = `fn main() {
    tokio::runtime::Builder::new_multi_thread()
        .enable_all()
        .build()
        .unwrap()
        .block_on(async {
            println!("hello");
        })
}`;
// check/cases/p1_two_in_turn.rs
export const IN_TURN = `let first = page_title(&args[1]).await;
let second = page_title(&args[2]).await;`;
// check/cases/p1_two_saved_first.rs
export const SAVED = `let fut_1 = page_title(&args[1]);
let fut_2 = page_title(&args[2]);
let first = fut_1.await;
let second = fut_2.await;`;
// check/cases/p1_two_joined.rs
export const JOINED = `let (first, second) =
    trpl::join(page_title(&args[1]), page_title(&args[2])).await;`;
// check/cases/p1_race.rs
export const SEL_FUTS = `let title_fut_1 = page_title(&args[1]);
let title_fut_2 = page_title(&args[2]);`;
// check/cases/p1_race.rs
export const SEL = `let (url, maybe_title) =
    match trpl::select(title_fut_1, title_fut_2).await {
        Either::Left(left) => left,
        Either::Right(right) => right,
    };`;
// check/cases/p1_race.rs
export const PT_PAIR = `async fn page_title(url: &str) -> (&str, Option<String>) {`;
// check/cases/p1_loser_dropped.rs
export const LOSER = `let quick = async {
    trpl::sleep(Duration::from_millis(100)).await;
    println!("quick: done");
};
let slow = async {
    println!("slow: started");
    trpl::sleep(Duration::from_millis(500)).await;
    println!("slow: done");
};
trpl::select(quick, slow).await;
trpl::sleep(Duration::from_secs(1)).await;
println!("a second later");`;
// check/expected/p1_title.txt
export const HALL_R = ["[ 0.2 s] The title for http://127.0.0.1:8017/hall was The hall"];
// check/expected/p1_lazy.txt
export const LAZY_R = ["[ 0.0 s] before", "[ 0.0 s] after"];
// check/expected/p1_lazy_await.txt
export const LAZY_AWAIT_R = ["[ 0.0 s] before", "[ 0.0 s] hello from the future", "[ 0.0 s] after"];
// check/expected/p1_race.txt
export const RACE1_R = ["[ 0.3 s] http://127.0.0.1:8017/openings returned first", "[ 0.3 s] Its page title was: 'Chess openings'"];
// check/expected/p1_race.txt
export const RACE2_R = ["[ 0.3 s] http://127.0.0.1:8017/openings returned first", "[ 0.3 s] Its page title was: 'Chess openings'"];
// check/expected/p1_race.txt
export const BLANK_R = ["[ 0.1 s] http://127.0.0.1:8017/blank returned first", "[ 0.1 s] It had no title."];
// check/expected/p1_loser_dropped.txt
export const LOSER_R = ["[ 0.0 s] slow: started", "[ 0.1 s] quick: done", "[ 1.1 s] a second later"];
// check/expected/p1_two_in_turn.txt
export const TURN_R = ["[ 2.0 s] Some(\"Chess endgames\") Some(\"Chess endgames\")", "[ 2.0 s] 2.0 seconds"];
// check/expected/p1_two_saved_first.txt
export const SAVED_R = ["[ 2.0 s] Some(\"Chess endgames\") Some(\"Chess endgames\")", "[ 2.0 s] 2.0 seconds"];
// check/expected/p1_two_joined.txt
export const JOIN_R = ["[ 1.0 s] Some(\"Chess endgames\") Some(\"Chess endgames\")", "[ 1.0 s] 1.0 seconds"];
/** "[ 0.3 s] text" to {time: '0.3', t: 'text'}. */
export const parse = (run: string[]) => run.map(l => { const m = /^\[ *([\d.]+) s\] (.*)$/.exec(l)!; return {time: m[1], t: m[2]}; });
export const HALL_CMD = 'cargo run -- http://127.0.0.1:8017/hall';
export const HELLO_NEW = 'cargo new hello-async', HELLO_ADD = 'cargo add trpl';
export const SLOW_DONE = 'slow: done';
export const PREFIX_FORM = 'await (await get(url)).text()';
export const EITHER = `enum Either<A, B> {
    Left(A),
    Right(B),
}`;
export const TITLE_ENUM = `enum PageTitleFuture<'a> {
    Initial        { url: &'a str },
    GetAwaitPoint  { url: &'a str },
    TextAwaitPoint { response: trpl::Response },
}`;
/** Not checked line by line by verify-code.mjs, and why. */
export const ILLUS: Record<string, string> = {
  HALL_CMD: 'the command behind the recorded run "### run http://127.0.0.1:8017/hall" (p1_title)',
  HELLO_NEW: "the source's command, only typed", HELLO_ADD: "the source's command, only typed",
  SLOW_DONE: "the string in p1_loser_dropped's code that is never printed",
  PREFIX_FORM: 'not Rust, tagged so on screen',
  EITHER: 'the enum of the futures crate without its comments and attributes; tagged "simplified"',
  TITLE_ENUM: 'a picture of the state machine, columns aligned; tagged "a simplified picture"',
};
