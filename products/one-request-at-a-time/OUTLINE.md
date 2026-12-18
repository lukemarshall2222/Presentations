# One Request at a Time *(working title)*
### A web server written by hand in Rust, in three parts: one request at a time, then a pool of threads, then a clean shutdown

*An outline for three videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "Final Project: Building a Multithreaded Web Server": `material/The-Rust-PL.pdf`, PDF pp. 407–433. Builder tags like *[p. 409]* name the source pages, for the builder only. Every program on screen was compiled with rustc/cargo 1.98.1 (edition 2024), and every server was run on a free local port and driven with curl 8.7.1. `check/check.py` rebuilds all 39 cases in a scratch folder, runs and stops the servers, and diffs against `check/expected/`: 39/39 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Three videos, each standalone.**
  - ***One Request at a Time*** (Part 1 here, ~11 min): what TCP and HTTP are; listening on a port; reading a request and what its lines mean; writing a response, then a real page; answering `/` and sending 404 for the rest; one missing backslash; tidying the branches; a slow request that holds up everyone behind it.
  - ***Next, Please*** (Part 2 here, ~12 min): a thread for every request, and why that has no limit; what a thread pool is; writing the call first and letting compiler errors name each missing piece; `FnOnce + Send + 'static`; `Worker`; a channel as the queue; `Arc<Mutex<Receiver>>`; the job type; the worker's loop; four at once, and what happens to the fifth.
  - ***When to Let Go*** (Part 3 here, ~10 min): Ctrl-C cuts a request off; how a worker takes a job and when its lock is released; why `while let` holds the lock too long; `Drop` for the pool; `join` needs ownership, and `drain`; joining isn't stopping; closing the channel; breaking out of the loop; reading a real shutdown; jobs already queued still get done.

  "Part 1", "Part 2" and "Part 3" are labels for the builder. No video says them, and none mentions another. Part 2 recaps the single-threaded server and threads; Part 3 recaps the server and the pool.
