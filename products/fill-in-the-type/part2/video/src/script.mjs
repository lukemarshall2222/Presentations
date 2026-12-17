// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   SocialPost "social post"; NewsArticle "news article"; Vec<T> "vec of T"; Pair / Pair<T> "pair", "pair of T";
//   summarize_author "summarize author"; post.summarize() "post dot summarize"; self.summarize() "self dot summarize";
//   @horse_ebooks "at horse ebooks"; cmp_display "compare display"; to_string "to string"; 3.to_string() "three dot to string";
//   impl is written "impl" (say it as the first syllable of "implement"); &impl Summary "a reference to impl Summary";
//   pub "pub"; T "T"; y = 8 "y, eight". Error codes aren't spoken.
import { P1 } from './script/p1.mjs';
export const TITLE = 'Can It Do That?';
export const SLUG = 'can-it-do-that';
export const CHAPTERS = ['Cold open', 'Defining a trait', 'Implementing it', 'Default implementations', 'Asking for a trait', 'Returning a trait', 'Methods for some types', 'Close'];
export const SCENES = [...P1];
