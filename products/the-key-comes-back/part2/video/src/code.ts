// Every listing, message and output on screen, copied by script (scratchpad gen.py) from ../../check/cases,
// ../../check/expected and ../check (rustc 1.98.1, edition 2024). Lines cut from longer messages are labelled
// "output trimmed" on screen; drawn or shortened text is listed in ILLUS with the reason.
// check/cases/mutex.rs
export const MUTEX = "use std::sync::Mutex;\n\nfn main() {\n    let m = Mutex::new(5);\n\n    {\n        let mut num = m.lock().unwrap();\n        *num = 6;\n    }\n\n    println!(\"m = {m:?}\");\n}";
// check/cases/mutex.rs
export const MUTEX_NEW = "let m = Mutex::new(5);";
// check/expected/mutex.txt
export const MUTEX_OUT = "m = Mutex { data: 6, poisoned: false, .. }";
// check/cases/mutex_locked.rs
export const MUTEX_LOCKED = "use std::sync::Mutex;\n\nfn main() {\n    let m = Mutex::new(5);\n\n    let mut num = m.lock().unwrap();\n    *num = 6;\n\n    println!(\"m = {m:?}\");\n}";
// check/expected/mutex_locked.txt
export const LOCKED_OUT = "m = Mutex { data: \"<locked>\", poisoned: false, .. }";
// check/cases/mutex_plus.rs
export const MUTEX_PLUS = "use std::sync::Mutex;\n\nfn main() {\n    let m = Mutex::new(5);\n    let n = m + 1;\n}";
// check/expected/mutex_plus.txt
export const E0369 = "error[E0369]: cannot add `{integer}` to `std::sync::Mutex<{integer}>`\n --> src/main.rs:5:15\n  |\n5 |     let n = m + 1;\n  |             - ^ - {integer}\n  |             |\n  |             std::sync::Mutex<{integer}>";
// check/cases/poisoned.rs
export const POISON_MATCH = "    match m.lock() {\n        Ok(num) => println!(\"Ok: {num}\"),\n        Err(e) => println!(\"Err, and inside it: {}\", e.into_inner()),\n    }";
// check/cases/poisoned.rs
export const POISON_UNWRAP = "let num = m.lock().unwrap();";
// check/cases/poisoned.rs
export const POISON_PANIC = "    let handle = thread::spawn(move || {\n        let _num = m2.lock().unwrap();\n        panic!(\"dropped the tray\");\n    });";
// check/expected/poisoned.txt
export const POISON_ERR = "Err, and inside it: 5";
// check/expected/poisoned.txt
export const POISON_PE = "called `Result::unwrap()` on an `Err` value: PoisonError { .. }";
// check/cases/counter_move.rs
export const COUNTER_MOVE = "use std::sync::Mutex;\nuse std::thread;\n\nfn main() {\n    let counter = Mutex::new(0);\n    let mut handles = vec![];\n\n    for _ in 0..10 {\n        let handle = thread::spawn(move || {\n            let mut num = counter.lock().unwrap();\n\n            *num += 1;\n        });\n        handles.push(handle);\n    }\n\n    for handle in handles {\n        handle.join().unwrap();\n    }\n\n    println!(\"Result: {}\", *counter.lock().unwrap());\n}";
// check/expected/counter_move.txt
export const E0382 = "error[E0382]: borrow of moved value: `counter`\n  --> src/main.rs:21:29\n   |\n 5 |     let counter = Mutex::new(0);\n   |         ------- move occurs because `counter` has type `std::sync::Mutex<i32>`, which does not implement the `Copy` trait\n...\n 8 |     for _ in 0..10 {\n   |     -------------- inside of this loop\n 9 |         let handle = thread::spawn(move || {\n   |                                    ------- value moved into closure here, in previous iteration of loop";
// check/cases/counter_rc.rs
export const RC_NEW = "let counter = Rc::new(Mutex::new(0));";
// check/cases/counter_rc.rs
export const RC_CLONE = "let counter = Rc::clone(&counter);";
// check/cases/counter_rc.rs
export const RC_USE = "use std::rc::Rc;\nuse std::sync::Mutex;";
// check/expected/counter_rc.txt
export const E0277_RC = "error[E0277]: `Rc<std::sync::Mutex<i32>>` cannot be sent between threads safely\n  --> src/main.rs:11:36\n   |\n11 |           let handle = thread::spawn(move || {\n   |                        ------------- ^------\n   |                        |             |\n   |  ______________________|_____________within this `{closure@src/main.rs:11:36: 11:43}`\n   | |                      |\n   | |                      required by a bound introduced by this call\n12 | |             let mut num = counter.lock().unwrap();\n13 | |\n14 | |             *num += 1;\n15 | |         });\n   | |_________^ `Rc<std::sync::Mutex<i32>>` cannot be sent between threads safely\n   |\n   = help: within `{closure@src/main.rs:11:36: 11:43}`, the trait `Send` is not implemented for `Rc<std::sync::Mutex<i32>>`\nnote: required because it's used within this closure\n  --> src/main.rs:11:36\n   |\n11 |         let handle = thread::spawn(move || {\n   |                                    ^^^^^^^\nnote: required by a bound in `spawn`\n  --> /rustc/48a229ceaefd4985c50990b14116b6d856af0985/library/std/src/thread/functions.rs:125:0\n\nerror: aborting due to 1 previous error\n";
// check/cases/counter_arc.rs
export const COUNTER_ARC = "use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let mut handles = vec![];\n\n    for _ in 0..10 {\n        let counter = Arc::clone(&counter);\n        let handle = thread::spawn(move || {\n            let mut num = counter.lock().unwrap();\n\n            *num += 1;\n        });\n        handles.push(handle);\n    }\n\n    for handle in handles {\n        handle.join().unwrap();\n    }\n\n    println!(\"Result: {}\", *counter.lock().unwrap());\n}";
// check/expected/counter_arc.txt
export const RESULT_10 = "Result: 10";
// check/cases/counter_gap.rs
export const GAP_BODY = "            let seen = *counter.lock().unwrap();\n            thread::sleep(Duration::from_millis(50));\n            *counter.lock().unwrap() = seen + 1;";
// check/cases/counter_arc.rs
export const ONE_BODY = "            let mut num = counter.lock().unwrap();\n\n            *num += 1;";
// check/expected/counter_gap.txt
export const RESULT_1 = "Result: 1";
// check/cases/deadlock.rs
export const DL_FIRST = "    let first = thread::spawn(move || {\n        let _wheat = w.lock().unwrap();\n        println!(\"first has wheat, wants barley\");\n        thread::sleep(Duration::from_millis(50));\n        let _barley = b.lock().unwrap();\n        println!(\"first has both\");\n    });";
// check/cases/deadlock.rs
export const DL_SECOND = "    let second = thread::spawn(move || {\n        let _barley = barley.lock().unwrap();\n        println!(\"second has barley, wants wheat\");\n        thread::sleep(Duration::from_millis(50));\n        let _wheat = wheat.lock().unwrap();\n        println!(\"second has both\");\n    });";
// check/expected/deadlock.txt
export const DL_OUT = "first has wheat, wants barley\nsecond has barley, wants wheat";
// check/cases/deadlock_fixed.rs
export const DLF_SECOND = "    let second = thread::spawn(move || {\n        let _wheat = wheat.lock().unwrap();\n        println!(\"second has wheat, wants barley\");\n        thread::sleep(Duration::from_millis(50));\n        let _barley = barley.lock().unwrap();\n        println!(\"second has both\");\n    });";
// part2/check/deadlock_fixed_run.txt
export const DLF_OUT = "first has wheat, wants barley\nfirst has both\nsecond has wheat, wants barley\nsecond has both\ndone";
// check/cases/arc_refcell.rs
export const ARC_REFCELL = "use std::cell::RefCell;\nuse std::sync::Arc;\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(RefCell::new(0));\n\n    let handle = thread::spawn(move || {\n        *counter.borrow_mut() += 1;\n    });\n    handle.join().unwrap();\n}";
// check/expected/arc_refcell.txt
export const E_ARC_HEAD = "error[E0277]: `RefCell<i32>` cannot be shared between threads safely";
// check/expected/arc_refcell.txt
export const E_ARC_SYNC = "   = help: the trait `Sync` is not implemented for `RefCell<i32>`";
// check/expected/arc_refcell.txt
export const E_ARC_REQ = "   = note: required for `Arc<RefCell<i32>>` to implement `Send`";
// check/cases/marker_auto.rs
export const PACKET = "struct Packet {\n    name: String,\n    count: u32,\n}";
// check/cases/marker_auto.rs
export const TAGGED = "struct Tagged {\n    packet: Packet,\n    tag: Rc<str>,\n}";
// check/expected/marker_tagged_send.txt
export const E_TAGGED = "   = help: within `Tagged`, the trait `Send` is not implemented for `Rc<str>`";

