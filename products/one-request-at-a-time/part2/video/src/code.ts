// Every listing, message and output on screen, copied by script from ../../check (cases, recorded outputs and samples,
// rustc/cargo 1.98.1) and ../check (a fresh run for the thread id). Generated; edit the generator, not this file.
// Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/expected/p1_sleep.txt
export const ANS_5 = `--- answered after 5 s`;
// check/expected/p2_spawn_each.txt
export const ANS_UNDER1 = `--- answered in under 1 s`;
// check/cases/p1_sleep/src/main.rs
export const MAIN_ONE = `fn main() {
    let listener = TcpListener::bind("127.0.0.1:7878").unwrap();

    for stream in listener.incoming() {
        let stream = stream.unwrap();

        handle_connection(stream);
    }
}`;
// check/cases/p1_sleep/src/main.rs
export const HC_A = `fn handle_connection(mut stream: TcpStream) {
    let buf_reader = BufReader::new(&stream);
    let request_line = buf_reader.lines().next().unwrap().unwrap();`;
// check/cases/p1_sleep/src/main.rs
export const HC_B = `    let (status_line, filename) = match &request_line[..] {
        "GET / HTTP/1.1" => ("HTTP/1.1 200 OK", "hello.html"),
        "GET /sleep HTTP/1.1" => {
            thread::sleep(Duration::from_secs(5));
            ("HTTP/1.1 200 OK", "hello.html")
        }
        _ => ("HTTP/1.1 404 NOT FOUND", "404.html"),
    };`;
// check/cases/p2_spawn_each/src/main.rs
export const LOOP_SPAWN = `for stream in listener.incoming() {
    let stream = stream.unwrap();

    thread::spawn(|| {
        handle_connection(stream);
    });
}`;
// check/cases/p2_cc1/src/main.rs
export const LOOP_POOL = `let pool = ThreadPool::new(4);

for stream in listener.incoming() {
    let stream = stream.unwrap();

    pool.execute(|| {
        handle_connection(stream);
    });
}`;
// check/expected/p2_cc1.txt
export const E0433 = `error[E0433]: cannot find type \`ThreadPool\` in this scope
  --> src/main.rs:11:16
   |
11 |     let pool = ThreadPool::new(4);
   |                ^^^^^^^^^^ use of undeclared type \`ThreadPool\``;
// check/cases/p2_cc2/src/lib.rs
export const LIB_STRUCT = `pub struct ThreadPool;`;
// check/cases/p2_cc2/src/main.rs
export const USE_HELLO = `use hello::ThreadPool;`;
// check/expected/p2_cc2.txt
export const E0599_NEW = `error[E0599]: no associated function or constant named \`new\` found for struct \`ThreadPool\` in the current scope
  --> src/main.rs:12:28
   |
12 |     let pool = ThreadPool::new(4);
   |                            ^^^ associated function or constant not found in \`ThreadPool\``;
// check/expected/p2_cc3.txt
export const E0599_EXEC = `error[E0599]: no method named \`execute\` found for struct \`ThreadPool\` in the current scope
  --> src/main.rs:17:14
   |
17 |         pool.execute(|| {
   |         -----^^^^^^^ method not found in \`ThreadPool\``;
// check/cases/p2_cc3/src/lib.rs
export const NEW_STUB = `pub fn new(size: usize) -> ThreadPool {
    ThreadPool
}`;
// check/cases/p2_cc4/src/lib.rs
export const EXECUTE_SIG = `pub fn execute<F>(&self, f: F)
where
    F: FnOnce() + Send + 'static,
{
}`;
// check/expected/p2_cc4.txt
export const W_SIZE = `warning: unused variable: \`size\``;
// check/expected/p2_cc4.txt
export const W_F = `warning: unused variable: \`f\``;
// check/expected/p2_cc4.txt
export const FINISHED = `    Finished \`dev\` profile [unoptimized + debuginfo] target(s) in T`;
// check/expected/p2_cc4.txt
export const CURL_RESET = `curl: (56) Recv failure: Connection reset by peer`;
// check/cases/p2_fn_not_fnonce/src/lib.rs
export const FN_BOUND = `F: Fn() + Send + 'static,`;
// check/expected/p2_fn_not_fnonce.txt
export const E0507_HEAD = `error[E0507]: cannot move out of \`stream\`, a captured variable in an \`Fn\` closure
  --> src/main.rs:18:31
   |`;
// check/expected/p2_fn_not_fnonce.txt
export const E0507_TAIL = `17 |         pool.execute(|| {
   |                      -- captured by this \`Fn\` closure
18 |             handle_connection(stream);
   |                               ^^^^^^ \`stream\` is moved here`;