- **It never points at its source.** Not "the book", "chapter", "listing", or a page. No forward references: the source's pointers to async, to earlier chapters and to page numbers are dropped or answered on the spot.
- **Code, compiler messages and runs are exact,** as rustc 1.98.1 and curl print them today (Appendix A lists every difference from the printed text). Long messages are cropped to the lines being read and labelled *output trimmed*. Code that isn't in the source is tagged *for example*; anything drawn that isn't real output is tagged *illustration*.
- **Runs whose order changes are labelled on screen** *one run; yours will differ*, and come from `check/samples/`. Times are measured by `check.py` to the nearest second (or "under 1 s").
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, except Part 2, which has two, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No signature device repeats within a video, across the three, or from earlier outlines in `products/` (grepped; Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:** `dotGrid`, the operating system's table of open connections (S2-2); `checkerboard`, a page that arrived with nothing in it (S4-1); `lightLeak`, the first real page coming in (S4-2); `blur`, the request lines nobody reads any more (S5-1); `curves`, three browser tabs darkening for each second they wait (S6-3); `grayscale`, the time lost by everyone in the queue (S7-1).
  - **Part 2:** `brightness`, four threads started and waiting (S0-2); `filmBurn`, a server spent on threads, burning out (S2-2); `longShadows`, the calls we wrote first, casting the shape of the code they need (S3-2); `barrelDistortion`, a lens over `spawn`'s bounds (S4-3); `hue`, one hue per worker id, for telling them apart (S5-3); `outline`, each wrapper round the receiver (S6-3).
  - **Part 3:** `radialProgressiveBlur`, one line in focus: how a worker takes a job (S1-2); `tvSignalOff`, a server that's still on and will never show anything again (S4-1); `shatter`, a poisoned lock (S4-3); `regionBlur`, every line of a run but the one being read (S5-1); `radialWipe`, five seconds on the one worker's clock (S5-3); `saturation`, a response delivered whole, or not at all (S5-4).
- **JS animation devices** (from `JS_ANIMATION_CAPABILITIES.md`, chapter 21's pool; each used once, for one meaning):
  - **Part 1:** D07 globe, an arc that leaves this computer and lands on it again: `127.0.0.1` (S1-2); Rough.js hand-drawn map (untried), the `match` as a sketched road map, one road per arm (S6-1); Rapier marble run (untried), the accept loop as one single-file track, where a slow marble holds up the rest (S6-2).
  - **Part 2:** T02 instances, a field of 10,000 threads rising, one per request (S2-2); D3 treemap as Rapier blocks, shaken (untried), the crate's code shaken, and the pool's blocks standing alone (S4-1); D12 city, the crate as a treemap that rises to the size of each body, with `execute` a flat empty plot (S4-4).
  - **Part 3:** D3 pack → Matter.js fall (untried), the process removed by Ctrl-C and everything inside it falling, a half-served page with it (S0-1); Matter.js jelly label (untried), the `MutexGuard` as a soft band stretched over the lines it outlives (S2-2); T18 terrain, the ground still to explore (S6-2).
- **Mono rules:** ⇒ never ⟹. Check `::`, `||`, `&[..]`, `\r\n`, `'static`, `<_>`, `{http_request:#?}` and rustc's gutter in JetBrains Mono. Ligatures stay off, so that `||` reads as two bars and `..` stays two dots.

---

## 0. Production frame

| | Part 1 · *One Request at a Time* | Part 2 · *Next, Please* | Part 3 · *When to Let Go* |
|---|---|---|---|
| **Target runtime** | ≈ 11 min: S0–S7, 21 beats | ≈ 12 min: S0–S8, 24 beats | ≈ 10 min: S0–S6, 20 beats |
| **Assumed audience** | Writes ordinary Rust: functions, `String` and `&str`, `Vec`, iterators and closures, `Result`, `Option`, `unwrap`, `match`. Has used a browser; knows nothing of HTTP. | Same. Threads, `move` closures, channels, `Arc` and `Mutex` each get a short recap where they're needed. | Same, and has met `Drop` and `Option::take`. The server and the pool get a two-beat recap. |
| **Thesis** | A web server is a loop over connections. Each connection brings a few lines of text, and gets a few lines back: a status, a length, a body. Forty lines of Rust do it. But a loop does one connection at a time, so one slow request makes everyone behind it wait. | A thread per request has no limit, and can be used to exhaust the machine. A pool keeps a fixed number of threads, started early, and a single queue of jobs between them: a channel whose receiving end the workers share, one at a time, behind a lock. The design comes from writing the call first and letting each compiler error name the next piece. | Shutting down cleanly is a matter of what lets go, and when. A worker's lock must be released at the end of its statement, not at the end of a block. The pool must drop its sender before it waits for its threads, and the threads must treat the closed channel as the signal to stop. Then the work in hand gets finished, and nothing is cut off. |
| **One-line answer** | One loop, one connection at a time. | A fixed number of workers, and one queue. | Close the door first, then wait for everyone to finish. |

**Terminology** (say each once, where it first appears):
- **Part 1:** protocol; request, response; client, server; TCP; HTTP; IP address; port; bind; listener; stream; connection; buffer, buffered reader; header; method, `GET`; path, URI; CRLF (carriage return, line feed); status line, status code, reason phrase; body; `Content-Length`; 200 OK; 404 NOT FOUND; string slice; single thread.
- **Part 2:** thread; spawn; closure, `move`; denial of service; thread pool; job; queue; interface; library crate; compiler-driven development; `usize`; `Fn`, `FnMut`, `FnOnce`; `Send`; `'static`; assert, panic; doc comment; `JoinHandle`; capacity; worker; channel, sender, receiver; multiple producer, single consumer; `Arc` (reference count); `Mutex` (lock); type alias; trait object (`dyn`); block, wait; poisoned lock.
- **Part 3:** process; Ctrl-C; guard (`MutexGuard`); temporary value; `while let`; `Drop`; join; `drain`; double panic; `take` (on an iterator, and on an `Option`); closed channel; `break`; graceful shutdown; crate (crates.io).

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`): ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6; blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:** keywords violet; types and traits teal; values and literals gold; functions and methods blue; compiler errors and panics red; successful runs green; terminal panels on a darker ground (#101216).
- **Worker colours, fixed for Parts 2 and 3:** worker 0 blue, worker 1 teal, worker 2 gold, worker 3 violet; the main thread cream #f3efe6. Output lines carry a small tab in the colour of the thread that printed them.
- **Request tokens** (drawings only): `/` a plain round token, `/sleep` a token with a small clock face, any other path a token with a question mark. Shape, not colour, tells them apart.
- **Recurring elements, all three parts:**
  1. the Rust code card;
  2. the terminal card, used for both the server's output and curl's;
  3. the compiler message card, laid out as rustc prints it;
  4. the countdown ring;
  5. **the browser card:** a plain browser window, address bar `127.0.0.1:7878/…`, that shows exactly what came back: a page, a blank, or an error line. Its tab title is the page's `<title>`, `Hello!`.
- **World: a barber's shop, used lightly.** Part 1 has one chair. Part 2 has four chairs and one waiting bench, with a single brass bell on the bench: only the barber holding the bell may call the next customer (the lock). Part 3 is closing time: the door sign, the bench, the aprons on their hooks. The shop appears only where it shows the mechanism; code, terminals and compiler messages stay plain. No earlier outline uses a barber's shop (grepped). The suggested telephone exchange was dropped: *Purpose-Built* part 10 is built on a switchboard (Appendix D).
- **Never more than about 4 lines of text** besides a code, terminal, compiler or browser card.

### Running examples (`check/cases`, outputs in `check/expected`, order-varying runs in `check/samples`)

| Case | What it shows |
|---|---|
| `p1_listen` | The listener alone: server prints `Connection established!`; curl gets `curl: (56) Recv failure: Connection reset by peer`. |
| `p1_listen_twice` | A second copy on the same port panics: ``called `Result::unwrap()` on an `Err` value: Os { code: 48, kind: AddrInUse, message: "Address already in use" }``. |
| `p1_request` | `Request: [...]` for curl (4 lines), for the source's Firefox request replayed over a raw socket (14 lines), and for `/test`. curl: `Empty reply from server`. |
| `p1_ok` | The 19 bytes `HTTP/1.1 200 OK\r\n\r\n`. Build warns ``unused variable: `http_request` ``. |
| `p1_html` | `HTTP/1.1 200 OK`, `Content-Length: 176`, the page; `/something-else` gets the same page. |
| `p1_validate` | `/` gets the page; `/something-else` gets `curl: (52) Empty reply from server`. |
| `p1_404`, `p1_refactor` | `/foo` gets `HTTP/1.1 404 NOT FOUND`, `Content-Length: 206`, the Oops page. |
| `p1_404_as_printed` | The 404 code exactly as printed, missing one `\`: 220 body bytes sent against a length of 206; curl's copy ends at `  </`. |
| `p1_match_string` *(for example)* | `match request_line` without `&…[..]`: E0308, ``expected `String`, found `&str` ``, with help `.as_str()`. |
| `p1_sleep` | `/sleep`, then `/` 0.2 s later: both answered after 5 s. |
| `p1_three_slow` *(for example)* | Three `/sleep` requests 0.1 s apart: answered after 5, 10 and 15 s. |
| `p2_spawn_each` | A thread per connection: `/` answered in under 1 s while `/sleep` takes 5. |
| `p2_cc1`…`p2_cc4` | The compiler-driven errors: E0433 ``cannot find type `ThreadPool` in this scope``; E0599 ``no associated function or constant named `new` ``; E0599 ``no method named `execute` ``; then it builds (two unused-variable warnings) and curl gets `Connection reset by peer`. |
| `p2_zero` *(for example)* | `ThreadPool::new(0)`: `assertion failed: size > 0`. |
| `p2_handles`, `p2_workers`, `p2_channel`, `p2_arc_mutex` | The in-between versions build, with warnings. |
| `p2_receiver_moved` | E0382 ``use of moved value: `receiver` ``, ``value moved here, in previous iteration of loop``. |
| `p2_arc_mutex_as_printed` | The `Arc` version exactly as printed, with a stray `xs`: ``error: expected `;`, found keyword `for` ``. |
| `p2_fn_not_fnonce` *(for example)* | `Fn` in place of `FnOnce`: E0507 ``cannot move out of `stream`, a captured variable in an `Fn` closure``. |
| `p2_no_send`, `p2_no_static` *(for example)* | Without `Send`: E0277 `` `F` cannot be sent between threads safely``; without `'static`: E0310. Not on screen; checks of the narration. |
| `p2_pool` | The working pool: dead-code warnings; six jobs spread over the workers (sample: 0, 1, 3, 2, 0, 1); `/` in under 1 s while `/sleep` runs. |
| `p2_five_slow` *(for example)* | Four `/sleep` at once, then `/`: all five answered after 5 s. |
| `p3_ctrl_c` *(for example)* | SIGINT during `/sleep`: curl `Empty reply from server`. |
| `p3_while_let` | The `while let` worker: `/` after 5 s; both jobs by the same worker (sample: worker 2 twice). |
| `p3_unlock` *(for example)* | `Mutex::unlock(guard)` on stable: E0599, no such function. |
| `p3_drop_ref` | `for worker in &mut self.workers` and `join`: E0507 ``cannot move out of `worker.thread` which is behind a mutable reference``. |
| `p3_drain_hangs` | `drain` only, `take(2)`: two pages, `Shutting down.`, `Shutting down worker 0`, then still running after 8 s. No warnings. |
| `p3_sender_late` *(for example)* | Sender dropped after the joins: still running after 8 s. |
| `p3_sender_only` *(for example)* | Sender dropped, worker loop still `recv().unwrap()`: `RecvError`, three `PoisonError { .. }`, main's `Any { .. }`; exit 101. |
| `p3_shutdown` | The finished server with `take(2)`: two pages, exit 0, third request refused. All four `disconnected`, joins 0–3 in order. |
| `p3_one_worker` *(for example)* | `ThreadPool::new(1)`, `/sleep` then `/`: main shuts down while `/` waits in the queue; `/` still gets its page, after 5 s. |
| `p3_shutdown_slow` *(for example)* | Shutdown during `/sleep`: the slow request still gets 200 after 5 s, then exit 0. |

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S2.3, Twice on one port.** Start the server, then a second copy. What happens to the second? *(It panics at once: address already in use.)*
  2. **S4.3, Asking for something else.** The server sends `hello.html`. What does `/something-else` get? *(The same page. Nothing reads the request.)*
  3. **S6.3, Three slow ones.** Three `/sleep` requests a fraction of a second apart. How long does the third wait? *(15 s.)*
- **Part 2:**
  1. **S4.5, Why not `Fn`?** `execute` asks for `Fn`. Does `main` still compile? *(No: the closure gives `stream` away, so it can only run once.)*
  2. **S7.2, Four slow ones.** Four `/sleep` requests, then `/`. How long does `/` take? *(5 s: all four workers are busy.)*
- **Part 3:**
  1. **S2.1, `while let`.** The shorter loop compiles. `/sleep`, then `/`. How long does `/` take? *(5 s: the lock is held while the job runs.)*
  2. **S4.3, The unwrap at the end.** The sender is dropped, but the worker still unwraps `recv`. What happens? *(Every thread panics: one error, three poisoned locks, and main.)*
  3. **S5.3, One worker, one waiting.** One worker asleep on `/sleep`, `/` in the queue, and the pool shutting down. Does `/` get its page? *(Yes, after 5 s. Closing the channel keeps what's already in it.)*

---

# PART 1 · *One Request at a Time* (~11 min)

*Effects:* `dotGrid` (S2-2), `checkerboard` (S4-1), `lightLeak` (S4-2), `blur` (S5-1), `curves` (S6-3), `grayscale` (S7-1). *JS devices:* D07 globe (S1-2), Rough.js hand-drawn map, untried (S6-1), Rapier marble run, untried (S6-2).

## S0. Cold open (~0.8 min) *[pp. 407–408]*

**S0.1: What a server does**
- You type an address into a browser, and a page appears. Between those two moments, a few lines of plain text travel to a program, and a few lines travel back. That program is a web server. Let's write one, in about forty lines of Rust, with nothing but the standard library. Real projects use ready-made crates for this. Here the point is to see every byte, and then to find out why a server that does one thing at a time isn't good enough.
- *On screen:* the browser card with the finished page, "Hello!", "Hi from Rust"; then the request's first line and the response's first line side by side.

*Animation, slide S0-1*
- The browser card, empty. On "You type an address", `127.0.0.1:7878` types into its address bar. On "a few lines of plain text", a thin strip of text, `GET / HTTP/1.1` and three short lines, slides out of the window's right edge, across a gap, into a plain box labelled *server*.
- On "a few lines travel back", a longer strip returns: `HTTP/1.1 200 OK`, `Content-Length: 176`, then the HTML. As it enters the window, its tags are seen to turn into the page: `<h1>Hello!</h1>` sets as the big heading, `<p>` as the line under it.
- On "about forty lines", the server box opens into a code card and its gutter counts up to 40 while the lines scroll past too fast to read. End state: the page, the two strips, the closed box.

**S0.2: Title**
- Title "One Request at a Time"; subtitle "a web server, from the bytes up".
- *On screen:* the title card.

*Animation, slide S0-2*
- A barber's shop at night, seen through its window: one chair under one lamp, the barber's world's first appearance. The title is lettered in gilt on the glass.
- The lamp warms up; the chair turns slowly to face us and stops. Nothing else moves.

## S1. Two protocols (~1.1 min) *[p. 408]*

**S1.1: TCP and HTTP**
- Two protocols are involved. A protocol is an agreed format for a conversation, and both of these have the same shape: a client sends a request, and a server sends back a response. TCP is the lower one. It gets bytes from one computer to another, all of them, in order, and it doesn't care what they mean. HTTP sits on top. It says what a request and a response look like. HTTP almost always travels over TCP, and we'll handle the raw bytes of both ourselves.
- *On screen:* "TCP: gets the bytes there, in order"; "HTTP: says what they mean"; *client* ⇄ *server*.

*Animation, slide S1-1*
- A client box and a server box, joined by a clear tube. On "gets bytes from one computer to another", the request travels through the tube as a row of plain two-digit hex pairs, `47 45 54 20 2F …`, every one arriving and none overtaking another.
- On "doesn't care what they mean", the hex row sits in the tube, unlabelled. On "HTTP sits on top", the same row flips, pair by pair, into readable characters, and three brackets snap under them: *method*, *path*, *version*.
- End state: one row of text with its three labels, still inside the tube.

**S1.2: This computer, door 7878**
- Our server will listen at one twenty-seven, zero, zero, one, colon, seventy-eight seventy-eight. The first part is an IP address that always means this computer, whichever computer you're on. The number after the colon is a port: one of many numbered doors into the same machine. Web servers don't normally use this one, so it won't clash with anything you have running. And on a phone keypad, seventy-eight seventy-eight spells rust.
- *On screen:* `127.0.0.1:7878`, with *this computer* under the first part and *port* under the second; a phone keypad.

*Animation, slide S1-2*
- D07 globe: a turning wireframe globe, with a few gold arcs leaving cities for other cities, as TCP connections do. One point is marked *you*.
- On "always means this computer", an arc leaves *you*, rises, and comes down again on the very same point: a loop with no second end. The globe stops turning, and the loop is labelled `127.0.0.1`.
- On "phone keypad", the globe gives way to a keypad; the keys 7, 8, 7, 8 press in turn, and the letters R, U, S, T on them light. End state: the address and its two labels.

## S2. Listening (~1.9 min) *[pp. 408–409]*

**S2.1: A listener on the port**
- Make a new project called hello, and start with this. TcpListener bind sets up a listener at that address. Taking a port to listen on is called binding to it. It returns a Result, because it can fail, and for now we unwrap it, so the program stops if it does. Then incoming gives us the connections as they arrive, one stream at a time. A stream is an open connection between one client and our server. And a connection is the whole exchange: the client connects, the server answers, and the connection is closed.
- *On screen:*
  ```rust
  use std::net::TcpListener;

  fn main() {
      let listener = TcpListener::bind("127.0.0.1:7878").unwrap();

      for stream in listener.incoming() {
          let stream = stream.unwrap();

          println!("Connection established!");
      }
  }
  ```

*Animation, slide S2-1*
- The code types on. Beside it, a plain wall with a row of small numbered doors; the one marked 7878 is shut.
- On "binding to it", the `bind` call lights, and door 7878 swings open and stays open: the listener, waiting. On "one stream at a time", a short pipe runs from a client icon to the open door and the `for` line lights.
- On "the whole exchange", the pipe goes through one cycle: a pulse in, a pulse out, and the pipe pinches shut. End state: the code, the open door, no pipe.

**S2.2: Attempts, not connections**
- Each stream is unwrapped as well, because what incoming really gives us are connection attempts, and an attempt can fail. For one thing, the operating system limits how many connections can be open at once. Run it, and connect. We'll use curl, a command line tool that makes one request and prints exactly what comes back. The server prints: connection established. Curl gets nothing, and reports that the connection was reset. We sent no answer, and the stream was dropped at the end of the loop, which closed it. A browser may show that message several times over: it asks for a small icon for its tab, it opens spare connections early, and it retries when nothing comes back.
- *On screen:* the server's terminal, `Connection established!`; curl's terminal, `curl: (56) Recv failure: Connection reset by peer`.

*Animation, slide S2-2*
- `dotGrid` (its only use): the operating system's table of open connections, a field of small dim dots. On "connection attempts", dots light one after another as attempts become connections. On "limits", a ruled edge is drawn round the field; one more attempt lands outside it and shows red.
- On "Run it", the two terminals slide up below. The server's line prints on "connection established".
- On "dropped at the end of the loop", the loop's closing brace lights, the newest dot goes dark, and curl's line types. End state: two terminals, one dark dot.

**S2.3: Twice on one port** *(pause beat)*
- Suppose the server is running, and in another terminal you start a second copy. Both want port seventy-eight seventy-eight. What happens to the second one?
- 4 s.
- It stops at once. Binding fails: address already in use. And the unwrap turns that error into a panic. Only one program can listen on a port. So as you work, stop the server with control C before you start the new version.
- *On screen:* two terminals, the left one running; then the right one's panic, ``called `Result::unwrap()` on an `Err` value: Os { code: 48, kind: AddrInUse, message: "Address already in use" }`` (*this machine's code 48*).

*Animation, slide S2-3*
- Two terminals side by side: the left with the server running, a steady cursor; the right with `cargo run` typed and not yet entered. Stillness; the question and the ring.
- On "It stops at once", the right terminal prints the panic, and `AddrInUse` lights in it.
- On "control C", the left terminal's cursor gives way to `^C` and a fresh prompt. End state: one stopped server, one panic.

## S3. Reading the request (~1.8 min) *[pp. 409–411]*

**S3.1: Line by line**
- Now let's see what the client sends. Each stream goes to a new function, handle connection. It wraps a reference to the stream in a BufReader, a buffered reader: it reads in large chunks, and hands them out in small pieces. Its lines method splits the bytes at each newline and gives back every line as a Result, because the bytes might not be valid text, or the reading might fail. We unwrap each one. A request ends with an empty line, so we take lines until we reach one, and collect them into a vector. Then print it with the pretty debug format.
- *On screen:*
  ```rust
  fn handle_connection(mut stream: TcpStream) {
      let buf_reader = BufReader::new(&stream);
      let http_request: Vec<_> = buf_reader
          .lines()
          .map(|result| result.unwrap())
          .take_while(|line| !line.is_empty())
          .collect();

      println!("Request: {http_request:#?}");
  }
  ```

*Animation, slide S3-1*
- The method chain is laid out as a short assembly line, one station per call. On "large chunks", bytes pour into a small tank at the left, the buffer, in two big gulps.
- On "splits the bytes at each newline", a blade at `lines` cuts the flow into lengths, each length sealed in a thin `Result` shell. On "We unwrap each one", at `map` the shells crack and fall away.
- On "until we reach one", an empty length arrives at `take_while`, and a gate drops in front of it. On "collect", the finished lines stack into a vector. End state: the stacked lines, the closed gate.

**S3.2: What curl sent**
- Run it, and request the page again. Curl's request is four lines. The first says what it wants: GET, slash, HTTP one point one. The rest are headers: which host it's talking to, which program is asking, and what kinds of answer it accepts. A browser sends a good deal more. Here's a desktop browser's request, replayed to the same server. Ask for a different path, like slash test, and only the first line changes.
- *On screen:* the server's output for curl, `Request: [ "GET / HTTP/1.1", "Host: 127.0.0.1:7878", "User-Agent: curl/8.7.1", "Accept: */*", ]`; then the 14 lines for the replayed browser request (*a browser's request, replayed*); then `"GET /test HTTP/1.1"`.

*Animation, slide S3-2*
- The curl request prints in the terminal card. On "A browser sends a good deal more", the browser's request prints beside it, much longer.
- The two are aligned by header name: `Host` meets `Host`, `User-Agent` meets `User-Agent`, `Accept` meets `Accept`, while the browser's other ten lines fan out on the right with no partner.
- On "only the first line changes", a third request slides over the curl one; every line stays still except the first, which flips from `GET /` to `GET /test`. End state: three requests, one difference lit.

**S3.3: Three parts and a line ending**
- HTTP is text, with a fixed shape. The first line is the request line: a method, the path being asked for, and the version of HTTP. GET means the client is asking for something. The path is what HTTP calls a U R I, which for us is the same idea as a URL. Each line ends with a carriage return and a line feed, two characters, written backslash r, backslash n. The names come from typewriters: the carriage goes back to the margin, and the paper moves up a line. After the request line come the headers, then an empty line, and then a body. A GET request has no body.
- *On screen:* "Method Request-URI HTTP-Version CRLF", "headers CRLF", "message-body"; the curl request with each `\r\n` shown.

*Animation, slide S3-3*
- A typewriter, side view, with a sheet in it. `GET / HTTP/1.1` types along the sheet, the carriage moving left as each character strikes.
- On "the carriage goes back", the carriage slides back to the margin, and a small `\r` is printed where the line ended. On "the paper moves up", the platen turns one notch, and `\n` is printed beside it.
- The headers type on, each ending the same way. On "then an empty line", the carriage returns and the paper feeds once more on nothing: a blank line with its own `\r\n`, and the typewriter stops. End state: the sheet, every line end marked.

## S4. Writing a response (~1.8 min) *[pp. 411–413]*

**S4.1: Nineteen bytes**
- A response has the same shape. First a status line: the version, a status code, and a short reason phrase. Then headers, an empty line, and the body. Two hundred is the code for success. So the smallest successful answer is: HTTP one point one, two hundred, OK, and two line endings. Nineteen bytes. We send it with write all, which takes a slice of bytes, and as bytes turns the string into one. Writing can fail too, so we unwrap. Load the page now, and instead of an error, you get a blank page.
- *On screen:* "HTTP-Version Status-Code Reason-Phrase CRLF", "headers CRLF", "message-body"; `let response = "HTTP/1.1 200 OK\r\n\r\n";`, `stream.write_all(response.as_bytes()).unwrap();`; the 19 bytes that came back, `b'HTTP/1.1 200 OK\r\n\r\n'`.

*Animation, slide S4-1*
- The response string is set large, and on "Nineteen bytes" its characters lift into a row of small square chips, counted 1 to 19 underneath; the last four are `\r`, `\n`, `\r`, `\n`.
- On "write all", the chips stream into the browser card in one movement.
- On "you get a blank page", `checkerboard` (its only use): the browser card's page area shows the grey-and-white squares that mean *nothing here*, as an image editor shows an empty layer. The answer arrived; it had nothing in it. End state: a checkered page, `200 OK` in the tab.

**S4.2: A real page**
- Let's send a page. Put a file, hello dot html, in the project's folder, beside src, not inside it. It's a small HTML document, with a heading and a line of text. The server reads it into a string, and puts that in the body. It also adds one header, Content-Length: the size of the body in bytes, which tells the client how much to read. Run it, and there's your page. Curl shows all of it: the status line, the length, one hundred and seventy-six, an empty line, and the file.
- *On screen:* `hello.html`; the new lines of `handle_connection`:
  ```rust
  let status_line = "HTTP/1.1 200 OK";
  let contents = fs::read_to_string("hello.html").unwrap();
  let length = contents.len();

  let response = format!(
      "{status_line}\r\n\
       Content-Length: {length}\r\n\r\n\
       {contents}"
  );
  ```
  curl's output, `HTTP/1.1 200 OK`, `Content-Length: 176`, the HTML.

*Animation, slide S4-2*
- A small file tree, `hello/` with `Cargo.toml`, `src/` and the new `hello.html` set beside `src/`, not in it. On "reads it into a string", the file's text pours into the `contents` variable.
- On "Content-Length", a meter labelled 176 appears beside the browser card. On "Run it", the bytes arrive and fill the meter exactly to its mark.
- `lightLeak` (its only use): as the meter fills, warm light spills into the checkered page from its left edge, the checkerboard melts away, and `Hello!` and `Hi from Rust` settle in. End state: the page, the full meter.

**S4.3: Asking for something else** *(pause beat)*
- Now ask this server for a different path: slash something else. What comes back?
- 4 s.
- The same page. The server never looks at the request. It reads it, and then sends hello dot html to everyone. Even the compiler noticed: it warns that the request we collected is never used. A real server should answer that path with an error.
- *On screen:* `curl -i http://127.0.0.1:7878/something-else`; then the same `200 OK` and `Content-Length: 176`; then the build's warning, ``unused variable: `http_request` `` (*output trimmed*).

*Animation, slide S4-3*
- The curl command in the terminal card, and the browser card with `/something-else` in its address bar. Stillness; the question and the ring.
- On "The same page", the page appears exactly as before.
- On "never looks at the request", the request `GET /something-else HTTP/1.1` is shown entering `handle_connection`; a thin line follows it to `http_request`, and from there to nothing: no other line in the function lights. On "Even the compiler noticed", the warning card slides in beneath. End state: the page, the warning.

## S5. Choosing the response (~2.3 min) *[pp. 413–416]*

**S5.1: Only the first line**
- So let's look at the request. We only need its first line, so instead of collecting them all, take the next line from the iterator. That needs two unwraps: one for the Option, because there might be no line at all, and one for the Result inside it. If the line is exactly GET, slash, HTTP one point one, send the page. Otherwise, for now, do nothing. Ask for something else, and curl says: empty reply from server.
- *On screen:*
  ```rust
  let request_line = buf_reader
      .lines()
      .next()
      .unwrap()
      .unwrap();

  if request_line == "GET / HTTP/1.1" {
      // …the page, as before
  } else {
      // some other request
  }
  ```
  then `curl: (52) Empty reply from server`.

*Animation, slide S5-1*
- The curl request from S3-2 stands in a terminal card. On "only need its first line", `blur` (its only use) takes every line below the first out of focus: they're still there, and nobody reads them.
- On "two unwraps", the first line is shown packed as `Some(Ok("GET / HTTP/1.1"))`; the `Some` shell opens, then the `Ok` shell, and the bare string drops into `request_line`.
- On "do nothing", the `else` branch and its comment light, and curl's line types below. End state: one sharp line, the rest soft, the empty reply.

**S5.2: Not found**
- For any other request, send status four oh four, NOT FOUND, which means there's nothing at that path. And send a body too, so the browser has something to show: a second file, four oh four dot html, which says: Oops! Sorry, I don't know what you're asking for. Now slash foo gets the error page, and slash still gets hello.
- *On screen:* the `else` branch, `"HTTP/1.1 404 NOT FOUND"` and `"404.html"`; `404.html`; curl `/foo`: `HTTP/1.1 404 NOT FOUND`, `Content-Length: 206`, the Oops page.

*Animation, slide S5-2*
- The `if` and `else` as two drawers in one cabinet, labelled with their conditions. A request token for `/` slides into the top drawer, and the `hello.html` card inside flips face up.
- On "four oh four", a question-mark token for `/foo` slides into the bottom drawer, and a new card, `404.html`, is placed in it and flips face up: *Oops!*
- On "slash still gets hello", both drawers stand open, each showing its own card, and the browser card shows the Oops page with `404` in its tab. End state: two open drawers.

**S5.3: One missing backslash**
- One small trap hides in that code. The response is one string, split over three lines, and each line but the last ends in a backslash. In a Rust string, a backslash at the end of a line means: skip the line break, and the spaces after it. Leave one out, and the line break and thirteen spaces go into the response, in front of the page. But Content-Length still counts only the file. So the client reads two hundred and six bytes and stops, and the page's last fourteen characters never arrive. Curl's copy ends in the middle of a tag.
- *On screen:* the `format!` with the second `\` missing and circled; curl's output for `/foo`, ending in `  </` (*for example*).

*Animation, slide S5-3*
- The three-line string, with its line-end backslashes lit. On "Leave one out", the second backslash is lifted away, and in its place a line break and thirteen faint dots are drawn: the spaces that now belong to the string.
- On "still counts only the file", the body is laid out as a strip of bytes, and a ruler 206 long is laid under it from the strip's start. The fourteen dots at the front push the page 14 places right.
- On "never arrive", scissors close at the ruler's end and the last fourteen characters, `body>`, a line break, `</html>`, a line break, fall away. End state: curl's truncated copy, the gap at the end.

**S5.4: Say only what differs**
- The two branches repeat each other. Each reads a file and writes a response. Only two things differ: the status line and the file name. So let the if and the else give back just those two, as a tuple, and take the tuple apart with a pattern in the let. The reading and the writing then happen once, below. There's one place to change, and the difference between the cases is plain to see. And that's the whole server: about forty lines. It answers slash with a page, and everything else with four oh four.
- *On screen:*
  ```rust
  let (status_line, filename) = if request_line == "GET / HTTP/1.1" {
      ("HTTP/1.1 200 OK", "hello.html")
  } else {
      ("HTTP/1.1 404 NOT FOUND", "404.html")
  };

  let contents = fs::read_to_string(filename).unwrap();
  let length = contents.len();
  ```

*Animation, slide S5-4*
- The two branches stand side by side. On "repeat each other", one slides over the other; lines that are identical line up exactly and turn dim, and only two tokens on each stay bright: the status line and the file name.
- On "once, below", the dim lines peel off together and drop beneath the `if`, and each branch closes up to a single line, a pair in brackets.
- On "take the tuple apart", `(status_line, filename)` is written in front of the `if`, and the two halves of whichever pair is chosen fly into the two names. End state: the refactored code.

## S6. One at a time (~1.9 min) *[pp. 415–417]*

**S6.1: A slow path**
- Now let's see what this server does with a slow request. Add a third case, slash sleep, which waits five seconds before it sends the page, as if it had real work to do. With three cases, a match is tidier than if and else. One detail: the match is on a string slice of the request line: ampersand, request line, square brackets, dot dot. The patterns are string literals, which are slices, and match won't borrow the String for you, the way double equals does. Leave that out, and the compiler says: expected String, found ampersand str.
- *On screen:*
  ```rust
  let (status_line, filename) = match &request_line[..] {
      "GET / HTTP/1.1" => ("HTTP/1.1 200 OK", "hello.html"),
      "GET /sleep HTTP/1.1" => {
          thread::sleep(Duration::from_secs(5));
          ("HTTP/1.1 200 OK", "hello.html")
      }
      _ => ("HTTP/1.1 404 NOT FOUND", "404.html"),
  };
  ```
  and, without `&…[..]`, the E0308 lines ``expected `String`, found `&str` `` and the help `match request_line.as_str()` (*for example*; *output trimmed*).

*Animation, slide S6-1*
- Rough.js hand-drawn map (untried): the `match` drawn as a sketched road map on the dark slide, in pencil-white strokes. A crossroads labelled `match`. On the first arm, a straight road is drawn on to a small house labelled `hello.html`.
- On "slash sleep", a second road is drawn on: it winds through five hairpin bends, one per second, and arrives at the same house. On the `_` arm, a third road runs to a dead end with a signpost, `404.html`.
- On "won't borrow the String for you", a cart shaped like a `String` reaches the crossroads, is too wide for the roads, which are drawn `&str` wide, and is turned back as the compiler's line appears. End state: the sketched map, three roads.

**S6.2: Stuck behind**
- Start the server. Request slash sleep, and straight after it, request slash. Slash is the quickest page there is, and it takes five seconds. The server has one thread, and its loop finishes one connection completely before it even accepts the next. So slash sat waiting behind the slow one the whole time. If requests keep coming, and some of them are slow, everyone waits.
- *On screen:* two curl terminals; `/sleep` answered after 5 s; `/` answered after 5 s.

*Animation, slide S6-2*
- Rapier marble run (untried): the program's loop as a marble track, single file. One entry chute (accepting), one section marked `handle_connection`, one exit. Marbles are connections, drawn with the request tokens' faces.
- On "Request slash sleep", the clock-faced marble enters the section and settles into a dip, where a small gate holds it; the gate's counter counts the seconds from the frame. On "straight after it", the plain round marble rolls in behind it and comes to rest against it. More marbles gather in the chute.
- On "it takes five seconds", the counter reaches 5, the gate drops, and both marbles roll out together. End state: the empty track, two times, 5 s and 5 s.

**S6.3: Three slow ones** *(pause beat)*
- Three people request slash sleep, a fraction of a second apart. How long does the third one wait for its page?
- 4 s.
- Fifteen seconds. Five for the first, ten for the second, and fifteen for the third. Each one waits for everyone ahead of it, because there's only one thread doing the work.
- *On screen:* three curl lines for `/sleep`; then answered after 5 s, 10 s, 15 s (*for example*).

*Animation, slide S6-3*
- Three browser cards in a row, each with `/sleep` in its address bar and a spinner. Stillness; the question and the ring.
- On "Fifteen seconds", time runs, and `curves` (its only use) pulls each waiting card's tone curve down a step for every second it's still waiting. The first comes back to full brightness with its page at 5, the second at 10; the third has grown darkest by the time it springs back at 15.
- End state: three pages, three times under them.

## S7. Close (~0.5 min) *[pp. 415–417]*

**S7.1: One at a time**
- So that's a web server, written from the bytes up. It listens on a port, reads the first line of each request, chooses a status and a file, and writes back a response that says how long it is. And it does all of that one request at a time. Fixing that means working on several requests at once. Async code is one way. The other common way is a pool of threads, each taking the next request as soon as it's free.
- *On screen:* "listen ⇒ read the first line ⇒ choose ⇒ write"; the server's code, small.

*Animation, slide S7-1*
- The barber's shop from the title (callback to S0-2), by day. One chair, one customer in it, and a queue of customers along the pavement outside.
- On "one request at a time", `grayscale` (its only use) drains the colour from the queue outside, person by person from the door outward: the time they're losing. The chair and its customer stay in colour.
- On "a pool of threads", three more chairs are sketched in thin outline beside the first, empty and unlit. End state: one lit chair, three outlines, a grey queue.

---

# PART 2 · *Next, Please* (~12 min)

*Effects:* `brightness` (S0-2), `filmBurn` (S2-2), `longShadows` (S3-2), `barrelDistortion` (S4-3), `hue` (S5-3), `outline` (S6-3). *JS devices:* T02 instances (S2-2), D3 treemap as Rapier blocks, shaken, untried (S4-1), D12 city (S4-4).

## S0. Cold open (~0.6 min) *[pp. 415–417]*

**S0.1: Five seconds for the fastest page**
- Here's a small web server, written by hand in Rust. It answers slash with a page, and slash sleep with the same page after five seconds, as a stand-in for slow work. Request slash sleep and then slash, and slash takes five seconds too. The server handles one connection at a time, so the quick request waits behind the slow one. Let's fix that, by giving the server a fixed team of threads to share the work.
- *On screen:* two curl lines; `/sleep` answered after 5 s, `/` answered after 5 s.

*Animation, slide S0-1*
- The barber's shop, the world's first appearance in this video: one chair, and a customer in it under a dryer hood with a five-second dial on it. In the doorway, a second customer who only wants a trim.
- The dial runs from 0 to 5, and the man in the doorway doesn't move for any of it; the two curl times print under the picture as each customer leaves.
- On "a fixed team", three more chairs slide in beside the first. End state: four chairs, two times.

**S0.2: Title**
- Title "Next, Please"; subtitle "a thread pool for a web server, built one error at a time".
- *On screen:* the title card.

*Animation, slide S0-2*
- The four chairs in darkness, with a mirror behind each. `brightness` (its only use) brings up the lamp over each chair in turn, 0, 1, 2, 3: four threads, started and waiting.
- The title is on the last mirror to light. Nothing else moves.

## S1. Where we start (~0.9 min) *[pp. 408–416]*

**S1.1: The server so far**
- First, what we have. Main binds a listener to a port, and loops over the incoming connections. Each one goes to handle connection, which reads the request's first line, chooses a status line and a file, and writes back a response: two hundred with the page, or four oh four with an error page. The slash sleep case sleeps five seconds first. All of it runs on the main thread.
- *On screen:* `main` and `handle_connection`, small.

*Animation, slide S1-1*
- The two functions as code cards. A highlight bar runs down `main`'s loop, jumps into `handle_connection`, runs down it, and comes back to the loop: one request, one trip.
- On "the slash sleep case", the bar stops on `thread::sleep` and waits there, filling like a progress bar, before it moves on.
- On "the main thread", the bar's whole path is drawn as a single cream line, which never forks. End state: the two cards, one line.

**S1.2: Threads, briefly**
- A thread is a separate line of execution inside the same program, and several can run at the same time. thread spawn starts one, and runs the closure you give it on the new thread. A closure can use values from the code around it, and a thread's closure must own what it uses, because the thread may outlive the code that started it.
- *On screen:* `thread::spawn(move || { … })` (*illustration*).

*Animation, slide S1-2*
- A single cream line runs left to right. On "thread spawn starts one", it splits at a point marked `spawn`, and an orange line runs on beside it.
- On "the closure you give it", a small closure card rides down the new line, with a captured value clipped to it.
- On "must own what it uses", the clip is shown to belong to the card, not to the cream line, which ends a little later while the orange one carries on. End state: two lines, one ending first.

## S2. A thread for every request (~1.0 min) *[pp. 417–418]*

**S2.1: One line**
- The quickest fix is one line. Wrap the call in thread spawn, so that each connection gets a thread of its own. Same test as before: slash sleep, then slash. Now slash comes back in under a second, while slash sleep is still sleeping.
- *On screen:*
  ```rust
  for stream in listener.incoming() {
      let stream = stream.unwrap();

      thread::spawn(|| {
          handle_connection(stream);
      });
  }
  ```
  `/` answered in under 1 s; `/sleep` answered after 5 s.

*Animation, slide S2-1*
- The S1-1 bar again (callback), now on the new loop. On "a thread of its own", each time the bar passes `thread::spawn` a new line branches off it, carrying one request token, and the bar goes straight back to the top of the loop.
- On "slash sleep, then slash", the clock-faced token's branch stalls on `sleep`; the round token's branch, started a moment later, runs past it and ends first.
- End state: two branches, the shorter one finished, the two times.

**S2.2: No limit**
- But there's no limit. Every connection makes a new thread, and every thread costs memory, and work for the operating system. Ten requests, ten threads. Ten million requests, from someone who means harm, and the server spends everything it has on threads, and stops answering anyone. That's called a denial of service attack. We want a fixed number of threads, chosen in advance.
- *On screen:* "one connection ⇒ one thread"; "no limit".

*Animation, slide S2-2*
- T02 instances: a flat field of 10,000 small dark blocks, each a thread that could be started. On "Ten requests, ten threads", ten blocks near the front rise and glow gold.
- On "Ten million requests", a wave sweeps out from those ten across the whole field to the horizon, every block rising as it passes, until the field is a solid gold plain.
- On "stops answering anyone", `filmBurn` (its only use) opens at the centre of the plain and burns outward until the field is gone. End state: the dark ground, and the line "a fixed number, chosen in advance".

## S3. A pool (~1.3 min) *[pp. 417–418]*

**S3.1: Four chairs, one bench**
- That's a thread pool: a group of threads, started in advance, waiting for work. Jobs wait in a single queue. A free thread takes the next job, does it, and comes back for another. With four threads, four requests can be served at once, and a fifth waits in the queue, but only until one of the four is free. Picture a barber's shop with four chairs and one bench: whoever finishes first calls the next customer.
- *On screen:* "a pool: N threads, started early"; "one queue"; "take the next job ⇒ do it ⇒ come back".

*Animation, slide S3-1*
- The shop from above: four chairs in a row, a bench by the door with three customers on it, in order.
- On "takes the next job", the barber at chair 2 finishes; his customer leaves, and the first on the bench moves to chair 2. The bench shuffles up.
- On "a fifth waits", the bench holds one; on "whoever finishes first", chair 4 frees and calls him. End state: four full chairs, an empty bench.

**S3.2: Write the call first**
- Before building it, decide how it should look to the code that uses it, and write that code first, as you wish it were. ThreadPool new, with four threads. Then, for each connection, pool dot execute, with a closure: the same shape as thread spawn, so switching from one to the other is a small change. This won't compile yet. That's the plan: let the compiler tell us what's missing, one error at a time.
- *On screen:*
  ```rust
  let pool = ThreadPool::new(4);

  for stream in listener.incoming() {
      let stream = stream.unwrap();

      pool.execute(|| {
          handle_connection(stream);
      });
  }
  ```

*Animation, slide S3-2*
- The `thread::spawn` line from S2-1 changes in place to `pool.execute`, and `let pool = ThreadPool::new(4);` types in above the loop.
- On "as you wish it were", `longShadows` (its only use): the two new calls, `ThreadPool::new(4)` and `pool.execute`, cast long shadows to the right across an empty, unlabelled panel: the shape of the code they'll need, not yet written.
- On "one error at a time", the empty panel gains its name, `src/lib.rs`, and nothing else. End state: the code, and the shadows on an empty file.

## S4. Let the compiler drive (~2.8 min) *[pp. 417–420]*

**S4.1: Error one: no such type**
- Run cargo check. Error: cannot find type ThreadPool in this scope. Fair enough. A pool of threads has nothing to do with web pages, so it goes in a library: a new file, src slash lib dot rs, with the simplest definition there is, a public struct with no fields. Main brings it in with use, hello, ThreadPool. Hello is the crate's name. Now the crate has a library and a program, and any other program could use the pool too.
- *On screen:*
  ```text
  error[E0433]: cannot find type `ThreadPool` in this scope
    --> src/main.rs:11:16
     |
  11 |     let pool = ThreadPool::new(4);
     |                ^^^^^^^^^^ use of undeclared type `ThreadPool`
  ```
  `pub struct ThreadPool;` in `src/lib.rs`; `use hello::ThreadPool;` in `src/main.rs`.

*Animation, slide S4-1*
- The compiler message types on. On "it goes in a library", D3 treemap as Rapier blocks, shaken (untried): the finished crate is laid out as a treemap of solid blocks on a tabletop, each block's area the number of lines in that item of the finished code (computed): in one bay `main` and `handle_connection`; in the other `ThreadPool`, `new`, `execute`, `Worker`, `Job`. The only joint between bays runs from `main` to `ThreadPool`.
- On "nothing to do with web pages", the table is shaken hard. The `src/main.rs` blocks rock and lean on their joint; the `src/lib.rs` blocks rattle, and stay standing as one.
- On "any other program could use the pool", `src/main.rs`'s bay is lifted off the table altogether, and `src/lib.rs`'s blocks don't move. End state: the library standing alone, and the one-line struct.

**S4.2: Errors two and three**
- Check again. No associated function named new. So write the simplest new: it takes a size and returns a ThreadPool. The size is a u-size, because a negative number of threads makes no sense, and because it will be the length of a collection, which is what u-size is for. Check again. No method named execute. One error at a time, the compiler is reading our wish list back to us.
- *On screen:* the two E0599 messages, ``no associated function or constant named `new` found for struct `ThreadPool` `` and ``no method named `execute` found for struct `ThreadPool` ``, each with its caret line; `pub fn new(size: usize) -> ThreadPool { ThreadPool }`.

*Animation, slide S4-2*
- The two calls from S3-2 are written on a small checklist card, pinned at the left: `ThreadPool`, `new`, `execute`. The first already has a tick.
- On "No associated function named new", the message's caret is drawn out as a line to the second item, which is ticked once the stub types in. On "No method named execute", the same: the caret's line reaches the third item, still unticked.
- End state: a list with two ticks and one waiting, and the third message.

**S4.3: Borrowing spawn's bounds**
- execute takes a closure. But what kind? A closure parameter is bounded by one of three traits: Fn, FnMut, or FnOnce. We'll be handing this closure on to thread spawn, so look at what spawn asks of its closure: FnOnce, Send, and tick static. FnOnce, because a request's job runs only once. Send, because the closure goes to another thread. And tick static, because nobody knows how long that thread will keep it. So execute asks for the same. The brackets after FnOnce are there even though the closure takes no arguments.
- *On screen:* spawn's bounds, `F: FnOnce() -> T`, `F: Send + 'static`; then
  ```rust
  pub fn execute<F>(&self, f: F)
  where
      F: FnOnce() + Send + 'static,
  {
  }
  ```

*Animation, slide S4-3*
- `thread::spawn`'s signature, small, in a code card. `barrelDistortion` (its only use): a round lens moves along it, and under the lens each bound swells in turn as it's named: `FnOnce`, `Send`, `'static`.
- On "So execute asks for the same", the three bounds are lifted out of spawn's line one by one and set into `execute`'s `where` clause, in the same order.
- On "The brackets", the `()` after `FnOnce` pulses. End state: `execute`'s signature, empty body.

**S4.4: It compiles. It does nothing.**
- Check: it compiles. Run it and request a page, and the connection is reset, just as if there were no server code at all. execute is given the closure, and simply drops it, and the stream inside it goes too. There's a saying about strict compilers: if it compiles, it works. It isn't true. This compiles, and does nothing. In a real project, this is the moment to start writing tests.
- *On screen:* `Finished`, with the two unused-variable warnings (*output trimmed*); `curl: (56) Recv failure: Connection reset by peer`.

*Animation, slide S4-4*
- D12 city: the crate as a flat treemap on the ground, a plot for each item: `main`, `handle_connection`, `ThreadPool`, `new`, `execute`. On "it compiles", every plot rises to the number of lines in its body today (computed): the two server functions stand tall, `new` is one storey, and `execute`'s plot stays perfectly flat.
- On "request a page", a round request token travels from `main`'s tower to `execute`'s plot, steps onto it, and drops straight through.
- End state: a small city with one empty plot, and curl's line.

**S4.5: Why not Fn?** *(pause beat)*
- A quick test of that choice. Suppose execute asked for Fn instead of FnOnce: a closure that can be called again and again. Would main still compile?
- 4 s.
- No. Cannot move out of stream, a captured variable in an Fn closure. Our closure hands the stream to handle connection, and gives it away. It can only do that once. So FnOnce is the one that fits.
- *On screen:* `F: Fn() + Send + 'static,` (*for example*); then the E0507 message, *output trimmed*.

*Animation, slide S4-5*
- The closure from `main`, `|| { handle_connection(stream); }`, drawn as a small card holding `stream` inside it. Stillness; the question and the ring.
- On "gives it away", `stream` leaves the card and goes into `handle_connection`. The card is left hollow.
- On "only do that once", a second call arrow reaches the hollow card, finds nothing, and turns red as the message types in. End state: a hollow card, and the message.

## S5. Workers (~2.0 min) *[pp. 420–424]*

**S5.1: Zero threads**
- Now fill in new. A pool with no threads makes no sense either, but zero is a perfectly good u-size. So new starts with an assert: size must be greater than zero, or the program panics. The doc comment says so, under a heading, Panics, which is where Rust users look for it. The other choice would be a function called build that returns a Result, so the caller can recover. Here, asking for no threads at all is treated as a bug, and a bug should stop the program.
- *On screen:* `new` with its doc comment, `/// # Panics`, and `assert!(size > 0);`; with `ThreadPool::new(0)` (*for example*), the panic `assertion failed: size > 0`.

*Animation, slide S5-1*
- The `4` in `ThreadPool::new(4)` is shown as a number on a small rotary dial. On "zero is a perfectly good u-size", the dial clicks down, 3, 2, 1, 0; nothing objects.
- On "an assert", the `assert!` line types into `new`, and at 0 it lights red and the panic prints in the terminal card.
- On "under a heading, Panics", the three doc lines are set as they'd read in generated documentation, the heading in bold (*illustration*). End state: the dial at 0, the panic.

**S5.2: Somewhere to keep the threads**
- Next, the threads. thread spawn returns a JoinHandle: a handle you can use later to wait for the thread to finish. Our closures return nothing, so it's a JoinHandle of the unit type. The pool will keep a vector of them, and Vec with capacity makes room for all of them at once, since we know how many there'll be. But there's a snag. spawn wants the thread's code right now, as the thread starts. We want threads that start empty, and wait for code that comes later. The standard library has nothing for that, so we'll build it.
- *On screen:*
  ```rust
  pub struct ThreadPool {
      threads: Vec<thread::JoinHandle<()>>,
  }
  ```
  `let mut threads = Vec::with_capacity(size);`.

*Animation, slide S5-2*
- A short shelf of four places, drawn all at once on "makes room for all of them at once", beside a second shelf that would have grown one place at a time and been copied each time (*illustration*), faded.
- On "spawn wants the thread's code right now", a runner on a starting line is handed a baton, a closure, at the very instant the gun fires.
- On "start empty, and wait", four runners stand at the line with open, empty hands, and no gun. End state: the shelf, four empty-handed runners.

**S5.3: A worker per thread**
- So between the pool and its threads goes a new struct, Worker. That's the usual name in a pool: a worker picks up code, and runs it on its own thread. Each Worker holds an id, for telling them apart in logs, and its thread's JoinHandle. For now, Worker new spawns a thread with an empty closure. Worker is private: code outside the library doesn't need to know how the pool works. ThreadPool new makes one Worker for each id from zero up to the size, and keeps them in a vector. One more thing: if the operating system can't make a thread, spawn panics. A pool for real use would use thread Builder, whose spawn returns a Result instead.
- *On screen:*
  ```rust
  struct Worker {
      id: usize,
      thread: thread::JoinHandle<()>,
  }

  impl Worker {
      fn new(id: usize) -> Worker {
          let thread = thread::spawn(|| {});

          Worker { id, thread }
      }
  }
  ```
  `for id in 0..size { workers.push(Worker::new(id)); }`.

*Animation, slide S5-3*
- Four plain badges are struck in a row as the `for` loop runs, numbered 0, 1, 2, 3. `hue` (its only use): each badge's colour is turned round the colour wheel to its own place, giving the four fixed worker colours, blue, teal, gold, violet, so that from here on an id is a colour.
- On "its thread's JoinHandle", a short tag on a string hangs from each badge, labelled `JoinHandle<()>`.
- On "Worker is private", the four badges go into the shelf from S5-2 (callback), and a cover slides over the shelf with only `ThreadPool` written on it. End state: the covered shelf.

## S6. Jobs down a channel (~3.0 min) *[pp. 424–427]*

**S6.1: A queue between them**
- Now the workers need jobs. A channel is the tool for that: one end sends values, the other receives them, in order, and the two ends can be on different threads. Here's the plan. The pool makes a channel, and keeps the sending end. Each worker gets the receiving end. execute wraps the closure up as a job, and sends it. And each worker's thread loops: receive a job, run it, receive the next.
- *On screen:* the plan in four short lines: "the pool keeps the sender"; "the workers share the receiver"; "execute sends a job"; "each worker: receive, run, repeat".

*Animation, slide S6-1*
- The shop from S3-1 (callback), now with its parts named: the door is labelled *sender*, the bench *the channel*, the chairs *workers*.
- On "in order", three customers come through the door one after another and sit on the bench in the order they came, each carrying a job card.
- On "receive a job, run it, receive the next", one barber takes the first customer, finishes, and turns back to the bench. End state: the labelled shop.

**S6.2: One receiver, four workers**
- First attempt: make the channel in new, and pass the receiver to every worker. The compiler stops us: use of moved value, receiver. Value moved here, in previous iteration of loop. The first worker took it, and there was nothing left for the second. Rust's channel is multiple producer, single consumer: you can clone the sending end, but not the receiving end. And we don't want copies anyway. We want one queue, where each job is taken by exactly one worker. Taking a job also changes the receiver, so the workers need a safe way to share it, and to change it.
- *On screen:* the E0382 message, *output trimmed*:
  ```text
  error[E0382]: use of moved value: `receiver`
    --> src/lib.rs:26:42
     |
  21 |         let (sender, receiver) = mpsc::channel();
     |                      -------- move occurs because `receiver` has type `std::sync::mpsc::Receiver<Job>`, which does not implement the `Copy` trait
  ...
  25 |         for id in 0..size {
     |         ----------------- inside of this loop
  26 |             workers.push(Worker::new(id, receiver));
     |                                          ^^^^^^^^ value moved here, in previous iteration of loop
  ```

*Animation, slide S6-2*
- The `for` loop unrolled into four lines, `Worker::new(0, receiver)` to `Worker::new(3, receiver)`, beside the four coloured badges. A single `receiver` card waits above.
- On "The first worker took it", the card drops into badge 0. On "nothing left for the second", badge 1's line reaches up, finds an empty space, and the caret of the message lands under that line's `receiver`.
- On "one queue", the card is drawn as one bench with four badges facing it. End state: the message, and one bench.

**S6.3: Shared, and one at a time**
- There's a standard pair for that. Arc lets several threads own one value: it counts the owners, safely across threads, and frees the value when the last one lets go. Mutex lets only one thread at a time reach the value inside: you lock it, use it, and the lock is released when you're done. So the receiver goes in a Mutex, and that goes in an Arc. Each worker gets a clone of the Arc, which just adds one to the count. In the shop: one bench, and one bell. Only the barber holding the bell can call the next customer.
- *On screen:*
  ```rust
  let receiver = Arc::new(Mutex::new(receiver));
  ```
  `Worker::new(id, Arc::clone(&receiver))`; the parameter type `Arc<Mutex<mpsc::Receiver<Job>>>`.

*Animation, slide S6-3*
- The type is built from the inside out. `Receiver<Job>` sits alone. On "Mutex", `outline` (its only use) traces a teal line round it, and `Mutex<…>` is written on that line. On "an Arc", a second outline is traced round the first, `Arc<…>`.
- On "a clone of the Arc", four thin lines run from the outer outline to the four badges, one per clone, and a small counter beside it ticks up once for each.
- On "one bench, and one bell", a brass bell is set on the bench in the shop picture; the bell is the shop's lock from here on. End state: the nested type, four lines, the bell.

**S6.4: What a job is**
- Now execute can send. A job is a boxed closure: a Box, of dyn FnOnce, plus Send, plus tick static. Every closure has its own type, and the Box lets closures of all those types travel through one channel. A type alias, type Job equals, gives that long name a short one. execute boxes the closure and sends it. send could fail if every receiver were gone. That can't happen while the pool exists, but the compiler doesn't know that, so we unwrap.
- *On screen:*
  ```rust
  type Job = Box<dyn FnOnce() + Send + 'static>;

  pub fn execute<F>(&self, f: F)
  where
      F: FnOnce() + Send + 'static,
  {
      let job = Box::new(f);

      self.sender.send(job).unwrap();
  }
  ```

*Animation, slide S6-4*
- Three closures stand in a row, each a different shape and size, because each captures different things: one holds a `TcpStream`, one a stream and a number, one nothing (*illustration*). On "the Box lets closures of all those types travel", each is slipped into an identical box with the same label, `Job`, and the three boxes are the same size.
- On "type Job equals", the long type on the label folds up into the one word.
- On "sends it", a box goes through the shop door to the bench. End state: the alias, and boxes on the bench.

**S6.5: The worker's loop**
- Last, the worker. Its thread loops forever. Lock the mutex. Unwrap: locking only fails if another thread panicked while it held the lock, and then panicking here too is the right thing. Receive: wait for a job, and if there isn't one yet, this thread sleeps until there is. Unwrap again: receiving only fails if the sending end is gone. Then print which worker got the job, and call it. Because only one worker can hold the lock, only one at a time is waiting at the channel.
- *On screen:*
  ```rust
  let thread = thread::spawn(move || {
      loop {
          let job = receiver.lock().unwrap().recv().unwrap();

          println!("Worker {id} got a job; executing.");

          job();
      }
  });
  ```

*Animation, slide S6-5*
- The shop's bench and its bell (callback to S6-3), with the code line above it. On "Lock the mutex", barber 0 picks up the bell, and `.lock()` lights.
- On "if there isn't one yet", the bench is empty, and barber 0 stands holding the bell, waiting; barbers 1 to 3 stand behind him with empty hands. `.recv()` stays lit.
- On "print which worker got the job", a customer comes in; barber 0 takes him, sets the bell down as the line's semicolon lights, and goes to his chair; barber 1 picks the bell up. End state: one barber at work, one waiting with the bell.

## S7. Running it (~1.2 min) *[pp. 426–428]*

**S7.1: Four at once**
- It works. The compiler warns that some fields are never read, a hint that nothing ever cleans these threads up. Make a few requests, and the jobs are spread across the workers: zero, one, three, two. Yours will be in a different order. Now the usual test: slash sleep, then slash. Slash comes back in under a second, while one worker is still asleep. And however many requests arrive, there are never more than four worker threads.
- *On screen:* the build's two dead-code warnings, ``field `workers` is never read`` and ``fields `id` and `thread` are never read`` (*output trimmed*); the run: `Worker 0 got a job; executing.`, `Worker 1 …`, `Worker 3 …`, `Worker 2 …`, `Worker 0 …`, `Worker 1 …` (*one run; yours will differ*); `/` in under 1 s while `/sleep` takes 5.

*Animation, slide S7-1*
- The terminal card prints the six lines, each with its worker's colour tab, and as each prints, a small tick appears over that worker's chair in the shop picture.
- On "slash sleep, then slash", a clock-faced token takes one chair and its dial starts; a round token arrives a moment later, goes to another chair, and is done before the dial has moved past 1.
- End state: four chairs, one still busy, the two times.

**S7.2: Four slow ones** *(pause beat)*
- One more test. Four requests for slash sleep arrive together, and then one for slash. How long does slash take?
- 4 s.
- Five seconds. All four workers are asleep, so slash waits in the queue until one of them is free. A pool doesn't take the limit away. It puts it where you choose.
- *On screen:* four curl lines for `/sleep` and one for `/`; then all five answered after 5 s (*for example*).

*Animation, slide S7-2*
- The shop: four chairs, each with a clock-faced customer under a dial at 0; on the bench, one round token. Stillness; the question and the ring.
- On "Five seconds", the four dials run together to 5; the bench customer doesn't move.
- At 5, all four chairs free at once; the first barber to put down his customer picks up the bell and calls the one on the bench. End state: one customer seated, the time 5 s.

## S8. Close (~0.4 min) *[p. 428]*

**S8.1: Next, please**
- So: one door, one queue, and a fixed number of workers. execute sends a boxed closure down a channel. Each worker holds a share of the receiving end, behind a lock, and takes the jobs one at a time. And the design came from the outside in: we wrote the call we wanted, and let each compiler error name the next piece to build.
- *On screen:* the whole design as one diagram: `pool.execute(…)` ⇒ `Sender<Job>` ⇒ channel ⇒ `Arc<Mutex<Receiver<Job>>>` ⇒ Worker 0–3.

*Animation, slide S8-1*
- The shop (callback to S3-1) and the diagram are laid one over the other, the door on `Sender`, the bench on the channel, the bell on `Mutex`, the chairs on the four workers, each with its code label.
- On "from the outside in", a single line traces the diagram from `main`'s call inward, lighting each label in the order it was built, and stops at the chairs. End state: the labelled shop.

---

# PART 3 · *When to Let Go* (~10 min)

*Effects:* `radialProgressiveBlur` (S1-2), `tvSignalOff` (S4-1), `shatter` (S4-3), `regionBlur` (S5-1), `radialWipe` (S5-3), `saturation` (S5-4). *JS devices:* D3 pack → Matter.js fall, untried (S0-1), Matter.js jelly label, untried (S2-2), T18 terrain (S6-2).

## S0. Cold open (~0.6 min) *[p. 428]*

**S0.1: Cut off**
- This web server answers requests on four worker threads. One request is slow: it takes five seconds. While it's being served, press control C. The server stops at once, and the client gets nothing at all: empty reply from server. Every thread was stopped in the middle of whatever it was doing. Let's make this server shut down properly: finish the work in hand, and then let each thread go.
- *On screen:* the server's last line, `Worker 0 got a job; executing.` (*one run*); `^C`; curl's `curl: (52) Empty reply from server`.

*Animation, slide S0-1*
- D3 pack → Matter.js fall (untried): the running program as packed circles. One large circle, the process, holds a cream circle for `main` and four coloured worker circles; worker 0's circle holds a small one, the half-built page for `/sleep`, half filled.
- On "press control C", the outer circle is taken away. With nothing holding them, `main`, the four workers and the half-built page drop under gravity, tumble, and fall out of the bottom of the frame.
- On "empty reply from server", curl's line types onto the empty slide. End state: nothing but the line.

**S0.2: Title**
- Title "When to Let Go"; subtitle "shutting down a thread pool cleanly".
- *On screen:* the title card.

*Animation, slide S0-2*
- The barber's shop door at dusk, the world's first appearance in this video, with a hanging sign reading *Open*. The sign turns over on its string and its back carries the title.
- It sways once and settles. Nothing else moves.

## S1. Where we start (~1.0 min) *[pp. 422–427]*

**S1.1: The pool in one picture**
- Here's the server. Main listens for connections, and hands each one to the pool's execute method, as a closure. execute boxes the closure as a job, and sends it down a channel. The receiving end is shared by four workers, inside a Mutex, inside an Arc: the Arc so that all four can own it, the Mutex so that only one at a time can take a job. Each worker runs a loop on its own thread: take a job, run it, take the next.
- *On screen:* the diagram: `pool.execute(…)` ⇒ `Sender<Job>` ⇒ channel ⇒ `Arc<Mutex<Receiver<Job>>>` ⇒ Worker 0–3; the struct, `pub struct ThreadPool { workers: Vec<Worker>, sender: mpsc::Sender<Job> }`.

*Animation, slide S1-1*
- The diagram builds left to right as it's named, each box a small code label. Under it, the shop: a door, a bench with a brass bell, four chairs.
- On "only one at a time", the bell is picked up by one barber; the other three wait for it.
- On "take a job, run it, take the next", each worker's box gains a small circular arrow. End state: the diagram over the shop.

**S1.2: Taking a job**
- This one line is how a worker takes a job. lock returns a guard: a value that gives you the contents of the mutex, and releases the lock when it's dropped. There's no unlock method: dropping the guard is the way. Receive waits for the next job. The guard here is a temporary value that's never given a name, and a temporary in a let statement is dropped at the end of that statement. So the lock is released at the semicolon, before the job runs.
- *On screen:* `let job = receiver.lock().unwrap().recv().unwrap();`; "the guard is dropped at the `;`". With `Mutex::unlock(guard)` (*for example*): ``no associated function or constant named `unlock` found``.

*Animation, slide S1-2*
- The worker's loop as a code card. `radialProgressiveBlur` (its only use) keeps this one line sharp and softens the rest in rings outward from it.
- On "lock returns a guard", a small tag marked `MutexGuard` is hung under `.lock()`, on a thread that runs along the line to its end. On "Receive waits", `.recv()` lights while the tag hangs.
- On "released at the semicolon", the semicolon lights and the tag's thread is cut there; the tag drops away before `job();` lights below. End state: the line, its semicolon, the dropped tag.

## S2. Why not while let? (~1.3 min) *[pp. 427–428]*

**S2.1: A shorter loop** *(pause beat)*
- Here's a shorter way to write that loop, with while let: as long as receiving gives Ok with a job, run it. It compiles, and it runs. Then the usual test: request slash sleep, then slash. How long does slash take?
- 4 s.
- Five seconds, as if there were only one thread. In this run, both requests were even served by the same worker.
- *On screen:*
  ```rust
  while let Ok(job) = receiver.lock().unwrap().recv() {
      println!("Worker {id} got a job; executing.");

      job();
  }
  ```
  then `/` answered after 5 s; `Worker 2 got a job; executing.` twice (*one run; yours will differ*).

*Animation, slide S2-1*
- The `while let` loop in a code card, and two curl lines below, `/sleep` and `/`. Stillness; the question and the ring.
- On "Five seconds", a timer under the `/` line counts up to 5 and stops.
- The two output lines print with the same gold tab. End state: the code, the 5 s, two gold lines.

**S2.2: The guard lives too long**
- Why? In while let, and in if let and match as well, temporaries in the condition aren't dropped at the end of the line. They live until the end of the block. So the guard is still alive while the job runs, and the lock is held for the whole five seconds. The other three workers can't even get to the queue. The compiler accepts both versions. What differs is only when the lock is let go, and since the guard decides that, it's worth knowing where each guard ends.
- *On screen:* the two loops side by side, `let job = …;` and `while let Ok(job) = … { … }`, with the guard's life marked over the lines it spans.

*Animation, slide S2-2*
- Matter.js jelly label (untried): the guard as a soft, translucent band of jelly printed `MutexGuard`, stuck to the code. In the `let` version on the left, it covers one line; on "the end of the line", it pinches off at the semicolon and drops, wobbling, off the card.
- On "until the end of the block", in the `while let` version on the right, the band is stretched down from the `while` line over `println!` and `job();` to the closing brace, wobbling as it's pulled.
- On "can't even get to the queue", three coloured hands reach for the bell behind the right-hand card and bump against the stretched band. End state: one band gone, one stretched.

## S3. Cleaning up on drop (~1.6 min) *[pp. 428–429]*

**S3.1: A Drop for the pool**
- Now, shutting down. When a value goes out of scope, Rust calls its Drop implementation, if it has one. So we give ThreadPool one, and in it, wait for each worker's thread to finish. That's what join does: it waits. Drop runs by itself; you never call it. And the threads will also need to be told to stop. To watch it happen, main will accept just two requests, then return: incoming, dot take two. On an iterator, take stops after that many items. The pool goes out of scope at the end of main, and its drop runs.
- *On screen:* `impl Drop for ThreadPool { fn drop(&mut self) { … } }`;
  ```rust
  for stream in listener.incoming().take(2) {
      // …as before
  }

  println!("Shutting down.");
  ```

*Animation, slide S3-1*
- The shop's back room: four aprons' hooks on the wall, empty, and the owner by the back door with a list of four names, in the four worker colours.
- On "wait for each worker's thread to finish", the owner's pen rests on the first name, and stays there.
- On "take two", two customers come in through the front, and a counter on the door clicks 1, 2 and locks. End state: the list, the counter at 2.

**S3.2: join wants the handle**
- First attempt: loop over the workers through a mutable reference, print which one is shutting down, and join its thread. The compiler refuses: cannot move out of worker dot thread, which is behind a mutable reference. join takes the handle by value, and uses it up. And we've only borrowed the workers.
- *On screen:*
  ```rust
  for worker in &mut self.workers {
      println!("Shutting down worker {}", worker.id);

      worker.thread.join().unwrap();
  }
  ```
  and the E0507 message, ``cannot move out of `worker.thread` which is behind a mutable reference``, with ``note: `JoinHandle::<T>::join` takes ownership of the receiver `self` `` (*output trimmed*).

*Animation, slide S3-2*
- A worker card, held by a thin `&mut` clip at its corner. Its `JoinHandle` hangs from it as a tag.
- On "join takes the handle by value", `join` reaches for the tag and pulls; the tag stretches and stays tied to the card, which stays held by the clip.
- On "we've only borrowed", the clip is labelled `&mut`, and the message types in under it. End state: a tag that won't come off.

**S3.3: Drain**
- One fix would be to wrap each handle in an Option, so it can be taken out, leaving None. But the handle is there at every other moment, and every other use would have to deal with the Option. A cleaner way is drain, with the full range, dot dot. It takes every worker out of the vector and hands each one over by value, so join can have its handle. One caution: drop can run while the program is already panicking. If the unwrap in it panics as well, the program is ended on the spot. That's fine for an example. Code for real use should avoid it.
- *On screen:* `for worker in self.workers.drain(..) {`.

*Animation, slide S3-3*
- The vector as four slots holding the four worker cards. On "Option", a ghost of each card wrapped in `Some(…)` flickers on, and every place `worker.thread` is used in the file gets a small `Option` stamp beside it; then the ghosts go.
- On "drain", the cards are lifted out of their slots one at a time, left to right, and each slot is empty behind it. Each card, now free, has its tag cut by `join`.
- End state: an empty vector, four cut tags.

## S4. Joining isn't stopping (~2.4 min) *[pp. 429–431]*

**S4.1: Waiting forever**
- This compiles, with no warnings left. Run it, and make two requests. Both get their pages. The server prints Shutting down, then Shutting down worker zero, and then it just sits there. Eight seconds later, it's still running. It would wait forever. join is waiting for worker zero's thread to finish, and it never will: its loop goes round and round, waiting for the next job.
- *On screen:* the run: `Worker 0 got a job; executing.`, `Shutting down.`, `Shutting down worker 0`, `Worker 2 got a job; executing.` (*one run; yours will differ*); "still running after 8 s".

*Animation, slide S4-1*
- The terminal card prints the four lines. On "it just sits there", the cursor blinks on, and a seconds counter beside the card runs past 8.
- On "It would wait forever", `tvSignalOff` (its only use) turns the terminal's picture into the old test card's colour bars: the station is on, and has nothing more to show.
- On "round and round", worker 0's loop is drawn beside it as a circular track with a blue dot running round it, and no exit. End state: colour bars, a loop with no way out.

**S4.2: Close the channel first**
- To end that loop, close the channel. A channel closes when its last sender is dropped, so the pool has to drop its sender first, before any joining. To take it out of the pool, the field becomes an Option of a Sender. new stores Some of the sender. execute borrows it, with as ref, and unwraps. And drop takes it out, leaving None, and drops it. The order matters. Drop the sender after the joins instead, and the first join waits forever, just as before.
- *On screen:*
  ```rust
  pub struct ThreadPool {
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
  }
  ```
  `self.sender.as_ref().unwrap().send(job).unwrap();`; with the two parts swapped (*for example*), "still running after 8 s".

*Animation, slide S4-2*
- The shop door with its sign (callback to S0-2). On "close the channel", the sign is turned to *Closed*; the door is the sender, and turning the sign is dropping it.
- On "becomes an Option", the door is fitted into a frame labelled `Some(…)`. On "takes it out, leaving None", the door is lifted out of the frame and set aside, and the empty frame reads `None`.
- On "Drop the sender after the joins", the two lines of `drop` swap places for a moment, the owner is seen waiting at the back with the sign still reading *Open*, and they swap back. End state: the closed sign, the empty frame.

**S4.3: The unwrap at the end** *(pause beat)*
- Suppose we stop there. The sender is dropped, but the worker's loop still says: receive, then unwrap. Two requests, then shutdown. What happens?
- 4 s.
- Every thread panics. The first worker to find the channel closed gets an error, and unwrap panics, while it's still holding the lock. A lock whose holder panicked is marked as poisoned, so the other three panic when they try to lock it. And main's join gets back an error too, and panics in turn.
- *On screen:* the stderr of that run (*for example*; *output trimmed*):
  ```text
  called `Result::unwrap()` on an `Err` value: RecvError
  called `Result::unwrap()` on an `Err` value: PoisonError { .. }
  called `Result::unwrap()` on an `Err` value: PoisonError { .. }
  called `Result::unwrap()` on an `Err` value: PoisonError { .. }
  called `Result::unwrap()` on an `Err` value: Any { .. }
  ```

*Animation, slide S4-3*
- The bench with its brass bell, one barber's hand on it, and the worker's line `recv().unwrap()` above. Stillness; the question and the ring.
- On "unwrap panics, while it's still holding the lock", `shatter` (its only use): the bell, still in the panicking worker's hand, cracks and breaks into pieces that hang in the air.
- On "the other three panic", three more hands reach for it and close on fragments; each one's panic line prints. On "main's join", the last line prints in cream. End state: the broken bell, five lines.

**S4.4: Breaking out**
- So the worker has to take a closed channel as the signal to stop. Receive, and match on the result. Ok, with a job: print, and run it. An error: print that this worker is disconnected and shutting down, and break out of the loop. Then the closure returns, the thread ends, and join can return too. Receiving only gives that error once the queue is empty. Jobs already waiting are still handed out first.
- *On screen:*
  ```rust
  let message = receiver.lock().unwrap().recv();

  match message {
      Ok(job) => {
          println!("Worker {id} got a job; executing.");

          job();
      }
      Err(_) => {
          println!("Worker {id} disconnected; shutting down.");
          break;
      }
  }
  ```

*Animation, slide S4-4*
- The circular track from S4-1 (callback), its blue dot running round. A gate is built into the track at the `match`: on `Ok`, the dot goes round again.
- On "break out of the loop", the `Err` arm lights, and the gate swings open to a short spur leading off the track. The dot takes the spur and stops at its end, where the word `join` is waiting.
- End state: a loop with an exit, and the dot outside it.

## S5. Closing time (~2.4 min) *[pp. 431–432]*

**S5.1: Two requests, then closing**
- Run it. Two requests get their pages, and a third can't even connect, because by then the server has exited. Here's what one run printed; yours will be in a different order. Worker zero got the first job. Main printed Shutting down, and began waiting for worker zero. Three workers found the channel closed and stopped. Worker one printed that it got the second job. Main, now waiting for worker one, waited until that job was done. Then worker one stopped, and the last two joins went straight through.
- *On screen:* the run (*one run; yours will differ*):
  ```text
  Worker 0 got a job; executing.
  Shutting down.
  Shutting down worker 0
  Worker 3 disconnected; shutting down.
  Worker 2 disconnected; shutting down.
  Worker 0 disconnected; shutting down.
  Worker 1 got a job; executing.
  Shutting down worker 1
  Worker 1 disconnected; shutting down.
  Shutting down worker 2
  Shutting down worker 3
  ```
  and the third request, `curl: (7) Failed to connect to 127.0.0.1 port 7878 after 0 ms: Couldn't connect to server`.

*Animation, slide S5-1*
- The eleven lines in the terminal card, each with its thread's colour tab. `regionBlur` (its only use), in two passes round a clear window: every line is soft except the one being read, and the window moves down the output with the narration.
- On "began waiting for worker zero", the clear window holds on `Shutting down worker 0` while the three `disconnected` lines below it come into focus one after another. On "waited until that job was done", it holds on `Shutting down worker 1`.
- On "went straight through", the last two lines sharpen together, and the whole card comes into focus. End state: the full run, the refused third request below.

**S5.2: Printed isn't received**
- One thing to keep in mind when reading a run like this. A worker prints after it has taken its job and let go of the lock. So the printed order isn't exactly the order things happened in. Worker one's job was sent before the channel closed, and handed out. It's only the line about it that came late.
- *On screen:* "a worker prints after it lets go of the lock"; the two lines `Worker 0 disconnected` and `Worker 1 got a job`, with a small arrow showing which happened first (*illustration*).

*Animation, slide S5-2*
- Two lanes, worker 0's in blue and worker 1's in teal, each a short strip of events along a time line: *takes the lock*, *receives*, *lets go*, *prints*.
- On "after it has taken its job and let go", worker 1's strip is seen to receive its job early, and to print only after a short gap.
- On "only the line about it that came late", the two strips' *prints* marks are joined to the terminal lines they wrote, and the lines are seen to cross. End state: two lanes, crossing print lines.

**S5.3: One worker, one waiting** *(pause beat)*
- Now a pool with a single worker. Request slash sleep, and then slash, while the worker is asleep. That's two requests, so main shuts down straight away, while slash is still waiting in the queue. Does slash get its page?
- 4 s.
- Yes, five seconds later. Closing the channel stops new jobs. It doesn't throw away the ones already waiting. The worker finishes the slow one, takes the waiting one, and only then finds the channel closed.
- *On screen:* `ThreadPool::new(1)` (*for example*); the run: `Worker 0 got a job; executing.`, `Shutting down.`, `Shutting down worker 0`, `Worker 0 got a job; executing.`, `Worker 0 disconnected; shutting down.`; `/` answered with `200 OK` after 5 s.

*Animation, slide S5-3*
- The shop with one chair, a clock-faced customer in it, and a round-token customer on the bench; the door sign reads *Closed*. Stillness; the question and the ring.
- On "Yes, five seconds later", `radialWipe` (its only use) sweeps a clock hand once round the chair, five seconds, and the colour of the dial follows it.
- At the end of the sweep, the barber calls the bench customer; after him, he finds the bench empty and the door closed, and hangs up his apron. End state: one apron on its hook, the run.

**S5.4: Graceful**
- That's what graceful means here. Shut down while a slow request is in progress, and it still gets its whole page after its five seconds, and only then does the program exit. With control C, the same request got nothing at all. And nothing about how jobs are run had to change: the work is done exactly as before. Only the ending is new.
- *On screen:* left, *Ctrl-C*: `curl: (52) Empty reply from server`; right, *graceful shutdown*: `/sleep` gets `HTTP/1.1 200 OK` after 5 s, then the server exits by itself, exit 0 (*for example*).

*Animation, slide S5-4*
- Two browser cards side by side, both loading `/sleep`. Their pictures are drained of colour from the start.
- On "it still gets its whole page", the right-hand card fills with the page, and `saturation` (its only use) brings its colour up to full as the last byte arrives at 5 s. The left-hand card stays grey and empty.
- On "only then does the program exit", a small *exit 0* settles under the right-hand card. End state: one full page in colour, one grey blank.

## S6. Close (~1.5 min) *[pp. 428–432]*

**S6.1: What compiled, and didn't work**
- Look back over the mistakes in this video. The compiler caught one of them: joining a handle we'd only borrowed. The rest compiled without a word. A lock held through a five-second job. A join that waits forever. Workers that panic when the channel closes. The compiler makes sure a value isn't used after it's given away, and that only one thread at a time gets past a lock. It can't tell you how long something is held, or whether a thread will ever finish. For those, you run the program, and watch what it does.
- *On screen:* two columns: "stopped by the compiler": E0507, `join` through `&mut`; "compiled, and was wrong": `while let` (5 s), `drain` alone (still running), `recv().unwrap()` after closing (five panics).

*Animation, slide S6-1*
- Four small cards from this video, each a miniature of its own slide: the stuck tag (S3-2), the stretched jelly band (S2-2), the loop with no exit (S4-1), the broken bell (S4-3). They're dealt face down in a row.
- On "The compiler caught one of them", the first card turns over with a red compiler message on its back and slides into the left column. On "The rest compiled without a word", the other three turn over, each with the same green `Finished` build line on its back, and slide into the right column.
- On "you run the program, and watch", a terminal card opens under the right column and a cursor starts blinking in it. End state: one card on the left, three on the right.

**S6.2: Where to go from here**
- That's the whole project: a web server, a thread pool, and a clean shutdown, in plain Rust. There's plenty more you could do with it. Document the pool's public methods. Write tests for it. Replace the unwraps with real error handling. Use the pool for some other kind of work. Or take a thread pool crate from crates dot io, build the same server with it, and compare.
- *On screen:* the five ideas, one line each.

*Animation, slide S6-2*
- T18 terrain: the camera drifts slowly over green hills toward distant snowy peaks, an open landscape.
- On each idea as it's named, a small flag is planted on a nearer ridge, with that idea's two or three words on it: *docs*, *tests*, *errors*, *other work*, *a crate*.
- The drift continues past the last flag. End state: five flags, the peaks ahead.

**S6.3: When to let go**
- Most of what made this work was knowing when things let go. The lock, at the end of a statement, so the others can take a job. The sender, before the joins, so the workers know to stop. And each thread, once its work is done, so the program can end without cutting anyone off.
- *On screen:* "the lock: at the semicolon"; "the sender: before the joins"; "the threads: when their work is done".

*Animation, slide S6-3*
- The shop at night (callback to S0-2). On "The lock", the brass bell is set down on the empty bench. On "The sender", the door sign is turned to *Closed*.
- On "each thread, once its work is done", four aprons are hung on their hooks, one after another, in worker order: blue, teal, gold, violet.
- The owner switches off the light. End state: four aprons, a dark shop, the three lines.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1, curl 8.7.1)
1. **A missing backslash in the 404 response (p. 413).** In the `else` branch as printed, the format string's second line ends `\r\n\r\n` with no `\`. The line break and the next line's 13 spaces become part of the body, so the response sends 220 body bytes under `Content-Length: 206`. curl stops at 206 bytes, and the page loses its last 14 characters, `body>\n</html>\n`; its copy ends at `  </` (`p1_404_as_printed`). The source then says the server returns the error page, which is true only up to that point. With the backslash, the page arrives whole (`p1_404`). 1·S5.3 makes the slip a *for example* beat about what `Content-Length` means; the videos otherwise show the corrected code.
2. **A stray `xs` (p. 425).** `let mut workers = Vec::with_capacity(size);xs` doesn't compile: ``error: expected `;`, found keyword `for` `` (`p2_arc_mutex_as_printed`). The videos show the line without it.
3. **Messages that differ from the print:**
   - E0433 now reads ``cannot find type `ThreadPool` in this scope`` (print: ``failed to resolve: use of undeclared type `ThreadPool` ``); the label is unchanged.
   - E0599 for `new` now reads ``no associated function or constant named `new` found for struct `ThreadPool` in the current scope``, label ``associated function or constant not found in `ThreadPool` `` (print: ``no function or associated item named `new` ``).
   - E0382 now adds `inside of this loop` under the `for`, and a note suggesting the parameter borrow instead.
   - E0507 for `join` is as printed, and its note now points into `std/src/thread/join_handle.rs`.
   - The dead-code warnings now end ``(part of `#[warn(unused)]`) on by default``.
   - The first E0599 run (`p2_cc3`) also prints ``unused variable: `size` `` first.