// check/cases/counter_move.rs
export const CM_NEW = "let counter = Mutex::new(0);";
// check/cases/counter_arc.rs
export const ARC_NEW = "let counter = Arc::new(Mutex::new(0));";
// check/cases/counter_gap.rs
export const GAP_READ = "let seen = *counter.lock().unwrap();";

// check/expected/mutex_plus.txt
export const E0369_HEAD = "error[E0369]: cannot add `{integer}` to `std::sync::Mutex<{integer}>`";
// check/cases/mutex.rs
export const LOCK_LINES = "let mut num = m.lock().unwrap();\n*num = 6;";

// check/cases/counter_move.rs (lines 5-16)
export const CM_LOOP = "let counter = Mutex::new(0);\nlet mut handles = vec![];\n\nfor _ in 0..10 {\n    let handle = thread::spawn(move || {\n        let mut num = counter.lock().unwrap();\n\n        *num += 1;\n    });\n    handles.push(handle);\n}\n";
// check/expected/counter_move.txt
export const E0382_HEAD = "error[E0382]: borrow of moved value: `counter`";
// check/expected/counter_move.txt
export const E0382_MOVED = " 8 |     for _ in 0..10 {\n   |     -------------- inside of this loop\n 9 |         let handle = thread::spawn(move || {\n   |                                    ------- value moved into closure here, in previous iteration of loop";
// check/cases/counter_rc.rs
export const COUNTER_RC = "use std::rc::Rc;\nuse std::sync::Mutex;\nuse std::thread;\n\nfn main() {\n    let counter = Rc::new(Mutex::new(0));\n    let mut handles = vec![];\n\n    for _ in 0..10 {\n        let counter = Rc::clone(&counter);\n        let handle = thread::spawn(move || {\n            let mut num = counter.lock().unwrap();\n\n            *num += 1;\n        });\n        handles.push(handle);\n    }\n\n    for handle in handles {\n        handle.join().unwrap();\n    }\n\n    println!(\"Result: {}\", *counter.lock().unwrap());\n}";

// check/cases/deadlock.rs (the four lock lines)
export const DL1_A = "let _wheat = w.lock().unwrap();";
export const DL1_B = "let _barley = b.lock().unwrap();";
export const DL2_A = "let _barley = barley.lock().unwrap();";
export const DL2_B = "let _wheat = wheat.lock().unwrap();";

// check/expected/counter_rc.txt, first line
export const E0277_RC_HEAD = "error[E0277]: `Rc<std::sync::Mutex<i32>>` cannot be sent between threads safely";
// drawn, not compiled (Appendix A.13)
export const UNSAFE_SEND = "unsafe impl Send for Tagged {}";

export const ILLUS: Record<string, string> = {UNSAFE_SEND: 'drawn in S0505, not compiled; tagged "illustration" on screen'};
