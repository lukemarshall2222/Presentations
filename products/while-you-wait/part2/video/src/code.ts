// Every listing and output on screen, copied by script from ../../check (cases and recorded outputs, rustc/cargo 1.98.1,
// trpl 0.3.0). Recorded runs (*_R) keep their "[ 0.5 s] " stamps; parse() splits them. Folded or made-up text is in ILLUS.
// check/cases/p2_chan_linear.rs, lines 5-21
export const LINEAR = `let (tx, mut rx) = trpl::channel();

let vals = vec![
    String::from("hi"),
    String::from("from"),
    String::from("the"),
    String::from("future"),
];

for val in vals {
    tx.send(val).unwrap();
    trpl::sleep(Duration::from_millis(500)).await;
}

while let Some(value) = rx.recv().await {
    println!("received '{value}'");
}`;
// check/expected/p2_chan_linear.txt
export const LINEAR_R = ["[ 2.0 s] received 'hi'","[ 2.0 s] received 'from'","[ 2.0 s] received 'the'","[ 2.0 s] received 'future'"];
// check/cases/p2_spawn.rs, lines 5-15
export const SPAWN = `trpl::spawn_task(async {
    for i in 1..10 {
        println!("hi number {i} from the first task!");
        trpl::sleep(Duration::from_millis(500)).await;
    }
});

for i in 1..5 {
    println!("hi number {i} from the second task!");
    trpl::sleep(Duration::from_millis(500)).await;
}`;
// check/expected/p2_spawn.txt
export const SPAWN_R = ["[ 0.1 s] hi number 1 from the first task!","[ 0.1 s] hi number 1 from the second task!","[ 0.6 s] hi number 2 from the first task!","[ 0.6 s] hi number 2 from the second task!","[ 1.1 s] hi number 3 from the first task!","[ 1.1 s] hi number 3 from the second task!","[ 1.6 s] hi number 4 from the first task!","[ 1.6 s] hi number 4 from the second task!","[ 2.1 s] hi number 5 from the first task!"];
// check/cases/p2_spawn_handle.rs, lines 5-17
export const HANDLE = `let handle = trpl::spawn_task(async {
    for i in 1..10 {
        println!("hi number {i} from the first task!");
        trpl::sleep(Duration::from_millis(500)).await;
    }
});

for i in 1..5 {
    println!("hi number {i} from the second task!");
    trpl::sleep(Duration::from_millis(500)).await;
}

handle.await.unwrap();`;
// check/expected/p2_spawn_handle.txt
export const HANDLE_R = ["[ 0.0 s] hi number 1 from the first task!","[ 0.0 s] hi number 1 from the second task!","[ 0.5 s] hi number 2 from the first task!","[ 0.5 s] hi number 2 from the second task!","[ 1.0 s] hi number 3 from the first task!","[ 1.0 s] hi number 3 from the second task!","[ 1.5 s] hi number 4 from the first task!","[ 1.5 s] hi number 4 from the second task!","[ 2.0 s] hi number 5 from the first task!","[ 2.5 s] hi number 6 from the first task!","[ 3.0 s] hi number 7 from the first task!","[ 3.5 s] hi number 8 from the first task!","[ 4.0 s] hi number 9 from the first task!"];
// check/cases/p2_join.rs, lines 5-19
export const JOIN = `let fut1 = async {
    for i in 1..10 {
        println!("hi number {i} from the first task!");
        trpl::sleep(Duration::from_millis(500)).await;
    }
};

let fut2 = async {
    for i in 1..5 {
        println!("hi number {i} from the second task!");
        trpl::sleep(Duration::from_millis(500)).await;
    }
};

trpl::join(fut1, fut2).await;`;
// check/expected/p2_join.txt
export const JOIN_R = ["[ 0.0 s] hi number 1 from the first task!","[ 0.0 s] hi number 1 from the second task!","[ 0.5 s] hi number 2 from the first task!","[ 0.5 s] hi number 2 from the second task!","[ 1.0 s] hi number 3 from the first task!","[ 1.0 s] hi number 3 from the second task!","[ 1.5 s] hi number 4 from the first task!","[ 1.5 s] hi number 4 from the second task!","[ 2.0 s] hi number 5 from the first task!","[ 2.5 s] hi number 6 from the first task!","[ 3.0 s] hi number 7 from the first task!","[ 3.5 s] hi number 8 from the first task!","[ 4.0 s] hi number 9 from the first task!"];
// check/expected/p2_await_each.txt
export const EACH_R = ["[ 0.0 s] hi number 1 from the first task!","[ 0.5 s] hi number 2 from the first task!","[ 1.0 s] hi number 3 from the first task!","[ 1.5 s] hi number 4 from the first task!","[ 2.0 s] hi number 5 from the first task!","[ 2.5 s] hi number 6 from the first task!","[ 3.0 s] hi number 7 from the first task!","[ 3.5 s] hi number 8 from the first task!","[ 4.0 s] hi number 9 from the first task!","[ 4.5 s] hi number 1 from the second task!","[ 5.0 s] hi number 2 from the second task!","[ 5.5 s] hi number 3 from the second task!","[ 6.0 s] hi number 4 from the second task!"];
// check/cases/p2_chan_one.rs, lines 3-9
export const ONE = `let (tx, mut rx) = trpl::channel();

let val = String::from("hi");
tx.send(val).unwrap();

let received = rx.recv().await.unwrap();
println!("received '{received}'");`;
// check/expected/p2_chan_one.txt
export const ONE_R = ["[ 0.0 s] received 'hi'"];
// check/cases/p2_chan_linear.rs, lines 19-21
export const WHILE_LET = `while let Some(value) = rx.recv().await {
    println!("received '{value}'");
}`;
// check/expected/p2_chan_two.txt
export const TWO_R = ["[ 0.0 s] received 'hi'","[ 0.5 s] received 'from'","[ 1.0 s] received 'the'","[ 1.5 s] received 'future'"];
// check/expected/p2_chan_move.txt
export const MOVE_R = ["[ 0.0 s] received 'hi'","[ 0.5 s] received 'from'","[ 1.0 s] received 'the'","[ 1.5 s] received 'future'"];
// check/expected/p2_chan_multi.txt
export const MULTI_R = ["[ 0.0 s] received 'hi'","[ 0.0 s] received 'more'","[ 0.5 s] received 'from'","[ 1.0 s] received 'the'","[ 1.5 s] received 'messages'","[ 1.5 s] received 'future'","[ 3.0 s] received 'for'","[ 4.5 s] received 'you'"];
// check/cases/p2_starve.rs, lines 5-12
export const STARVE_A = `let a = async {
    println!("'a' started.");
    slow("a", 30);
    slow("a", 10);
    slow("a", 20);
    trpl::sleep(Duration::from_millis(50)).await;
    println!("'a' finished.");
};`;
// check/cases/p2_starve.rs, lines 14-22
export const STARVE_B = `let b = async {
    println!("'b' started.");
    slow("b", 75);
    slow("b", 10);
    slow("b", 15);
    slow("b", 350);
    trpl::sleep(Duration::from_millis(50)).await;
    println!("'b' finished.");
};`;
// check/cases/p2_starve.rs, lines 28-31
export const SLOW_FN = `fn slow(name: &str, ms: u64) {
    thread::sleep(Duration::from_millis(ms));
    println!("'{name}' ran for {ms}ms");
}`;
// check/expected/p2_starve.txt
export const STARVE_R = ["[ 0.0 s] 'a' started.","[ 0.0 s] 'a' ran for 30ms","[ 0.0 s] 'a' ran for 10ms","[ 0.1 s] 'a' ran for 20ms","[ 0.1 s] 'b' started.","[ 0.1 s] 'b' ran for 75ms","[ 0.2 s] 'b' ran for 10ms","[ 0.2 s] 'b' ran for 15ms","[ 0.5 s] 'b' ran for 350ms","[ 0.5 s] 'a' finished."];
// check/cases/p2_sleep_between.rs, lines 7-16
export const SLEEP_A = `let a = async {
    println!("'a' started.");
    slow("a", 30);
    trpl::sleep(one_ms).await;
    slow("a", 10);
    trpl::sleep(one_ms).await;
    slow("a", 20);
    trpl::sleep(one_ms).await;
    println!("'a' finished.");
};`;
// check/cases/p2_sleep_between.rs, lines 18-29
export const SLEEP_B = `let b = async {
    println!("'b' started.");
    slow("b", 75);
    trpl::sleep(one_ms).await;
    slow("b", 10);
    trpl::sleep(one_ms).await;
    slow("b", 15);
    trpl::sleep(one_ms).await;
    slow("b", 350);
    trpl::sleep(one_ms).await;
    println!("'b' finished.");
};`;
// check/cases/p2_sleep_between.rs, lines 5-5
export const ONE_MS = `let one_ms = Duration::from_millis(1);`;
// check/expected/p2_sleep_between.txt
export const SLEEP_R = ["[ 0.0 s] 'a' started.","[ 0.0 s] 'a' ran for 30ms","[ 0.0 s] 'b' started.","[ 0.1 s] 'b' ran for 75ms","[ 0.1 s] 'a' ran for 10ms","[ 0.1 s] 'b' ran for 10ms","[ 0.2 s] 'a' ran for 20ms","[ 0.2 s] 'b' ran for 15ms","[ 0.2 s] 'a' finished."];
// check/cases/p2_yield.rs, lines 5-14
export const YIELD_A = `let a = async {
    println!("'a' started.");
    slow("a", 30);
    trpl::yield_now().await;
    slow("a", 10);
    trpl::yield_now().await;
    slow("a", 20);
    trpl::yield_now().await;
    println!("'a' finished.");
};`;
// check/cases/p2_yield.rs, lines 16-27
export const YIELD_B = `let b = async {
    println!("'b' started.");
    slow("b", 75);
    trpl::yield_now().await;
    slow("b", 10);
    trpl::yield_now().await;
    slow("b", 15);
    trpl::yield_now().await;
    slow("b", 350);
    trpl::yield_now().await;
    println!("'b' finished.");
};`;
// check/expected/p2_yield.txt
export const YIELD_R = ["[ 0.0 s] 'a' started.","[ 0.0 s] 'a' ran for 30ms","[ 0.0 s] 'b' started.","[ 0.1 s] 'b' ran for 75ms","[ 0.1 s] 'a' ran for 10ms","[ 0.1 s] 'b' ran for 10ms","[ 0.2 s] 'a' ran for 20ms","[ 0.2 s] 'b' ran for 15ms","[ 0.2 s] 'a' finished."];
// check/cases/p2_timeout.rs, lines 20-23
export const SIG = `async fn timeout<F: Future>(
    future_to_try: F,
    max_time: Duration,
) -> Result<F::Output, Duration> {`;
// check/cases/p2_timeout.rs, lines 20-28
export const TIMEOUT_FN = `async fn timeout<F: Future>(
    future_to_try: F,
    max_time: Duration,
) -> Result<F::Output, Duration> {
    match trpl::select(future_to_try, trpl::sleep(max_time)).await {
        Either::Left(output) => Ok(output),
        Either::Right(_) => Err(max_time),
    }
}`;
// check/expected/p2_timeout.txt
export const TIMEOUT_R = ["[ 2.0 s] Failed after 2 seconds"];
// check/expected/p2_timeout_ok.txt
export const TIMEOUT_OK_R = ["[ 1.0 s] Succeeded with 'Finally finished'"];
// check/expected/p2_timeout_zero.txt
export const ZERO_R = ["[ 0.0 s] Ok(\"already done\")"];
// check/cases/p2_timeout_blocking.rs, lines 6-16
export const BLOCKING = `let slow = async {
    std::thread::sleep(Duration::from_secs(5));
    "Finally finished"
};

match timeout(slow, Duration::from_secs(2)).await {
    Ok(message) => println!("Succeeded with '{message}'"),
    Err(duration) => {
        println!("Failed after {} seconds", duration.as_secs())
    }
}`;
// check/expected/p2_timeout_blocking.txt
export const BLOCKING_R = ["[ 5.0 s] Succeeded with 'Finally finished'"];
// check/cases/p2_retry.rs, lines 6-20
export const RETRY = `let mut tries = 0;
let answer = loop {
    tries += 1;
    let request = async {
        // the first two requests are too slow, the third is quick
        let ms = if tries < 3 { 5000 } else { 100 };
        trpl::sleep(Duration::from_millis(ms)).await;
        "a reply"
    };
    match timeout(request, Duration::from_millis(500)).await {
        Ok(reply) => break reply,
        Err(_) => println!("try {tries}: too slow"),
    }
};
println!("try {tries}: {answer}");`;
// check/expected/p2_retry.txt
export const RETRY_R = ["[ 0.5 s] try 1: too slow","[ 1.0 s] try 2: too slow","[ 1.1 s] try 3: a reply"];

