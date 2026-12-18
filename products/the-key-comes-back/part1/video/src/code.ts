// Every listing, message and output on screen, copied by script from ../../../check (cases, expected and samples,
// rustc 1.98.1) and ../../check (one extra run, and a run whose last line was cut short). Trimmed or made-up text is
// in ILLUS with the reason, and tagged on screen.
// check/cases/spawn.rs
export const SPAWN = "use std::thread;\nuse std::time::Duration;\n\nfn main() {\n    thread::spawn(|| {\n        for i in 1..10 {\n            println!(\"hi number {i} from the spawned thread!\");\n            thread::sleep(Duration::from_millis(1));\n        }\n    });\n\n    for i in 1..5 {\n        println!(\"hi number {i} from the main thread!\");\n        thread::sleep(Duration::from_millis(1));\n    }\n}";
// check/cases/spawn.rs
export const SPAWN_MAIN = "fn main() {\n    thread::spawn(|| {\n        for i in 1..10 {\n            println!(\"hi number {i} from the spawned thread!\");\n            thread::sleep(Duration::from_millis(1));\n        }\n    });\n\n    for i in 1..5 {\n        println!(\"hi number {i} from the main thread!\");\n        thread::sleep(Duration::from_millis(1));\n    }\n}";
// check/samples/spawn_a.txt
export const SPAWN_A = "hi number 1 from the main thread!\nhi number 1 from the spawned thread!\nhi number 2 from the main thread!\nhi number 2 from the spawned thread!\nhi number 3 from the main thread!\nhi number 3 from the spawned thread!\nhi number 4 from the main thread!\nhi number 4 from the spawned thread!\nhi number 5 from the spawned thread!";
// check/samples/spawn_b.txt
export const SPAWN_B = "hi number 1 from the main thread!\nhi number 1 from the spawned thread!\nhi number 2 from the main thread!\nhi number 2 from the spawned thread!\nhi number 3 from the main thread!\nhi number 3 from the spawned thread!\nhi number 4 from the spawned thread!\nhi number 4 from the main thread!\nhi number 5 from the spawned thread!";
// check/samples/spawn_c.txt
export const SPAWN_C = "hi number 1 from the main thread!\nhi number 1 from the spawned thread!\nhi number 2 from the main thread!\nhi number 2 from the spawned thread!\nhi number 3 from the main thread!\nhi number 3 from the spawned thread!\nhi number 4 from the main thread!\nhi number 4 from the spawned thread!";
// part1/check/samples/spawn_cut.txt
export const SPAWN_CUT = "hi number 1 from the main thread!\nhi number 1 from the spawned thread!\nhi number 2 from the main thread!\nhi number 2 from the spawned thread!\nhi number 3 from the main thread!\nhi number 3 from the spawned thread!\nhi number 4 from the main thread!\nhi number 4 from the spawned thread!\nhi number ";
// check/cases/join.rs
export const JOIN_MAIN = "fn main() {\n    let handle = thread::spawn(|| {\n        for i in 1..10 {\n            println!(\"hi number {i} from the spawned thread!\");\n            thread::sleep(Duration::from_millis(1));\n        }\n    });\n\n    for i in 1..5 {\n        println!(\"hi number {i} from the main thread!\");\n        thread::sleep(Duration::from_millis(1));\n    }\n\n    handle.join().unwrap();\n}";
// check/samples/join.txt
export const JOIN_OUT = "hi number 1 from the main thread!\nhi number 1 from the spawned thread!\nhi number 2 from the main thread!\nhi number 2 from the spawned thread!\nhi number 3 from the main thread!\nhi number 3 from the spawned thread!\nhi number 4 from the main thread!\nhi number 4 from the spawned thread!\nhi number 5 from the spawned thread!\nhi number 6 from the spawned thread!\nhi number 7 from the spawned thread!\nhi number 8 from the spawned thread!\nhi number 9 from the spawned thread!";
// check/cases/join_early.rs
export const EARLY_MAIN = "fn main() {\n    let handle = thread::spawn(|| {\n        for i in 1..10 {\n            println!(\"hi number {i} from the spawned thread!\");\n            thread::sleep(Duration::from_millis(1));\n        }\n    });\n\n    handle.join().unwrap();\n\n    for i in 1..5 {\n        println!(\"hi number {i} from the main thread!\");\n        thread::sleep(Duration::from_millis(1));\n    }\n}";
// check/expected/join_early.txt
export const EARLY_OUT = "hi number 1 from the spawned thread!\nhi number 2 from the spawned thread!\nhi number 3 from the spawned thread!\nhi number 4 from the spawned thread!\nhi number 5 from the spawned thread!\nhi number 6 from the spawned thread!\nhi number 7 from the spawned thread!\nhi number 8 from the spawned thread!\nhi number 9 from the spawned thread!\nhi number 1 from the main thread!\nhi number 2 from the main thread!\nhi number 3 from the main thread!\nhi number 4 from the main thread!";
// check/cases/join.rs
export const JOIN_LINE = "handle.join().unwrap();";
// check/cases/borrow.rs
export const BORROW = "fn main() {\n    let v = vec![1, 2, 3];\n\n    let handle = thread::spawn(|| {\n        println!(\"Here's a vector: {v:?}\");\n    });\n\n    handle.join().unwrap();\n}";
// check/cases/borrow_drop.rs
export const BORROW_DROP = "fn main() {\n    let v = vec![1, 2, 3];\n\n    let handle = thread::spawn(|| {\n        println!(\"Here's a vector: {v:?}\");\n    });\n\n    drop(v); // oh no!\n\n    handle.join().unwrap();\n}";
// check/expected/borrow.txt
export const E0373_LINE = "error[E0373]: closure may outlive the current function, but it borrows `v`, which is owned by the current function";
// check/expected/borrow.txt
export const E0373 = "error[E0373]: closure may outlive the current function, but it borrows `v`, which is owned by the current function\n --> src/main.rs:6:32\n  |\n6 |     let handle = thread::spawn(|| {\n  |                                ^^ may outlive borrowed value `v`\n7 |         println!(\"Here's a vector: {v:?}\");\n  |                                     - `v` is borrowed here\n  |";
// check/expected/borrow.txt
export const E0373_HELP = "help: to force the closure to take ownership of `v` (and any other referenced variables), use the `move` keyword\n  |\n6 |     let handle = thread::spawn(move || {\n  |                                ++++";
// check/cases/move.rs
export const MOVE = "fn main() {\n    let v = vec![1, 2, 3];\n\n    let handle = thread::spawn(move || {\n        println!(\"Here's a vector: {v:?}\");\n    });\n\n    handle.join().unwrap();\n}";
// check/expected/move.txt
export const MOVE_OUT = "Here's a vector: [1, 2, 3]";
// check/cases/move_drop.rs
export const MOVE_DROP = "fn main() {\n    let v = vec![1, 2, 3];\n\n    let handle = thread::spawn(move || {\n        println!(\"Here's a vector: {v:?}\");\n    });\n\n    drop(v); // oh no!\n\n    handle.join().unwrap();\n}";
// check/expected/move_drop.txt
export const E0382_V = "error[E0382]: use of moved value: `v`\n  --> src/main.rs:10:10\n   |\n 4 |     let v = vec![1, 2, 3];\n   |         - move occurs because `v` has type `Vec<i32>`, which does not implement the `Copy` trait\n 5 |\n 6 |     let handle = thread::spawn(move || {\n   |                                ------- value moved into closure here\n 7 |         println!(\"Here's a vector: {v:?}\");\n   |                                     - variable moved due to use in closure\n...\n10 |     drop(v); // oh no!\n   |          ^ value used here after move\n   |";
// check/cases/chan_untyped.rs
export const CHAN = "let (tx, rx) = mpsc::channel();";
// check/expected/chan_untyped.txt
export const E0282 = "error[E0282]: type annotations needed\n --> src/main.rs:4:20\n  |\n4 |     let (tx, rx) = mpsc::channel();\n  |                    ^^^^^^^^^^^^^ cannot infer type of the type parameter `T` declared on the function `channel`";
// check/cases/send_only.rs
export const SEND_ONLY = "fn main() {\n    let (tx, rx) = mpsc::channel();\n\n    thread::spawn(move || {\n        let val = String::from(\"hi\");\n        tx.send(val).unwrap();\n    });\n}";
// part1/check/expected/send_ok.txt
export const SEND_OK = "Ok(())";
// check/expected/rx_gone.txt
export const SEND_ERR = "Err(SendError { .. })";
// check/cases/recv.rs
export const RECV = "fn main() {\n    let (tx, rx) = mpsc::channel();\n\n    thread::spawn(move || {\n        let val = String::from(\"hi\");\n        tx.send(val).unwrap();\n    });\n\n    let received = rx.recv().unwrap();\n    println!(\"Got: {received}\");\n}";
// check/expected/recv.txt
export const RECV_OUT = "Got: hi";
// check/expected/tx_gone.txt
export const RECV_ERR = "Err(RecvError)";
// check/expected/tx_gone.txt
export const RECV_LEFT = "Ok(1)";
// check/cases/try_recv.rs
export const TRY_LOOP = "loop {\n    match rx.try_recv() {\n        Ok(received) => {\n            println!(\"Got: {received}\");\n            break;\n        }\n        Err(_) => {\n            println!(\"nothing yet, doing other work\");\n            thread::sleep(Duration::from_millis(100));\n        }\n    }\n}";
// check/expected/try_recv.txt
export const TRY_OUT = "nothing yet, doing other work\nnothing yet, doing other work\nnothing yet, doing other work\nGot: hi";
// check/expected/try_recv_errors.txt
export const TRY_EMPTY = "Err(Empty)";
// check/expected/try_recv_errors.txt
export const TRY_DISC = "Err(Disconnected)";
// check/cases/use_after_send.rs
export const USE_AFTER = "thread::spawn(move || {\n    let val = String::from(\"hi\");\n    tx.send(val).unwrap();\n    println!(\"val is {val}\");\n});";
// check/expected/use_after_send.txt
export const E0382_VAL = "error[E0382]: borrow of moved value: `val`\n  --> src/main.rs:10:27\n   |\n 8 |         let val = String::from(\"hi\");\n   |             --- move occurs because `val` has type `String`, which does not implement the `Copy` trait\n 9 |         tx.send(val).unwrap();\n   |                 --- value moved here\n10 |         println!(\"val is {val}\");\n   |                           ^^^ value borrowed here after move\n";
// check/cases/many.rs
export const MANY_MAIN = "fn main() {\n    let (tx, rx) = mpsc::channel();\n\n    thread::spawn(move || {\n        let vals = vec![\n            String::from(\"hi\"),\n            String::from(\"from\"),\n            String::from(\"the\"),\n            String::from(\"thread\"),\n        ];\n\n        for val in vals {\n            tx.send(val).unwrap();\n            thread::sleep(Duration::from_secs(1));\n        }\n    });\n\n    for received in rx {\n        println!(\"Got: {received}\");\n    }\n}";
// check/expected/many.txt
export const MANY_OUT = "Got: hi\nGot: from\nGot: the\nGot: thread";
// check/cases/many.rs
export const MANY_LOOP = "for received in rx {\n    println!(\"Got: {received}\");\n}";
// check/cases/two_tx.rs
export const TX1 = "let tx1 = tx.clone();";
// check/cases/two_tx.rs
export const T1_HEAD = "let tx1 = tx.clone();\nthread::spawn(move || {";
// check/cases/two_tx.rs
export const T1_WORDS = "String::from(\"hi\"),\nString::from(\"from\"),\nString::from(\"the\"),\nString::from(\"thread\"),";
// check/cases/two_tx.rs
export const T1_SEND = "for val in vals {\n    tx1.send(val).unwrap();";
// check/cases/two_tx.rs
export const T2_WORDS = "String::from(\"more\"),\nString::from(\"messages\"),\nString::from(\"for\"),\nString::from(\"you\"),";
// check/cases/two_tx.rs
export const T2_SEND = "tx.send(val).unwrap();";
// check/samples/two_tx_a.txt
export const TWO_A = "Got: hi\nGot: more\nGot: from\nGot: messages\nGot: the\nGot: for\nGot: thread\nGot: you";
// check/samples/two_tx_b.txt
export const TWO_B = "Got: hi\nGot: more\nGot: from\nGot: messages\nGot: for\nGot: the\nGot: you\nGot: thread";
// check/samples/two_tx_c.txt
export const TWO_C = "Got: hi\nGot: more\nGot: messages\nGot: from\nGot: the\nGot: for\nGot: thread\nGot: you";
// check/cases/tx_kept.rs
export const KEPT_CHAN = "let (tx, rx) = mpsc::channel();";
// check/cases/tx_kept.rs
export const KEPT_TX1 = "let tx1 = tx.clone();\nthread::spawn(move || {";
// check/cases/tx_kept.rs
export const KEPT_TX2 = "let tx2 = tx.clone();\nthread::spawn(move || {";
// check/cases/tx_kept.rs
export const KEPT_LOOP = "for received in rx {\n    println!(\"Got: {received}\");\n}";
// check/cases/tx_kept_fixed.rs
export const KEPT_DROP = "drop(tx);";
// check/cases/tx_kept.rs
export const END_SPAWN = "});";
/** Put together from real lines, or trimmed, so not checked; each carries a tag on screen. */
export const TWO_TRIM = [T1_HEAD, '    // hi, from, the, thread', '    tx1.send(val).unwrap();', '});', '', 'thread::spawn(move || {', '    // more, messages, for, you', '    tx.send(val).unwrap();', '});'].join('\n');
export const KEPT_TRIM = [KEPT_CHAN, '', KEPT_TX1, '    // sends on tx1', '});', '', KEPT_TX2, '    // sends on tx2', '});', '', '', KEPT_LOOP].join('\n');
export const ILLUS: Record<string, string> = {
  TWO_TRIM: 'two_tx.rs with each vec! of four words cut to a comment ("trimmed")',
  KEPT_TRIM: 'tx_kept.rs with each thread body cut to a comment ("for example, trimmed"); blank row kept for drop(tx);',
};
