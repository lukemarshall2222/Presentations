// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs,
// rustc/cargo 1.98.1, curl 8.7.1) and ../check (a fresh run). Text that isn't in those files is listed in ILLUS
// with the reason, and tagged on screen.
// check/cases/p1_listen/src/main.rs
export const LISTEN = "use std::net::TcpListener;\n\nfn main() {\n    let listener = TcpListener::bind(\"127.0.0.1:7878\").unwrap();\n\n    for stream in listener.incoming() {\n        let stream = stream.unwrap();\n\n        println!(\"Connection established!\");\n    }\n}";
// check/expected/p1_listen.txt
export const LISTEN_OUT = "Connection established!";
// check/expected/p1_listen.txt
export const CURL_RESET = "curl: (56) Recv failure: Connection reset by peer";
// part1/check/listen_twice/second.txt (a fresh run of p1_listen_twice on port 7878)
export const PANIC = "thread 'main' (84255420) panicked at src/main.rs:4:56:\ncalled `Result::unwrap()` on an `Err` value: Os { code: 48, kind: AddrInUse, message: \"Address already in use\" }\nnote: run with `RUST_BACKTRACE=1` environment variable to display a backtrace";
// check/cases/p1_request/src/main.rs
export const HANDLE_REQ = "fn handle_connection(mut stream: TcpStream) {\n    let buf_reader = BufReader::new(&stream);\n    let http_request: Vec<_> = buf_reader\n        .lines()\n        .map(|result| result.unwrap())\n        .take_while(|line| !line.is_empty())\n        .collect();\n\n    println!(\"Request: {http_request:#?}\");\n}";
// check/expected/p1_request.txt
export const REQ_CURL = "Request: [\n    \"GET / HTTP/1.1\",\n    \"Host: 127.0.0.1:7878\",\n    \"User-Agent: curl/8.7.1\",\n    \"Accept: */*\",\n]";
// check/expected/p1_request.txt
export const REQ_FIREFOX = "Request: [\n    \"GET / HTTP/1.1\",\n    \"Host: 127.0.0.1:7878\",\n    \"User-Agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:99.0) Gecko/20100101 Firefox/99.0\",\n    \"Accept: text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8\",\n    \"Accept-Language: en-US,en;q=0.5\",\n    \"Accept-Encoding: gzip, deflate, br\",\n    \"DNT: 1\",\n    \"Connection: keep-alive\",\n    \"Upgrade-Insecure-Requests: 1\",\n    \"Sec-Fetch-Dest: document\",\n    \"Sec-Fetch-Mode: navigate\",\n    \"Sec-Fetch-Site: none\",\n    \"Sec-Fetch-User: ?1\",\n    \"Cache-Control: max-age=0\",\n]";
// check/expected/p1_request.txt
export const REQ_TEST = "Request: [\n    \"GET /test HTTP/1.1\",\n    \"Host: 127.0.0.1:7878\",\n    \"User-Agent: curl/8.7.1\",\n    \"Accept: */*\",\n]";
// check/cases/p1_ok/src/main.rs
export const OK_RESPONSE = "let response = \"HTTP/1.1 200 OK\\r\\n\\r\\n\";";
// check/cases/p1_ok/src/main.rs
export const OK_WRITE = "stream.write_all(response.as_bytes()).unwrap();";
// check/expected/p1_ok.txt
export const OK_BYTES = "b'HTTP/1.1 200 OK\\r\\n\\r\\n'";
// check/cases/p1_html/src/main.rs
export const HTML_LINES = "let status_line = \"HTTP/1.1 200 OK\";\nlet contents = fs::read_to_string(\"hello.html\").unwrap();\nlet length = contents.len();\n\nlet response = format!(\n    \"{status_line}\\r\\n\\\n     Content-Length: {length}\\r\\n\\r\\n\\\n     {contents}\"\n);";
// check/cases/p1_html/hello.html
export const HELLO_HTML = "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Hello!</title>\n  </head>\n  <body>\n    <h1>Hello!</h1>\n    <p>Hi from Rust</p>\n  </body>\n</html>";
// check/cases/p1_404/404.html
export const NOT_FOUND_HTML = "<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Hello!</title>\n  </head>\n  <body>\n    <h1>Oops!</h1>\n    <p>Sorry, I don't know what you're asking for.</p>\n  </body>\n</html>";
// check/expected/p1_html.txt
export const CURL_HTML = "HTTP/1.1 200 OK\nContent-Length: 176\n\n<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Hello!</title>\n  </head>\n  <body>\n    <h1>Hello!</h1>\n    <p>Hi from Rust</p>\n  </body>\n</html>";
// check/expected/p1_html.txt
export const CURL_ELSE_HEAD = "HTTP/1.1 200 OK\nContent-Length: 176";
// check/expected/p1_html.txt (output trimmed: the note and summary lines are left off)
export const WARN_UNUSED = "warning: unused variable: `http_request`\n  --> src/main.rs:19:9\n   |\n19 |     let http_request: Vec<_> = buf_reader\n   |         ^^^^^^^^^^^^ help: if this is intentional, prefix it with an underscore: `_http_request`";
// check/expected/p1_validate.txt
export const CURL_EMPTY = "curl: (52) Empty reply from server";
// check/cases/p1_validate/src/main.rs
export const VALIDATE_HEAD = "let request_line = buf_reader\n    .lines()\n    .next()\n    .unwrap()\n    .unwrap();";
// check/cases/p1_404/src/main.rs
export const NOT_FOUND_ELSE = "} else {\n    let status_line = \"HTTP/1.1 404 NOT FOUND\";\n    let contents = fs::read_to_string(\"404.html\").unwrap();\n    let length = contents.len();\n\n    let response = format!(\n        \"{status_line}\\r\\n\\\n         Content-Length: {length}\\r\\n\\r\\n\\\n         {contents}\"\n    );\n\n    stream.write_all(response.as_bytes()).unwrap();\n}";
// check/cases/p1_404/src/main.rs
export const IF_BRANCH = "if request_line == \"GET / HTTP/1.1\" {\n    let status_line = \"HTTP/1.1 200 OK\";\n    let contents = fs::read_to_string(\"hello.html\").unwrap();\n    let length = contents.len();\n\n    let response = format!(\n        \"{status_line}\\r\\n\\\n         Content-Length: {length}\\r\\n\\r\\n\\\n         {contents}\"\n    );\n\n    stream.write_all(response.as_bytes()).unwrap();";
// check/expected/p1_404.txt
export const CURL_404 = "HTTP/1.1 404 NOT FOUND\nContent-Length: 206\n\n<!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Hello!</title>\n  </head>\n  <body>\n    <h1>Oops!</h1>\n    <p>Sorry, I don't know what you're asking for.</p>\n  </body>\n</html>";
// check/cases/p1_404_as_printed/src/main.rs
export const FORMAT_MISSING = "let response = format!(\n    \"{status_line}\\r\\n\\\n     Content-Length: {length}\\r\\n\\r\\n\n     {contents}\"\n);";
// check/cases/p1_404/src/main.rs
export const FORMAT_OK = "let response = format!(\n    \"{status_line}\\r\\n\\\n     Content-Length: {length}\\r\\n\\r\\n\\\n     {contents}\"\n);";
// check/expected/p1_404_as_printed.txt
export const CURL_CUT = "HTTP/1.1 404 NOT FOUND\nContent-Length: 206\n\n\n             <!DOCTYPE html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Hello!</title>\n  </head>\n  <body>\n    <h1>Oops!</h1>\n    <p>Sorry, I don't know what you're asking for.</p>\n  </";
// check/expected/p1_404_as_printed.txt
export const RAW_CUT = "b'HTTP/1.1 404 NOT FOUND\\r\\nContent-Length: 206\\r\\n\\r\\n\\n             <!DOCTYPE html>\\n<html lang=\"en\">\\n  <head>\\n    <meta charset=\"utf-8\">\\n    <title>Hello!</title>\\n  </head>\\n  <body>\\n    <h1>Oops!</h1>\\n    <p>Sorry, I don\\'t know what you\\'re asking for.</p>\\n  </body>\\n</html>\\n'";
// check/cases/p1_refactor/src/main.rs
export const REFACTOR = "let (status_line, filename) = if request_line == \"GET / HTTP/1.1\" {\n    (\"HTTP/1.1 200 OK\", \"hello.html\")\n} else {\n    (\"HTTP/1.1 404 NOT FOUND\", \"404.html\")\n};\n\nlet contents = fs::read_to_string(filename).unwrap();\nlet length = contents.len();";
// check/cases/p1_refactor/src/main.rs
export const REFACTOR_ALL = "use std::{\n    fs,\n    io::{BufReader, prelude::*},\n    net::{TcpListener, TcpStream},\n};\n\nfn main() {\n    let listener = TcpListener::bind(\"127.0.0.1:7878\").unwrap();\n\n    for stream in listener.incoming() {\n        let stream = stream.unwrap();\n\n        handle_connection(stream);\n    }\n}\n\nfn handle_connection(mut stream: TcpStream) {\n    let buf_reader = BufReader::new(&stream);\n    let request_line = buf_reader.lines().next().unwrap().unwrap();\n\n    let (status_line, filename) = if request_line == \"GET / HTTP/1.1\" {\n        (\"HTTP/1.1 200 OK\", \"hello.html\")\n    } else {\n        (\"HTTP/1.1 404 NOT FOUND\", \"404.html\")\n    };\n\n    let contents = fs::read_to_string(filename).unwrap();\n    let length = contents.len();\n\n    let response = format!(\n        \"{status_line}\\r\\n\\\n         Content-Length: {length}\\r\\n\\r\\n\\\n         {contents}\"\n    );\n\n    stream.write_all(response.as_bytes()).unwrap();\n}";
// check/cases/p1_sleep/src/main.rs
export const MATCH = "let (status_line, filename) = match &request_line[..] {\n    \"GET / HTTP/1.1\" => (\"HTTP/1.1 200 OK\", \"hello.html\"),\n    \"GET /sleep HTTP/1.1\" => {\n        thread::sleep(Duration::from_secs(5));\n        (\"HTTP/1.1 200 OK\", \"hello.html\")\n    }\n    _ => (\"HTTP/1.1 404 NOT FOUND\", \"404.html\"),\n};";
// check/expected/p1_match_string.txt
export const E0308_HEAD = "error[E0308]: mismatched types\n  --> src/main.rs:24:9";
// check/expected/p1_match_string.txt
export const E0308_SPAN = "23 |     let (status_line, filename) = match request_line {\n   |                                         ------------ this expression has type `String`\n24 |         \"GET / HTTP/1.1\" => (\"HTTP/1.1 200 OK\", \"hello.html\"),\n   |         ^^^^^^^^^^^^^^^^ expected `String`, found `&str`";
// check/expected/p1_match_string.txt
export const E0308_HELP = "help: consider converting the `String` to a `&str` using `.as_str()`\n   |\n23 |     let (status_line, filename) = match request_line.as_str() {\n   |                                                     +++++++++";
// check/expected/p1_sleep.txt
export const SLEEP_TIME = "--- answered after 5 s";
// check/expected/p1_three_slow.txt
export const T_5 = "--- answered after 5 s";
// check/expected/p1_three_slow.txt
export const T_10 = "--- answered after 10 s";
// check/expected/p1_three_slow.txt
export const T_15 = "--- answered after 15 s";