// check/cases/p2_cc4/src/main.rs
export const HC_CALL = `handle_connection(stream);`;
// check/cases/p2_zero/src/main.rs
export const NEW_ZERO = `let pool = ThreadPool::new(0);`;
// check/cases/p2_zero/src/lib.rs
export const NEW_ASSERT = `/// Create a new ThreadPool.
///
/// The size is the number of threads in the pool.
///
/// # Panics
///
/// The \`new\` function will panic if the size is zero.
pub fn new(size: usize) -> ThreadPool {
    assert!(size > 0);

    ThreadPool
}`;
// part2/check/p2_zero_run/run.txt
export const PANIC_ZERO = `thread 'main' (84084577) panicked at src/lib.rs:12:9:
assertion failed: size > 0`;
// check/cases/p2_handles/src/lib.rs
export const POOL_THREADS = `pub struct ThreadPool {
    threads: Vec<thread::JoinHandle<()>>,
}`;
// check/cases/p2_handles/src/lib.rs
export const WITH_CAP = `let mut threads = Vec::with_capacity(size);`;
// check/cases/p2_workers/src/lib.rs
export const WORKER_DEF = `struct Worker {
    id: usize,
    thread: thread::JoinHandle<()>,
}

impl Worker {
    fn new(id: usize) -> Worker {
        let thread = thread::spawn(|| {});

        Worker { id, thread }
    }
}`;
// check/cases/p2_workers/src/lib.rs
export const WORKERS_LOOP = `for id in 0..size {
    workers.push(Worker::new(id));
}`;
// check/cases/p2_receiver_moved/src/lib.rs
export const CHANNEL_LINE = `let (sender, receiver) = mpsc::channel();`;
// check/expected/p2_receiver_moved.txt
export const E0382_HEAD = `error[E0382]: use of moved value: \`receiver\`
  --> src/lib.rs:26:42
   |`;
// check/expected/p2_receiver_moved.txt
export const E0382_TAIL = `...
25 |         for id in 0..size {
   |         ----------------- inside of this loop
26 |             workers.push(Worker::new(id, receiver));
   |                                          ^^^^^^^^ value moved here, in previous iteration of loop`;
// check/cases/p2_pool/src/lib.rs
export const ARC_LINE = `let receiver = Arc::new(Mutex::new(receiver));`;
// check/cases/p2_pool/src/lib.rs
export const WORKER_NEW_SIG = `fn new(id: usize, receiver: Arc<Mutex<mpsc::Receiver<Job>>>) -> Worker {`;
// check/cases/p2_pool/src/lib.rs
export const CLONE_LINE = `workers.push(Worker::new(id, Arc::clone(&receiver)));`;
// check/cases/p2_pool/src/lib.rs
export const JOB_ALIAS = `type Job = Box<dyn FnOnce() + Send + 'static>;`;
// check/cases/p2_pool/src/lib.rs
export const EXECUTE_FULL = `pub fn execute<F>(&self, f: F)
where
    F: FnOnce() + Send + 'static,
{
    let job = Box::new(f);

    self.sender.send(job).unwrap();
}`;
// check/cases/p2_pool/src/lib.rs
export const WORKER_LOOP = `let thread = thread::spawn(move || {
    loop {
        let job = receiver.lock().unwrap().recv().unwrap();

        println!("Worker {id} got a job; executing.");

        job();
    }
});`;
// check/cases/p2_pool/src/lib.rs
export const SENDER_FIELD = `sender: mpsc::Sender<Job>,`;
// check/expected/p2_pool.txt
export const W_WORKERS = `warning: field \`workers\` is never read`;
// check/expected/p2_pool.txt
export const W_ID_THREAD = `warning: fields \`id\` and \`thread\` are never read`;
// check/samples/p2_pool.txt
export const RUN6 = `Worker 0 got a job; executing.
Worker 1 got a job; executing.
Worker 3 got a job; executing.
Worker 2 got a job; executing.
Worker 0 got a job; executing.
Worker 1 got a job; executing.`;
// ILLUS
export const HC_FOLD = `    ⋯  read the file, build the response, write it back`;
// ILLUS
export const SPAWN_ILL = `thread::spawn(move || { … })`;
// ILLUS
export const CURL_SLEEP = `curl 127.0.0.1:7878/sleep`;
// ILLUS
export const CURL_ROOT = `curl 127.0.0.1:7878/`;
// ILLUS
export const SPAWN_BOUNDS = `F: FnOnce() -> T,
F: Send + 'static,`;
// ILLUS
export const DOCS_VIEW = `Create a new ThreadPool.|The size is the number of threads in the pool.|Panics|The new function will panic if the size is zero.`;
// ILLUS
export const UNROLLED = `Worker::new(0, receiver)
Worker::new(1, receiver)
Worker::new(2, receiver)
Worker::new(3, receiver)`;
// ILLUS
export const JOB_CAPTURES = `stream|stream|n`;
// ILLUS
export const EXEC_CALL = `pool.execute(…)`;
// ILLUS
export const FINISHED_CUT = `    Finished \`dev\` profile [unoptimized + debuginfo] target(s)`;
export const ILLUS: Record<string, string> = {
  HC_FOLD: 'S0101: handle_connection with its last ten lines (read the file, build the response, write it) folded under one chip, and the blank line after request_line dropped (trimmed)',
  SPAWN_ILL: 'S0102: the shape of a thread::spawn call (illustration)',
  CURL_SLEEP: "S0001/S0702: the request check.py makes, written with the video's port (illustration)",
  CURL_ROOT: "S0001/S0702: the request check.py makes, written with the video's port (illustration)",
  SPAWN_BOUNDS: "S0403: thread::spawn's bounds on its closure, as its docs give them (no std source here to copy from; trimmed to the bounds, outline A.7)",
  DOCS_VIEW: 'S0501: the doc comment as generated documentation would set it (illustration)',
  UNROLLED: 'S0602: the for loop unrolled, one line per id (illustration)',
  JOB_CAPTURES: 'S0604: three closures, each capturing something different: a stream, a stream and a number, nothing (illustration)',
  EXEC_CALL: "S0801: main's call to execute, its closure folded to an ellipsis (trimmed)",
  FINISHED_CUT: "S0404: cargo's Finished line without its build time (check.py records the time as T)",
};