4. **Warnings the source doesn't show:** ``unused variable: `stream` `` (the first listener), ``variable does not need to be mutable`` (`mut stream` while only reading), ``unused variable: `http_request` `` (once the response is written), ``unused variable: `size` `` and `` `f` `` (the stub pool), ``variable does not need to be mutable`` for `threads`, ``unused variable: `receiver` ``, and ``path statement drops value`` for `receiver;`. Harmless. Build output on screen is trimmed to the lines discussed and labelled; 1·S4.3 turns the `http_request` warning into part of a pause answer.
5. **What curl sees.** With the bare listener, curl reports `(56) Recv failure: Connection reset by peer`: the server closes the stream without reading the request, so the system resets it. Once the request is read and nothing is written, it's `(52) Empty reply from server`. When nothing at all reads the stream (the bare listener, and the stub pool whose `execute` does nothing), it's a race: about half the runs give the reset and half the empty reply, depending on whether curl's request arrives before the close. `check.py` records both as the reset, and the screen shows the reset. The source describes a browser's "Connection reset" page, which agrees.
6. **Wording:** the source twice says the pool handles connections "asynchronously" (pp. 427, 432). It runs them concurrently, on threads; Rust's `async` isn't involved. The narration says "at once".
7. **`spawn`'s signature.** The source prints the docs' `where` clause; today's docs may lay it out differently (no local std docs here to check). The videos show only the bounds, `FnOnce() -> T`, `Send`, `'static`; the `Send` bound was confirmed by compiling an `Rc` into `thread::spawn` (``required by a bound in `spawn` ``).
8. **Claims checked rather than taken on trust:**
   - one thread: `/` waits the full 5 s behind `/sleep` (`p1_sleep`); three `/sleep` requests finish at 5, 10, 15 s (`p1_three_slow`);
   - a thread per request answers `/` in under 1 s (`p2_spawn_each`); the pool does too (`p2_pool`); with all four workers asleep, `/` waits 5 s (`p2_five_slow`);
   - `match` on a `String` against string literals fails with E0308 (`p1_match_string`);
   - `Fn` instead of `FnOnce` fails in `main` with E0507; leaving out `Send` or `'static` fails at `send(job)` (`p2_fn_not_fnonce`, `p2_no_send`, `p2_no_static`);
   - the `while let` worker holds the lock through the job: `/` waits 5 s, and one worker served both (`p3_while_let`). Edition 2024 changed `if let` so that its temporaries are dropped before an `else`; `while let` and the body of `if let` still keep them, so the source's explanation holds;
   - `Mutex` has no stable `unlock`: `Mutex::unlock(guard)` is E0599 on 1.98.1 (`p3_unlock`);
   - with `drain` the code compiles with no warnings, and join then waits forever (`p3_drain_hangs`, still running after 8 s); dropping the sender after the joins waits forever too (`p3_sender_late`);
   - dropping the sender while the worker still unwraps `recv` makes every worker panic, three with `PoisonError`, and main too, exit 101 (`p3_sender_only`). Not in the source; used as 3·S4.3;
   - a job queued before the channel closes is still run (`p3_one_worker`); a request in progress at shutdown gets its whole page (`p3_shutdown_slow`); Ctrl-C (SIGINT) cuts it off (`p3_ctrl_c`);
   - after `take(2)` the server exits by itself, exit 0, and a third request is refused (`p3_shutdown`). (A third request made *during* the joins would reach the still-open listener and be reset; the check waits for the exit.)
   - Not tested: the denial-of-service claim; browsers fetching `/sleep` in several windows one after another; `cargo doc --open` (the docs view in 2·S5-1 is an *illustration*).
