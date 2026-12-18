// Every listing, message and output on screen, copied from ../../check (cases, expected and samples; rustc/cargo 1.98.1,
// curl 8.7.1). Indentation of excerpts is taken off where a block is shown on its own.
// Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
export const ILLUS: Record<string, string> = {
  CARET_C: 'the ^C a terminal echoes when control C is pressed; check.py sends SIGINT instead (tagged one run)',
  CMD_SLEEP: 'the curl command as a person types it; check.py drives the same request on a free port (tagged for example)',
  CMD_ROOT: 'the curl command as a person types it; check.py drives the same request on a free port (tagged for example)',
  DROP_STUB: 'impl Drop with its body left out, as the outline shows it (tagged trimmed)',
  REFUSED: 'curl\'s refusal; check/expected records the time as N ms, shown as 0 ms (tagged one run; yours will differ)',
  FINISHED: 'cargo\'s build line; check/expected records the time as T, shown as 0.31s (tagged illustration)',
};

// ---------------------------------------------------------------- S0001
// check/samples/p3_ctrl_c.txt
export const CTRL_C_LAST = `Worker 0 got a job; executing.`;
export const CARET_C = `^C`;
// check/expected/p3_ctrl_c.txt
export const EMPTY_REPLY = `curl: (52) Empty reply from server`;
export const CMD_SLEEP = `curl 127.0.0.1:7878/sleep`;
export const CMD_ROOT = `curl 127.0.0.1:7878/`;

// ---------------------------------------------------------------- S0101
// check/cases/p3_drain_hangs/src/lib.rs (the pool before shutdown was added)
export const POOL_STRUCT = `pub struct ThreadPool {
    workers: Vec<Worker>,
    sender: mpsc::Sender<Job>,
}`;

// ---------------------------------------------------------------- S0102, S0202
// check/cases/p3_drain_hangs/src/lib.rs, the worker's loop
export const LOOP_LET = `loop {
    let job = receiver.lock().unwrap().recv().unwrap();

    println!("Worker {id} got a job; executing.");

    job();
}`;
// check/expected/p3_unlock.txt (stops before rustc's notes: tagged output trimmed; the case is a for-example)
export const UNLOCK_MSG = `error[E0599]: no associated function or constant named \`unlock\` found for struct \`std::sync::Mutex<T>\` in the current scope
 --> src/main.rs:6:12
  |
6 |     Mutex::unlock(guard);
  |            ^^^^^^ associated function or constant not found in \`std::sync::Mutex<_>\``;

// ---------------------------------------------------------------- S0201, S0202
// check/cases/p3_while_let/src/lib.rs
export const WHILE_LET = `while let Ok(job) = receiver.lock().unwrap().recv() {
    println!("Worker {id} got a job; executing.");

    job();
}`;
// check/samples/p3_while_let.txt (one run)
export const WHILE_OUT = ['Worker 2 got a job; executing.', 'Worker 2 got a job; executing.'];
// check/expected/p3_while_let.txt
export const ANSWERED_5 = `--- answered after 5 s`;

// ---------------------------------------------------------------- S0301
export const DROP_STUB = `impl Drop for ThreadPool {
    fn drop(&mut self) {
        …
    }
}`;
// check/cases/p3_shutdown/src/main.rs
export const MAIN_TAKE2 = `for stream in listener.incoming().take(2) {
    let stream = stream.unwrap();

    pool.execute(|| {
        handle_connection(stream);
    });
}

println!("Shutting down.");`;

// ---------------------------------------------------------------- S0302
// check/cases/p3_drop_ref/src/lib.rs
export const DROP_REF = `for worker in &mut self.workers {
    println!("Shutting down worker {}", worker.id);

    worker.thread.join().unwrap();
}`;
// check/expected/p3_drop_ref.txt (stops before the note's path and rustc's closing lines: tagged output trimmed)
export const E0507 = `error[E0507]: cannot move out of \`worker.thread\` which is behind a mutable reference
  --> src/lib.rs:52:13
   |
52 |             worker.thread.join().unwrap();
   |             ^^^^^^^^^^^^^ ------ \`worker.thread\` moved due to this method call
   |             |
   |             move occurs because \`worker.thread\` has type \`JoinHandle<()>\`, which does not implement the \`Copy\` trait
   |
note: \`JoinHandle::<T>::join\` takes ownership of the receiver \`self\`, which moves \`worker.thread\``;
export const E0507_HEAD = `error[E0507]: cannot move out of \`worker.thread\` which is behind a mutable reference`;

