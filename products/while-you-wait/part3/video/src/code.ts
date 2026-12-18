// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs, rustc/cargo 1.98.1,
// trpl 0.3.0). Blank lines inside listings are dropped and listings are dedented; nothing else is changed.
// Recorded runs (*_R) keep their "[ 0.3 s] " stamps (and "stderr: " prefixes); parse() splits them. Made-up or trimmed text is in ILLUS.
// check/cases/p3_join_all_box.rs 42-45
export const VEC_BOX = `let futures: Vec<Box<dyn Future<Output = ()>>> =
    vec![Box::new(tx1_fut), Box::new(rx_fut), Box::new(tx_fut)];
trpl::join_all(futures).await;`;
// check/expected/p3_join_all_box.txt 2-12
export const JOIN_ALL_ERR = `error[E0277]: \`dyn Future<Output = ()>\` cannot be unpinned
   --> src/main.rs:45:24
    |
 45 |         trpl::join_all(futures).await;
    |         -------------- ^^^^^^^ the trait \`Unpin\` is not implemented for \`dyn Future<Output = ()>\`
    |         |
    |         required by a bound introduced by this call
    |
    = note: consider using the \`pin!\` macro
            consider using \`Box::pin\` if you need to access the pinned value outside of the current scope
    = note: required for \`Box<dyn Future<Output = ()>>\` to implement \`Future\``;
// check/cases/p3_poll_by_hand.rs 4-19
export const COUNTDOWN = `struct Countdown(u32);
impl Future for Countdown {
    type Output = &'static str;
    fn poll(mut self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output> {
        if self.0 == 0 {
            Poll::Ready("go")
        } else {
            self.0 -= 1;
            cx.waker().wake_by_ref();
            Poll::Pending
        }
    }
}`;
// check/cases/p3_poll_again.rs 5-8
export const POLL_AGAIN = `let mut fut = pin!(async { 42 });
let mut cx = Context::from_waker(Waker::noop());
println!("{:?}", fut.as_mut().poll(&mut cx));
println!("{:?}", fut.as_mut().poll(&mut cx));`;
// check/cases/p3_no_wake.rs 4-23
export const FORGETFUL = `struct Forgetful(u32);
impl Future for Forgetful {
    type Output = ();
    fn poll(mut self: Pin<&mut Self>, _cx: &mut Context<'_>) -> Poll<()> {
        println!("polled");
        if self.0 == 0 {
            Poll::Ready(())
        } else {
            self.0 -= 1;
            Poll::Pending // and nobody is asked to wake us
        }
    }
}
fn main() {
    trpl::block_on(Forgetful(1));
    println!("never printed");
}`;
// check/cases/p3_vec_mixed.rs 2-4
export const VEC_MIXED = `let a = async { println!("a") };
let b = async { println!("b") };
let futures = vec![a, b];`;
// check/expected/p3_vec_mixed.txt 2-2
export const E0308_HEAD = `error[E0308]: mismatched types`;
// check/expected/p3_vec_mixed.txt 14-14
export const E0308_NOTE = `  = note: no two async blocks, even if identical, have the same type`;
// check/cases/p3_box_moves.rs 4-8
export const BOX_MOVES = `let b1: Pin<Box<String>> = Box::pin(String::from("data"));
let before = &*b1 as *const String;
let b2 = b1; // the box moves
let after = &*b2 as *const String;
println!("the data moved: {}", before != after);`;
// check/cases/p3_pin_string.rs 4-7
export const PIN_STRING = `let mut text = String::from("hello");
let mut pinned = Pin::new(&mut text);
let old = std::mem::replace(&mut *pinned, String::from("goodbye"));
println!("{old} -> {pinned}");`;
// check/cases/p3_move_after_pin.rs 8-9
export const MOVE_AFTER_PIN = `let mut fut = pin!(number(1));
let moved = std::mem::replace(&mut *fut, number(2));`;
// check/expected/p3_move_after_pin.txt 12-16
export const E0596 = `error[E0596]: cannot borrow data in dereference of \`Pin<&mut impl Future<Output = u8>>\` as mutable
 --> src/main.rs:9:35
  |
9 |     let moved = std::mem::replace(&mut *fut, number(2));
  |                                   ^^^^^^^^^ cannot borrow as mutable`;