9. **Runs that change order** are shown from `check/samples/` and labelled *one run; yours will differ*. `check.py` sorts them, or relabels worker ids by first appearance, before diffing, so that only the properties are checked. Note: `--update` rewrites the samples; if it's run again, re-copy the on-screen runs, and recheck the narration of 3·S5.1, which reads this particular run.
10. **The printed shutdown run (p. 431)** differs from ours, as the source says it may. Its explanation, that main blocked on worker 0 before any worker saw the error, is borne out by both. 3·S5.2 adds why the printed order can mislead: each worker prints after releasing the lock.
11. **Firefox's request (1·S3.2)** is the source's header list, sent by `check.py` over a raw socket to the real server. The server's printout of it is real; the request is labelled *a browser's request, replayed*.
12. **Added and compiled for the videos** (*for example*): the second copy on one port; the three slow requests; `match` without `[..]`; `ThreadPool::new(0)`; `Fn`, no `Send`, no `'static`; four slow requests; `while let` timing; `Mutex::unlock`; the sender dropped late, and dropped with the old loop; one worker; shutdown during `/sleep`; Ctrl-C.
13. **`check/check.py`:** 39 cases. Each is copied to a scratch folder and built there; servers are rewritten to a free port, started in the background, driven with curl or a raw socket, and always killed. `python3 check/check.py`, or `--update` to re-record. Line numbers on screen are those of the cases.