// ------------------------------------------------------------------ folded or made up (ILLUS), each tagged on screen
export const BLOCK_ON = `trpl::block_on(async {
    // every example here runs in here
});`;
// p2_await_each with both loop bodies folded (fut2 is defined before the first await here; an async block is lazy, so the run is the same)
export const EACH = `let fut1 = async { /* count to 9 */ };
let fut2 = async { /* count to 4 */ };

fut1.await;
fut2.await;`;
// p2_chan_linear with the four strings folded onto one line
export const LINEAR_FOLD = `let (tx, mut rx) = trpl::channel();

let vals = vec![ … ]; // hi, from, the, future
for val in vals {
    tx.send(val).unwrap();
    trpl::sleep(Duration::from_millis(500)).await;
}

while let Some(value) = rx.recv().await {
    println!("received '{value}'");
}`;
// p2_chan_two with the four strings folded
export const TWO_FOLD = `trpl::block_on(async {
    let (tx, mut rx) = trpl::channel();

    let tx_fut = async {
        let vals = vec![ … ]; // hi, from, the, future
        for val in vals {
            tx.send(val).unwrap();
            trpl::sleep(Duration::from_millis(500)).await;
        }
    };

    let rx_fut = async {
        while let Some(value) = rx.recv().await {
            println!("received '{value}'");
        }
    };

    trpl::join(tx_fut, rx_fut).await;
});`;
// p2_chan_move with the four strings folded
export const MOVE_FOLD = TWO_FOLD.replace('let tx_fut = async {', 'let tx_fut = async move {');
// p2_chan_multi with the three bodies folded
export const MULTI_FOLD = `let (tx, mut rx) = trpl::channel();

let tx1 = tx.clone();
let tx1_fut = async move { /* hi, from, the, future */ };
let rx_fut = async { /* while let: print each */ };
let tx_fut = async move { /* more, messages, for, you */ };

trpl::join!(tx1_fut, tx_fut, rx_fut);`;

export const parse = (run: string[]) => run.map(l => { const m = /^\[ *([\d.]+) s\] (.*)$/.exec(l)!; return {time: m[1], t: m[2]}; });

export const ILLUS: Record<string, string> = {
  BLOCK_ON: 'the frame every example sits in, its body a comment; tagged "illustration"',
  EACH: 'p2_await_each with the loop bodies folded and both lets first; tagged "for example"',
  LINEAR_FOLD: 'p2_chan_linear with the four String::from lines folded; tagged "trimmed"',
  TWO_FOLD: 'p2_chan_two with the four String::from lines folded; tagged "trimmed"',
  MOVE_FOLD: 'p2_chan_move with the four String::from lines folded; tagged "trimmed"',
  MULTI_FOLD: 'p2_chan_multi with the three block bodies folded; tagged "trimmed"',
};