// check/cases/p3_join_all_box.rs 42-43
export const VEC_BOX_DECL = `let futures: Vec<Box<dyn Future<Output = ()>>> =
    vec![Box::new(tx1_fut), Box::new(rx_fut), Box::new(tx_fut)];`;
// check/cases/p3_join_all_pin.rs 45-46
export const VEC_PIN_DECL = `let futures: Vec<Pin<&mut dyn Future<Output = ()>>> =
    vec![tx1_fut, rx_fut, tx_fut];`;
// check/cases/p3_join_all_boxpin.rs 43-43
export const VEC_BOXPIN = `vec![Box::pin(tx1_fut), Box::pin(rx_fut), Box::pin(tx_fut)];`;
// check/cases/p3_join_all_box.rs 45-45
export const JOIN_ALL_LINE = `trpl::join_all(futures).await;`;
// check/cases/p3_stream_bare.rs 3-9
export const STREAM = `let values = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let iter = values.iter().map(|n| n * 2);
let mut stream = trpl::stream_from_iter(iter);
while let Some(value) = stream.next().await {
    println!("The value was: {value}");
}`;
// check/cases/p3_stream.rs 1-1
export const STREAM_USE = `use trpl::StreamExt;`;
// check/expected/p3_stream_bare.txt 2-6
export const E0599_A = `error[E0599]: no method named \`next\` found for struct \`tokio_stream::iter::Iter<I>\` in the current scope
 --> src/main.rs:7:40
  |
7 |         while let Some(value) = stream.next().await {
  |                                        ^^^^`;
// check/expected/p3_stream_bare.txt 11-11
export const E0599_HELP = `help: the following traits which provide \`next\` are implemented but not in scope; perhaps you want to import one of them`;
// check/expected/p3_stream_bare.txt 15-15
export const E0599_USE = `1 + use trpl::StreamExt;`;
// check/cases/p3_stream_filter.rs 9-9
export const FILTER_LINE = `let mut filtered = stream.filter(|n| n % 3 == 0);`;
// check/cases/p3_stream_impl.rs 5-21
export const UPTO = `struct UpTo(u32, u32);
impl Stream for UpTo {
    type Item = u32;
    fn poll_next(
        mut self: Pin<&mut Self>,
        _cx: &mut Context<'_>,
    ) -> Poll<Option<u32>> {
        if self.0 == self.1 {
            Poll::Ready(None)
        } else {
            self.0 += 1;
            Poll::Ready(Some(self.0))
        }
    }
}`;
// check/cases/p3_stream_impl.rs 25-26
export const UPTO_MAIN = `let mut stream = UpTo(0, 6).filter(|n| n % 2 == 0);
while let Some(n) = stream.next().await {`;
// check/cases/p3_threads_and_async.rs 4-17
export const THREADS_ASYNC = `let (tx, mut rx) = trpl::channel();
thread::spawn(move || {
    for i in 1..=10 {
        tx.send(i).unwrap();
        thread::sleep(Duration::from_secs(1));
    }
});
trpl::block_on(async {
    while let Some(message) = rx.recv().await {
        println!("{message}");
    }
});`;
// check/expected/p3_poll_by_hand.txt
export const POLL_HAND_R = ["[ 0.0 s] Pending","[ 0.0 s] Pending","[ 0.0 s] Ready(\"go\")","[ 0.0 s] awaited: go"];
// check/expected/p3_poll_again.txt
export const POLL_AGAIN_R = ["[ 0.0 s] Ready(42)","stderr: thread 'main' (TID) panicked at src/main.rs:5:24:","stderr: `async fn` resumed after completion","stderr: note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace"];
// check/expected/p3_no_wake.txt
export const NO_WAKE_R = ["[ 0.0 s] polled"];
// check/expected/p3_box_moves.txt
export const BOX_MOVES_R = ["[ 0.0 s] the data moved: false"];
// check/expected/p3_pin_string.txt
export const PIN_STRING_R = ["[ 0.0 s] hello -> goodbye"];
// check/expected/p3_join_all_pin.txt
export const JOIN_PIN_R = ["[ 0.0 s] received 'hi'","[ 0.0 s] received 'more'","[ 0.5 s] received 'from'","[ 1.0 s] received 'the'","[ 1.5 s] received 'messages'","[ 1.5 s] received 'future'","[ 3.0 s] received 'for'","[ 4.5 s] received 'you'"];
// check/expected/p3_stream.txt
export const STREAM_R = ["[ 0.0 s] The value was: 2","[ 0.0 s] The value was: 4","[ 0.0 s] The value was: 6","[ 0.0 s] The value was: 8","[ 0.0 s] The value was: 10","[ 0.0 s] The value was: 12","[ 0.0 s] The value was: 14","[ 0.0 s] The value was: 16","[ 0.0 s] The value was: 18","[ 0.0 s] The value was: 20"];
// check/expected/p3_stream_filter.txt
export const FILTER_R = ["[ 0.0 s] The value was: 6","[ 0.0 s] The value was: 12","[ 0.0 s] The value was: 18"];
// check/expected/p3_stream_impl.txt
export const UPTO_R = ["[ 0.0 s] 2","[ 0.0 s] 4","[ 0.0 s] 6"];
// check/expected/p3_threads_and_async.txt
export const THREADS_R = ["[ 0.0 s] 1","[ 1.0 s] 2","[ 2.0 s] 3","[ 3.0 s] 4","[ 4.0 s] 5","[ 5.0 s] 6","[ 6.0 s] 7","[ 7.0 s] 8","[ 8.0 s] 9","[ 9.0 s] 10"];
/** "[ 0.3 s] text" to {time: '0.3', t: 'text'}; "stderr: text" keeps the time of the line before. */
export const parse = (run: string[]) => { let last = '0.0'; return run.map(l => { const m = /^\[ *([\d.]+) s\] (.*)$/.exec(l); if (m) { last = m[1]; return {time: m[1], t: m[2]}; } return {time: last, t: l.replace(/^stderr: /, '')}; }); };
export const text = (run: string[]) => parse(run).map(l => l.t);