## Appendix B: Pronunciation (ElevenLabs)
- `127.0.0.1` "one twenty-seven, zero, zero, one"; `7878` "seventy-eight seventy-eight". Written out in the narration already.
- TCP "T C P"; HTTP "H T T P"; HTTP/1.1 "H T T P one point one"; URI "U R I"; URL "U R L"; HTML "H T M L"; CRLF is never read as letters: "carriage return, line feed".
- `/` "slash"; `/sleep` "slash sleep"; `/foo` "slash foo"; `hello.html` "hello dot html"; `404.html` "four oh four dot html"; `src/lib.rs` "src slash lib dot rs" (`src` as "source" is also fine: test it).
- `TcpListener` "TCP listener"; `BufReader` "buff reader"; `handle_connection` "handle connection"; `write_all` "write all"; `as_bytes` "as bytes"; `read_to_string` "read to string".
- `curl` "curl" (one syllable).
- `usize` "u-size". `JoinHandle` "join handle". `Vec::with_capacity` "Vec with capacity" ("vec" as in *vector*).
- `Fn` "eff-en"; `FnMut` "eff-en mut"; `FnOnce` "eff-en once". **Test these first.** If the voice spells "F N", write "fn" in lower case and retest.
- `'static` "tick static". `dyn` "dine"; listen for "dine" read as a meal, and use "dynn" if so.
- `Arc` "arc"; `Mutex` "mew-tex"; `mpsc` is never read; `recv` is always narrated "receive".
- `thread::spawn` "thread spawn"; `ThreadPool::new` "ThreadPool new"; `pool.execute` "pool dot execute"; `Worker::new` "Worker new".
- `while let` "while let"; `if let` "if let"; `drain(..)` "drain, with the full range, dot dot"; `take(2)` "take two".
- Ctrl-C "control C".
- Compiler codes (E0433 and the rest) and curl's error numbers are shown, not read.

