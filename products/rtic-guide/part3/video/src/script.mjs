// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration; tools/meta.mjs maps them back for captions:
//   RTIC "R-T-I-C"; #[task] "the task attribute"; binds = UART0 "binds, equals, and an interrupt's name";
//   foo::spawn() "spawn foo" / "calls spawn on it"; async fn "async function"; .await "an await";
//   dispatchers = [...] "a list, dispatchers, equals"; -> ! "return never, written with an arrow and an exclamation mark";
//   'static "a static lifetime"; i32 / u32 "an i thirty-two" / "a u thirty-two"; foo 1, 1 "foo, one, one";
//   Send / Sync capitalised; NotSend "Not Send"; local_task = true "local task equals true";
//   cx.local_spawner "its context's local spawner"; task1 / task2 "task one" / "task two"; async2 "async two";
//   SSI0, UART0 and the other interrupt names are never spoken.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Spawn and Await';
export const SLUG = 'rtic-part3';
export const CHAPTERS = [
  'Cold open', 'A task nobody wired', 'Borrowed interrupts', 'Spawn', 'When spawn says no',
  'Arguments ride along', 'Tasks that never end', 'Priority zero', 'Local tasks', 'All in one place',
];
export const SCENES = [...P1, ...P2];