// ------------------------------------------------------------------ illustrations (tagged on screen)
export const TRAIT = `trait Future {
    type Output;
    fn poll(self: Pin<&mut Self>, cx: &mut Context<'_>) -> Poll<Self::Output>;
}`;
export const POLL_ENUM = `enum Poll<T> {
    Ready(T),
    Pending,
}`;
export const AWAIT_LINE = `let value = fut.await;`;
export const BUSY_LOOP = `loop {
    match fut.poll() {
        Ready(value) => break value,
        Pending => {}
    }
}`;
export const SELF_REF = `async {
    let data = [0, 1];
    let last = &data[1];
    something().await;
    *last
}`;
export const FOLDED_BOX = `let tx1_fut = async move { … };
let rx_fut = async { … };
let tx_fut = async move { … };`;
export const FOLDED_PIN = `let tx1_fut = pin!(async move { … });
let rx_fut = pin!(async { … });
let tx_fut = pin!(async move { … });`;
export const SIG_ITER = `Iterator::next -> Option<Item>`;
export const SIG_FUT = `Future::poll -> Poll<Output>`;
export const SIG_STREAM = `Stream::poll_next -> Poll<Option<Item>>`;
export const CX_LINE = `cx: &mut Context<'_>`;

/** Not checked line by line by verify-code.mjs, and why. */
export const ILLUS: Record<string, string> = {
  TRAIT: "std's Future trait without its attributes and doc comments; tagged \"simplified\"",
  POLL_ENUM: "std's Poll enum without its attributes and doc comments; tagged \"simplified\"",
  AWAIT_LINE: 'a line of code to stand for any await; tagged "for example"',
  BUSY_LOOP: 'the outline\'s simplified picture of await as a loop (S1.5; p3_busy_loop is the real measurement); tagged "simplified"',
  SELF_REF: 'the outline\'s self-referential block (p3_self_ref checks a real one); tagged "for example"',
  FOLDED_BOX: 'p3_join_all_box\'s three async blocks with their bodies folded; tagged "bodies folded"',
  FOLDED_PIN: 'p3_join_all_pin\'s three async blocks with their bodies folded; tagged "bodies folded"',
  SIG_ITER: 'a signature in short, not Rust; tagged "in short"',
  SIG_FUT: 'a signature in short, not Rust; tagged "in short"',
  SIG_STREAM: 'a signature in short, not Rust; tagged "in short"',
  CX_LINE: 'a piece of TRAIT',
};
