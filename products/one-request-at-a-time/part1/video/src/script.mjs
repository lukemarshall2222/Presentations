// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   one twenty-seven, zero, zero, one = 127.0.0.1; seventy-eight seventy-eight = 7878; T C P = TCP; H T T P = HTTP;
//   H T T P one point one = HTTP/1.1; GET, slash, H T T P one point one = GET / HTTP/1.1; I P = IP; U R I = URI;
//   U R L = URL; H T M L = HTML; T C P listener bind = TcpListener::bind; buff reader = BufReader;
//   handle connection = handle_connection; write all = write_all; as bytes = as_bytes; hello dot html = hello.html;
//   four oh four dot html = 404.html; four oh four = 404; slash sleep = /sleep; slash foo = /foo; slash test = /test;
//   slash something else = /something-else; beside source = beside src; control C = Ctrl-C;
//   ampersand, request line, square brackets, dot dot = &request_line[..]; ampersand str = &str.
//   "slash" alone is the path / (left as a word in captions). CRLF is never read as letters.
import { P1 } from './script/p1.mjs';
export const TITLE = "One Request at a Time";
export const SLUG = 'one-request-at-a-time';
export const CHAPTERS = ['Cold open', 'Two protocols', 'Listening', 'Reading the request', 'Writing a response', 'Choosing the response', 'One at a time', 'Close'];
export const SCENES = [...P1];
