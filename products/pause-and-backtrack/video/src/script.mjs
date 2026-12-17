// Narration lives in src/script/p1.mjs.
// Spoken forms (outline Appendix B), written straight into the narration:
//   evenLength -> "even length"; selectk -> "select K"; isclique -> "is clique"; adjall is never spoken ("adjacent to every node");
//   takeout -> "takeout"; [a,b,c] -> "a b c"; [1,2,3] -> "one two three"; K > 0 -> "K greater than zero"; 3! -> "all six of its orders";
//   _ and _1 are never read ("anything", "a fresh variable"); ';' -> "ask for another"; false. -> "false".
//   Pronunciation dictionary (not in the text): clique = KLEEK (check it isn't read "click"); append = uh-PEND; permute = per-MYOOT.
import { P1 } from './script/p1.mjs';
export const TITLE = 'Pause and Backtrack';
export const SLUG = 'pause-and-backtrack';
export const CHAPTERS = ['Intro', 'How Prolog searches', 'Only append', 'Shuffle and pair', 'Same goals, other order', 'Cliques by select and check', 'Outro'];
export const SCENES = P1;