// ---------------------------------------------------------------- S0303
// check/cases/p3_drain_hangs/src/lib.rs: the three places the handle is used
export const USE_FIELD = `thread: thread::JoinHandle<()>,`;
export const USE_NEW = `Worker { id, thread }`;
export const USE_JOIN = `worker.thread.join().unwrap();`;
// check/cases/p3_drain_hangs/src/lib.rs
export const DRAIN_LOOP = `for worker in self.workers.drain(..) {
    println!("Shutting down worker {}", worker.id);

    worker.thread.join().unwrap();
}`;

// ---------------------------------------------------------------- S0401
// check/samples/p3_drain_hangs.txt (one run)
export const HANG_OUT = ['Worker 0 got a job; executing.', 'Shutting down.', 'Shutting down worker 0', 'Worker 2 got a job; executing.'];

// ---------------------------------------------------------------- S0402
// check/cases/p3_shutdown/src/lib.rs
export const POOL_OPTION = `pub struct ThreadPool {
    workers: Vec<Worker>,
    sender: Option<mpsc::Sender<Job>>,
}

impl Drop for ThreadPool {
    fn drop(&mut self) {
        drop(self.sender.take());

        for worker in self.workers.drain(..) {
            println!("Shutting down worker {}", worker.id);

            worker.thread.join().unwrap();
        }
    }
}`;
// check/cases/p3_sender_late/src/lib.rs: the same drop, sender after the joins
export const SENDER_LATE = `for worker in self.workers.drain(..) {
    println!("Shutting down worker {}", worker.id);

    worker.thread.join().unwrap();
}

drop(self.sender.take());`;
// check/cases/p3_shutdown/src/lib.rs
export const SOME_SENDER = `sender: Some(sender),`;
export const EXEC_LINE = `self.sender.as_ref().unwrap().send(job).unwrap();`;

// ---------------------------------------------------------------- S0403
// check/cases/p3_sender_only/src/lib.rs, line 71
export const WORKER_LINE = `let job = receiver.lock().unwrap().recv().unwrap();`;
// check/samples/p3_sender_only.txt, stderr without the thread lines (tagged for example; output trimmed)
export const PANICS = [
  'called `Result::unwrap()` on an `Err` value: RecvError',
  'called `Result::unwrap()` on an `Err` value: PoisonError { .. }',
  'called `Result::unwrap()` on an `Err` value: PoisonError { .. }',
  'called `Result::unwrap()` on an `Err` value: PoisonError { .. }',
  'called `Result::unwrap()` on an `Err` value: Any { .. }',
];

// ---------------------------------------------------------------- S0404
// check/cases/p3_shutdown/src/lib.rs
export const MATCH_LOOP = `let message = receiver.lock().unwrap().recv();

match message {
    Ok(job) => {
        println!("Worker {id} got a job; executing.");

        job();
    }
    Err(_) => {
        println!("Worker {id} disconnected; shutting down.");
        break;
    }
}`;

// ---------------------------------------------------------------- S0501
// check/samples/p3_shutdown.txt (one run)
export const SHUTDOWN_RUN = [
  'Worker 0 got a job; executing.',
  'Shutting down.',
  'Shutting down worker 0',
  'Worker 3 disconnected; shutting down.',
  'Worker 2 disconnected; shutting down.',
  'Worker 0 disconnected; shutting down.',
  'Worker 1 got a job; executing.',
  'Shutting down worker 1',
  'Worker 1 disconnected; shutting down.',
  'Shutting down worker 2',
  'Shutting down worker 3',
];
export const REFUSED = `curl: (7) Failed to connect to 127.0.0.1 port 7878 after 0 ms: Couldn't connect to server`;
// check/expected/p3_shutdown.txt
export const HTTP_OK = `HTTP/1.1 200 OK`;

// ---------------------------------------------------------------- S0502
// check/samples/p3_shutdown.txt: two of its lines
export const LINE_W0_DISC = `Worker 0 disconnected; shutting down.`;
export const LINE_W1_JOB = `Worker 1 got a job; executing.`;

// ---------------------------------------------------------------- S0503
// check/cases/p3_one_worker/src/main.rs
export const ONE_WORKER_NEW = `let pool = ThreadPool::new(1);`;
// check/expected/p3_one_worker.txt
export const ONE_WORKER_RUN = [
  'Worker 0 got a job; executing.',
  'Shutting down.',
  'Shutting down worker 0',
  'Worker 0 got a job; executing.',
  'Worker 0 disconnected; shutting down.',
];

// ---------------------------------------------------------------- S0504, S0601
export const FINISHED = `    Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.31s`;