// The trimmed listing in S0501: the if branch's body is the page code shown in S0402, elided to a comment.
export const VALIDATE_TRIM = `if request_line == "GET / HTTP/1.1" {
    // …the page, as before
} else {
    // some other request
}`;
// check/cases/p1_html/src/main.rs (handle_connection)
export const HTML_FN = "fn handle_connection(mut stream: TcpStream) {\n    let buf_reader = BufReader::new(&stream);\n    let http_request: Vec<_> = buf_reader\n        .lines()\n        .map(|result| result.unwrap())\n        .take_while(|line| !line.is_empty())\n        .collect();\n\n    let status_line = \"HTTP/1.1 200 OK\";\n    let contents = fs::read_to_string(\"hello.html\").unwrap();\n    let length = contents.len();\n\n    let response = format!(\n        \"{status_line}\\r\\n\\\n         Content-Length: {length}\\r\\n\\r\\n\\\n         {contents}\"\n    );\n\n    stream.write_all(response.as_bytes()).unwrap();\n}";
// check/expected/p1_html.txt, cropped after the carets (output trimmed)
export const WARN_TRIM = "warning: unused variable: `http_request`\n  --> src/main.rs:19:9\n   |\n19 |     let http_request: Vec<_> = buf_reader\n   |         ^^^^^^^^^^^^";
// check/cases/p1_404_as_printed/src/main.rs, lines 30-34, at their real indentation (the if branch: every backslash there)
export const FORMAT_OK_FULL = "        let response = format!(\n            \"{status_line}\\r\\n\\\n             Content-Length: {length}\\r\\n\\r\\n\\\n             {contents}\"\n        );";
// check/cases/p1_404_as_printed/src/main.rs, lines 42-46 (the else branch: the second backslash missing)
export const FORMAT_MISSING_FULL = "        let response = format!(\n            \"{status_line}\\r\\n\\\n             Content-Length: {length}\\r\\n\\r\\n\n             {contents}\"\n        );";
// check/expected/p1_404.txt
export const CURL_404_HEAD = "HTTP/1.1 404 NOT FOUND\nContent-Length: 206";
// part1/check/p1_404_as_printed_curl_foo.txt (the end of curl's copy)
export const CURL_CUT_TAIL = "    <h1>Oops!</h1>\n    <p>Sorry, I don't know what you're asking for.</p>\n  </";
export const ILLUS: Record<string, string> = {
  WARN_TRIM: 'the warning cropped after its carets: the help text, the note and the summary are left off (tagged "output trimmed")',
  VALIDATE_TRIM: 'p1_validate\'s if/else with the if branch\'s eleven lines elided to a comment (tagged trimmed)',
};
