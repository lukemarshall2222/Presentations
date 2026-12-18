// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   / "slash"; /sleep "slash sleep"; thread::spawn "thread spawn"; ThreadPool "Thread Pool" (split, so it isn't read as
//   one CamelCase word); ThreadPool::new "Thread Pool new"; pool.execute "pool dot execute"; handle_connection
//   "handle connection"; src/lib.rs "src slash lib dot rs"; use hello::ThreadPool "use, hello, Thread Pool";
//   usize "u-size"; Fn / FnMut / FnOnce "F N" / "F N mut" / "F N once" (written spaced: "F-N" was once read as
//   "F dash N"); 'static "tick static"; JoinHandle "join handle"; Vec::with_capacity "Vec with capacity";
//   Worker::new "Worker new"; thread::Builder "thread Builder"; dyn "dyn" (listen for "dine"); recv is "receive".
//   execute, new, build, Arc, Mutex, Send, Box, Result are read as words.
import { P1 } from './script/p1.mjs';
export const TITLE = "Next, Please";
export const SLUG = 'next-please';
export const CHAPTERS = ['Cold open', 'Where we start', 'A thread for every request', 'A pool', 'Let the compiler drive', 'Workers', 'Jobs down a channel', 'Running it', 'Close'];
export const SCENES = [...P1];