## Appendix C: Build plan
- **Projects:** three Remotion projects, `part1/video`, `part2/video`, `part3/video`, from the Rust series kit. Copy it from `each-in-its-own-way`, the newest: its `rustkit.tsx` and `palette.ts` have the compiler message card and orange lifetimes. For the 3D and physics devices, follow `JS_ANIMATION_CAPABILITIES.md` §2: give each video its own `node_modules` or ask before adding to a shared one, render with `--gl=angle`, use the kit's `useS()` inside the canvases, and bake every simulation.
- **New components:**
  - all parts: the browser card (address bar, tab title, page area that can be blank, checkered, a page, or an error line); request tokens (round, clock-faced, question-marked); the barber's shop (chairs with lamps, bench, brass bell, door with a two-sided sign, aprons and hooks; people as simple silhouettes in worker colours, never faces).
  - Part 1: the typewriter (carriage, platen, a sheet that feeds); the drawer cabinet; the marble track.
  - Part 2: the badge row in worker colours; the checklist card; the nested-outline type.
  - Part 3: the circular loop track with a gate and a spur; the event lanes.
- **JS devices, how to build:**
  - **D07 globe (1·S1-2):** the gallery scene with three or four arcs; the loopback arc is a `geoInterpolate` from the point to itself drawn as a raised loop (a small circle in the arc's plane), not a zero-length arc. Stop the turn on the cue.
  - **Rough.js map (1·S6-1):** draw the roads as `rough.path` over hand-placed SVG paths (no map file needed), `seed` fixed, `roughness` about 1.2, `strokeWidth` 4–5 at 1080p, drawn on with `strokeDashoffset`, one road per arm, in cream on the dark ground. Labels as real text.
  - **Rapier marble run (1·S6-2):** a fixed-body track built from cuboids, with a kinematic gate in the `handle_connection` dip, raised by frame number; the 5-second hold is computed, not simulated. Bake; physics only for the marbles' look.
  - **T02 instances (2·S2-2):** 100 × 100 blocks; first light the ten front blocks on their cue, then drive heights by distance from them. Then `filmBurn` over the canvas through `HtmlInCanvas` (run the burn on a copy layer: §8's notes).
  - **D3 treemap → Rapier, shaken (2·S4-1):** `treemap` the items of the finished `src/main.rs` and `src/lib.rs` with areas from their real line counts (count them from `check/cases/p3_shutdown/src/`); extrude to blocks; one fixed joint between `main` and `ThreadPool`; shake the table as a kinematic body. Check the last frame: the lib blocks must be standing.
  - **D12 city (2·S4-4):** the same five items as plots; heights from the stub's body lengths in `check/cases/p2_cc4/src/` (`execute`: 0). Keep the plot labels as projected HTML.
  - **D3 pack → Matter.js (3·S0-1):** `pack` the process circle; on the cue convert the children to Matter circles with their packed positions and radii, remove the parent, and bake the fall.
  - **Matter.js jelly label (3·S2-2):** a `softBody` grid of small circles outlined as one shape with the `MutexGuard` text on it; pin its top to the `while` line and pull its bottom to the closing brace with a constraint; for the `let` version, release the pins at the semicolon and let it drop. Code underneath stays real HTML.
  - **T18 terrain (3·S6-2):** needs `ThreeWebGPUCanvas` (experimental); time a 20-second render early, and keep the flags as projected HTML.
- **Effect notes:**
  - Part 1: `dotGrid` draws its own grid; light dots by overlaying real circles on it. `checkerboard` only in the browser card's page area. `lightLeak` on a copy layer at reduced opacity, behind a soft mask (§8). `blur` on the lower request lines only. `curves` per browser card, stepped per second, then released. `grayscale` on the queue outside, with a moving mask from the door.
  - Part 2: `brightness` per lamp, one after another. `filmBurn` goes to transparent at progress 1, so keep the dark ground behind. `longShadows` on the two code lines only, over the empty panel. `barrelDistortion` inside a round lens mask that moves. `hue` per badge, rotating each to its worker colour. `outline` twice, inner then outer, on alpha shapes of the type's boxes.
  - Part 3: `radialProgressiveBlur` centred on the one line. `tvSignalOff` only blends to colour bars: that's what S4-1 wants. `shatter` on the bell alone, on a transparent ground. `regionBlur` blurs inside its rectangle, so use two passes round the clear window (§8). `radialWipe` centred on the chair. `saturation` on the right-hand card only.
- **Values:** every output, time and message on screen comes from `check/expected/*.txt` or `check/samples/*.txt`; nothing on a terminal or compiler card is typed by hand. Thread ids in panics are shown as printed in a fresh run, not as `TID`.
- **Rows for the device ledger in `JS_ANIMATION_CAPABILITIES.md` §11, ready to paste:**

| Video | Devices | What they stood for |
|---|---|---|
| One Request at a Time (Rust book ch. 21, part 1: barber's shop), outline 2026-12-17 | D07; Rough.js hand-drawn map (untried); Rapier marble run (untried) | D07 an arc that leaves this computer and lands on it again, `127.0.0.1`; hand-drawn map the server's `match` as three sketched roads, `/` straight, `/sleep` through five hairpins, `_` to a 404 dead end; marble run the accept loop as one single-file track, where the `/sleep` marble holds `/` for 5 s |
| Next, Please (Rust book ch. 21, part 2: barber's shop), outline 2026-12-17 | T02; D3 treemap as Rapier blocks, shaken (untried); D12 | T02 a thread per request, 10,000 blocks rising with no limit; treemap shaken the crate's code, with `src/lib.rs` standing alone when `src/main.rs` is lifted off; D12 the stub crate rising to each body's length, `execute` an empty plot a request falls through |
| When to Let Go (Rust book ch. 21, part 3: barber's shop), outline 2026-12-17 | D3 pack → Matter.js fall (untried); Matter.js jelly label (untried); T18 | pack → fall Ctrl-C taking away the process and everything in it dropping, a half-built page with it; jelly label the `MutexGuard` as a band dropped at a `let`'s semicolon or stretched over a `while let` body; T18 the ground still to explore, one flag per next step |

## Appendix D: Decisions and cuts
1. **The split, changed.** The proposal put `while let` (pp. 427–428) at the end of the pool. It moved to Part 3: it's about when a lock is let go, which is Part 3's subject, and it balances the parts (the pool is pp. 416–428, the shutdown pp. 428–432). Part 2 ends on a working pool; Part 3 opens by explaining the one line every worker runs.
2. **World:** a barber's shop for all three parts. The suggested telephone exchange was dropped because *Purpose-Built* part 10 (*Save, Look Up, Call, Restore*) has a switchboard as its recurring world. The restaurant kitchen the source uses for workers is a taken world.
3. **No effect or device swaps** from the assigned sets.
4. **Pause beats:** Part 2 has two, not three; a third (leaving out `Send`) was tried and dropped as too fiddly to answer in 4 s; it's checked (`p2_no_send`) and mentioned nowhere.
5. **Added beyond the source,** each because it makes a point the source states concrete: the second copy on one port (`bind` can fail); three slow requests (one thread); the missing backslash (what `Content-Length` means; it's the source's own slip, Appendix A.1); `Fn` versus `FnOnce`; four slow requests (a pool moves the limit); `while let` timed; the sender dropped with the old loop; one worker with a job queued (the closed channel keeps its contents); shutdown during `/sleep`; Ctrl-C mid-request; printed order versus received order; and 3·S6.1, what the compiler caught and what it couldn't.
6. **`take(2)` comes earlier** than in the source: 3·S3.1 introduces it so that the hang in 3·S4.1 can be shown with a real run.
7. **Cut, as small asides:**
   - the plan's five numbered steps (p. 407) and the note that crates.io has better servers, kept as one sentence in 1·S0.1;
   - the reflective questions about futures and async (pp. 418, 420, 427, 428) and the remark that the shutdown code would serve an async runtime's pool too: they point to material outside these videos;
   - browsers loading `/sleep` in several windows one at a time for caching (p. 427): untested, and about browsers;
   - "try a different browser" and private browsing for preconnects (p. 409): folded into one clause in 1·S2.2;
   - the `build` exercise's signature (p. 421): named in one sentence in 2·S5.1, not written;
   - fork/join and the async I/O models (p. 417): not named; 1·S7.1 says async is one way;
   - the download link and the summary's thanks (p. 432).
8. **The `Option<JoinHandle>` alternative** gets one sentence (3·S3.3), as the source gives it, without code.
9. **Cuts if long, in order:**
   - Part 1: S3.3's typewriter (keep one sentence on CRLF); S5.3; S2.3 folded into S2.2.
   - Part 2: S1.2; S5.2's second half; S6.4's last two sentences.
   - Part 3: S5.2; S3.3's caution; S4.2's last two sentences.

   Each list saves about 1.5 minutes.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| pp. 407–408 | opening: the plan; not the best way, crates exist; no async here | 1·S0.1; Appendix D.7 |
| p. 408 | *Building a Single-Threaded Web Server*: TCP and HTTP, request-response | 1·S1.1 |
| pp. 408–409 | *Listening to the TCP Connection*: `bind`, the address and port 7878, `Result`, `incoming`, streams, connections, attempts that fail, OS limits, running it, favicon and retries, preconnects, Ctrl-C | 1·S1.2, 1·S2 |
| pp. 409–411 | *Reading the Request*: `handle_connection`, `BufReader`, `lines`, `map`/`unwrap`, `take_while`, pretty debug | 1·S3.1, 1·S3.2 |
| pp. 411 | *Looking More Closely at an HTTP Request*: request line, method, URI vs URL, version, CRLF, headers, no body for GET | 1·S3.3 |
| pp. 411–412 | *Writing a Response*: status line, 200 OK, `write_all`, `as_bytes` | 1·S4.1 |
| pp. 412–413 | *Returning Real HTML*: `hello.html`, `fs::read_to_string`, `Content-Length`; every path gets the page | 1·S4.2, 1·S4.3 |
| pp. 413–415 | *Validating the Request and Selectively Responding*: first line only, two unwraps, 404 and `404.html` | 1·S5.1, 1·S5.2, 1·S5.3 |
| pp. 415–416 | *Refactoring*: tuple from `if`/`else`, destructuring `let`; about 40 lines | 1·S5.4 |
| pp. 416–417 | *From a Single-Threaded to a Multithreaded Server*; *Simulating a Slow Request*: `match` on `&request_line[..]`, `/sleep` | 1·S6, 2·S0.1, 2·S1.1 |
| p. 417 | *Improving Throughput with a Thread Pool*: what a pool is, DoS, the queue, N at once, other models, interface first, compiler-driven development | 2·S2.2, 2·S3 |
| pp. 417–418 | *Spawning a Thread for Each Request* | 2·S2.1 |
| p. 418 | *Creating a Finite Number of Threads*: the wished-for interface | 2·S3.2 |
| pp. 418–420 | *Building ThreadPool Using Compiler-Driven Development*: E0433, library crate, E0599 `new`, `usize`, E0599 `execute`, `FnOnce`/`Send`/`'static` from `spawn`, the `()`; compiles but does nothing; "if it compiles, it works" | 2·S4 |
| pp. 420–421 | *Validating the Number of Threads in new*: `assert!`, `# Panics` docs, `build` alternative | 2·S5.1 |
| pp. 421–422 | *Creating Space to Store the Threads*: `JoinHandle<()>`, `with_capacity` | 2·S5.2 |
| pp. 422–424 | *Sending Code from the ThreadPool to a Thread*: `Worker`, id, private, empty closure, `Builder` note | 2·S5.2, 2·S5.3 |
| pp. 424–426 | *Sending Requests to Threads via Channels*: the plan, `Job` struct, E0382, single consumer, `Arc<Mutex<…>>`, `Arc::clone` | 2·S6.1–S6.3 |
| pp. 426–428 | *Implementing the execute Method*: `type Job`, `send` and its `unwrap`, the worker's loop, `lock`/poisoning, `recv` blocks, the run and its warnings, never more than four threads | 2·S6.4, 2·S6.5, 2·S7.1 |
| pp. 427–428 | `while let` and the guard's lifetime; no `unlock` | 3·S1.2, 3·S2 |
| p. 428 | *Graceful Shutdown and Cleanup*: Ctrl-C stops threads mid-request; the plan; `take(2)` | 3·S0.1, 3·S3.1 |
| pp. 428–429 | *Implementing the Drop Trait on ThreadPool*: E0507, `Option` vs `drain(..)`, double panic | 3·S3.2, 3·S3.3 |
| pp. 429–432 | *Signaling to the Threads to Stop Listening for Jobs*: join blocks forever, `Option<Sender>`, `drop(self.sender.take())`, `recv` errors, `break`, `take(2)` in `main`, the run explained | 3·S4, 3·S5.1, 3·S5.2 |
| p. 432 | further ideas | 3·S6.2 |
| p. 432 | *Summary* | 3·S6.3 |

**Left out:** listed in Appendix D.7.

## Appendix F: Device ledger, and words to listen for

**Part 1:**
- S0-1: a request strip out of the browser and a longer one back, tags turning into the page; a 40-line count.
- S0-2: one barber's chair under one lamp; the title in gilt on the window.
- S1-1: hex pairs in a tube that flip into readable text.
- S1-2: D07 globe, a loopback arc; a keypad spelling RUST.
- S2-1: a wall of numbered doors, one opened by `bind`; a pipe that pinches shut.
- S2-2: **`dotGrid`**, the connection table, one dot outside its edge.
- S2-3: two terminals, one panic (pause).
- S3-1: the iterator chain as an assembly line with a buffer tank and a gate.
- S3-2: two requests aligned by header name; one line flips.
- S3-3: a typewriter's carriage return and line feed.
- S4-1: nineteen chips; **`checkerboard`**, a page with nothing in it.
- S4-2: a length meter filling to 176; **`lightLeak`**, the page coming in.
- S4-3: a request followed to nowhere; the unused-variable warning (pause).
- S5-1: **`blur`** on the unread lines; `Some(Ok(…))` shells opening.
- S5-2: two drawers, two cards.
- S5-3: a ruler of 206 bytes and the scissors.
- S5-4: two branches overlaid until only the differences are bright.
- S6-1: Rough.js map, three sketched roads; a cart too wide for the road.
- S6-2: Rapier marble run, one track and a gate held for 5 s.
- S6-3: **`curves`**, three tabs darkening while they wait (pause).
- S7-1: **`grayscale`** on the queue outside; three outlined chairs (callback to S0-2).

**Part 2:**
- S0-1: a dryer dial at 5 and a customer in the doorway.
- S0-2: **`brightness`**, four lamps coming up.
- S1-1: a highlight bar's trip through the loop; one cream line.
- S1-2: a line that splits at `spawn`, a closure riding the new one.
- S2-1: branches leaving the loop at `spawn` (callback to S1-1).
- S2-2: T02, 10,000 threads rising; **`filmBurn`**.
- S3-1: four chairs and a bench, seen from above.
- S3-2: **`longShadows`** from the two calls onto an empty file.
- S4-1: D3 treemap as Rapier blocks, shaken; the library left standing.
- S4-2: a wish list ticked by the carets of errors.
- S4-3: **`barrelDistortion`**, a lens over `spawn`'s bounds.
- S4-4: D12, a city with an empty plot.
- S4-5: a closure card left hollow (pause).
- S5-1: a rotary dial clicked down to 0.
- S5-2: a shelf made all at once; runners with empty hands.
- S5-3: **`hue`**, four badges turned to four colours; a covered shelf (callback to S5-2).
- S6-1: the shop's parts named as the channel (callback to S3-1).
- S6-2: one card and four takers.
- S6-3: **`outline`**, the nested type; the brass bell introduced.
- S6-4: closures of many shapes in identical boxes.
- S6-5: the bell held through `recv`, set down at the semicolon (callback to S6-3).
- S7-1: ticks over chairs as lines print.
- S7-2: four dials together, the bench waiting (pause).
- S8-1: the shop laid over the diagram (callback to S3-1).

**Part 3:**
- S0-1: D3 pack → Matter.js fall, the process removed.
- S0-2: the door sign turned to show the title.
- S1-1: the diagram over the shop.
- S1-2: **`radialProgressiveBlur`** round one line; a tag cut at the semicolon.
- S2-1: a timer to 5, two lines with one colour (pause).
- S2-2: Matter.js jelly label, a guard dropped or stretched.
- S3-1: the owner's list and a door counter locking at 2.
- S3-2: a tag held by a `&mut` clip.
- S3-3: ghost `Option` stamps; cards lifted out by `drain`.
- S4-1: **`tvSignalOff`**, a station with nothing to show; a loop with no exit.
- S4-2: the sign turned, the door lifted out of its `Some` frame (callback to S0-2).
- S4-3: **`shatter`**, the poisoned bell (pause).
- S4-4: a gate and a spur out of the loop (callback to S4-1).
- S5-1: **`regionBlur`**, a clear window moving down a run.
- S5-2: two event lanes whose print lines cross.
- S5-3: **`radialWipe`**, five seconds round one chair (pause).
- S5-4: **`saturation`**, a page arriving whole beside a grey blank.
- S6-1: four miniature cards dealt into two columns (callbacks to S2-2, S3-2, S4-1, S4-3).
- S6-2: T18 terrain, five flags.
- S6-3: the bell set down, the sign, four aprons (callback to S0-2).

**Considered and replaced** because an earlier outline has them: a running mark in the code's gutter for where a thread is (*Sent and Gone*) → the highlight bar and lanes; a key on a spring cord for the lock (*The Key Comes Back*) → the brass bell; a river for the channel (*Sent and Gone*) → the bench; a telephone switchboard (*Purpose-Built* part 10) → the barber's shop; a staircase or a shelf of lidded boxes for frames (*A Frame for Every Call*) → none used; colour bars are used by *Not Until It's Ready* for "nothing yet" and here for "nothing ever again", with a different picture under them (a terminal, not a cage window).

**Words to listen for in the voice tests:** "eff-en once" and "eff-en mut"; "tick static"; "dine"; "mew-tex"; "u-size"; "buff reader"; "src slash lib dot rs"; "four oh four" (not "four hundred and four"); "seventy-eight seventy-eight"; "one twenty-seven, zero, zero, one"; "curl"; "drain"; "U R I". Avoided on purpose: "parse", "impl" at the start of a sentence, "num".
