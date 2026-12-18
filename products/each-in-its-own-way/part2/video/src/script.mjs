// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   request_review "request review"; add_text "add text"; PendingReview "pending review";
//   PendingReviewPost "pending review post"; DraftPost "draft post"; ApprovedOncePost "approved once";
//   as_ref "as ref"; 'a "tick A"; Post::new "Post new"; Box<dyn State> "Box dyn State";
//   self: Box<Self> "self, of type Box of Self"; &self "a reference to self";
//   self.state "self dot state"; let post = post.request_review() "let post equals post dot request review".
//   A sentence may start with "Add text", "As ref" or "Request review": the table maps both cases.
import { P1 } from './script/p1.mjs';
export const TITLE = "Not Until It's Ready";
export const SLUG = 'not-until-its-ready';
export const CHAPTERS = ['Cold open', 'The job', 'Building it', 'Was it worth it?', 'States as types', 'The same change, twice', 'Close'];
export const SCENES = [...P1];
