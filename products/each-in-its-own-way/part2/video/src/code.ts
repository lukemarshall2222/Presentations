// Every listing, message and output on screen, copied by script (scratchpad gen.mjs) from ../../check (cases and
// recorded outputs, rustc/cargo 1.98.1) and ../check (two listings compiled for this video). Lines shown without
// their surroundings are tagged on screen ("output trimmed"); ILLUS lists made-up text.
// check/cases/blog/src/main.rs:1-14
export const MAIN = "use blog::Post;\n\nfn main() {\n    let mut post = Post::new();\n\n    post.add_text(\"I ate a salad for lunch today\");\n    assert_eq!(\"\", post.content());\n\n    post.request_review();\n    assert_eq!(\"\", post.content());\n\n    post.approve();\n    assert_eq!(\"I ate a salad for lunch today\", post.content());\n}";
// part2/check/blog_new/src/lib.rs:1-13
export const NEW_POST = "pub struct Post {\n    state: Option<Box<dyn State>>,\n    content: String,\n}\n\nimpl Post {\n    pub fn new() -> Post {\n        Post {\n            state: Some(Box::new(Draft {})),\n            content: String::new(),\n        }\n    }\n}";
// part2/check/blog_new/src/lib.rs:15-15
export const NEW_TRAIT = "trait State {}";
// part2/check/blog_new/src/lib.rs:17-19
export const NEW_DRAFT = "struct Draft {}\n\nimpl State for Draft {}";
// check/cases/blog/src/lib.rs:14-16
export const ADD_TEXT = "pub fn add_text(&mut self, text: &str) {\n    self.content.push_str(text);\n}";
// check/cases/blog_placeholder/src/lib.rs:18-20
export const CONTENT_PH = "pub fn content(&self) -> &str {\n    \"\"\n}";
// check/expected/blog_placeholder.txt:24-26
export const PH_FAIL = "assertion `left == right` failed\n  left: \"I ate a salad for lunch today\"\n right: \"\"";
// check/cases/blog/src/lib.rs:22-26
export const POST_RR = "pub fn request_review(&mut self) {\n    if let Some(s) = self.state.take() {\n        self.state = Some(s.request_review())\n    }\n}";
// check/cases/blog/src/lib.rs:28-32
export const POST_AP = "pub fn approve(&mut self) {\n    if let Some(s) = self.state.take() {\n        self.state = Some(s.approve())\n    }\n}";
// check/cases/blog/src/lib.rs:47-49
export const DRAFT_RR = "fn request_review(self: Box<Self>) -> Box<dyn State> {\n    Box::new(PendingReview {})\n}";
// check/cases/blog/src/lib.rs:59-61
export const PEND_RR = "fn request_review(self: Box<Self>) -> Box<dyn State> {\n    self\n}";
// check/cases/blog/src/lib.rs:36-36
export const SIG_RR = "fn request_review(self: Box<Self>) -> Box<dyn State>;";
// check/cases/blog_no_option/src/lib.rs:23-23
export const NOOPT_LINE = "self.state = self.state.request_review();";
// check/expected/blog_no_option.txt:3-7
export const E0507_MUT = "error[E0507]: cannot move out of `self.state` which is behind a mutable reference\n  --> src/lib.rs:23:22\n   |\n23 |         self.state = self.state.request_review();\n   |                      ^^^^^^^^^^ ---------------- `self.state` moved due to this method call";
// check/cases/blog/src/lib.rs:23-25
export const TAKE = "if let Some(s) = self.state.take() {\n    self.state = Some(s.request_review())\n}";
// check/cases/blog_skip_review/src/main.rs:4-7
export const SKIP_MAIN = "let mut post = Post::new();\npost.add_text(\"I ate a salad for lunch today\");\npost.approve();\nprintln!(\"{:?}\", post.content());";
// check/expected/blog_skip_review.txt:12-12
export const SKIP_OUT = "\"\"";
// check/cases/blog/src/lib.rs:18-20
export const CONTENT_FULL = "pub fn content(&self) -> &str {\n    self.state.as_ref().unwrap().content(self)\n}";
// check/cases/blog/src/lib.rs:35-42
export const TRAIT_FULL = "trait State {\n    fn request_review(self: Box<Self>) -> Box<dyn State>;\n    fn approve(self: Box<Self>) -> Box<dyn State>;\n\n    fn content<'a>(&self, post: &'a Post) -> &'a str {\n        \"\"\n    }\n}";
// check/cases/blog/src/lib.rs:79-81
export const PUB_CONTENT = "fn content<'a>(&self, post: &'a Post) -> &'a str {\n    &post.content\n}";
// check/cases/blog/src/lib.rs:19-19
export const UNWRAP_LINE = "self.state.as_ref().unwrap().content(self)";
// check/expected/blog_no_as_ref.txt:3-3
export const E0507_SHARED = "error[E0507]: cannot move out of `self.state` which is behind a shared reference";
// check/expected/blog_no_lifetime.txt:11-12
export const LIFE_ERR = "error: lifetime may not live long enough\n  --> src/lib.rs:80:9";
// check/cases/blog_no_lifetime/src/lib.rs:79-81
export const SIG_NOLIFE = "fn content(&self, post: &Post) -> &str {\n    &post.content\n}";
// check/cases/blog/src/lib.rs:51-53
export const SELF_AP = "fn approve(self: Box<Self>) -> Box<dyn State> {\n    self\n}";
// check/cases/blog/src/lib.rs:1-82
export const BLOG_LIB = "pub struct Post {\n    state: Option<Box<dyn State>>,\n    content: String,\n}\n\nimpl Post {\n    pub fn new() -> Post {\n        Post {\n            state: Some(Box::new(Draft {})),\n            content: String::new(),\n        }\n    }\n\n    pub fn add_text(&mut self, text: &str) {\n        self.content.push_str(text);\n    }\n\n    pub fn content(&self) -> &str {\n        self.state.as_ref().unwrap().content(self)\n    }\n\n    pub fn request_review(&mut self) {\n        if let Some(s) = self.state.take() {\n            self.state = Some(s.request_review())\n        }\n    }\n\n    pub fn approve(&mut self) {\n        if let Some(s) = self.state.take() {\n            self.state = Some(s.approve())\n        }\n    }\n}\n\ntrait State {\n    fn request_review(self: Box<Self>) -> Box<dyn State>;\n    fn approve(self: Box<Self>) -> Box<dyn State>;\n\n    fn content<'a>(&self, post: &'a Post) -> &'a str {\n        \"\"\n    }\n}\n\nstruct Draft {}\n\nimpl State for Draft {\n    fn request_review(self: Box<Self>) -> Box<dyn State> {\n        Box::new(PendingReview {})\n    }\n\n    fn approve(self: Box<Self>) -> Box<dyn State> {\n        self\n    }\n}\n\nstruct PendingReview {}\n\nimpl State for PendingReview {\n    fn request_review(self: Box<Self>) -> Box<dyn State> {\n        self\n    }\n\n    fn approve(self: Box<Self>) -> Box<dyn State> {\n        Box::new(Published {})\n    }\n}\n\nstruct Published {}\n\nimpl State for Published {\n    fn request_review(self: Box<Self>) -> Box<dyn State> {\n        self\n    }\n\n    fn approve(self: Box<Self>) -> Box<dyn State> {\n        self\n    }\n\n    fn content<'a>(&self, post: &'a Post) -> &'a str {\n        &post.content\n    }\n}";
// check/cases/blog/src/lib.rs:70-82
export const PUB_IMPL = "impl State for Published {\n    fn request_review(self: Box<Self>) -> Box<dyn State> {\n        self\n    }\n\n    fn approve(self: Box<Self>) -> Box<dyn State> {\n        self\n    }\n\n    fn content<'a>(&self, post: &'a Post) -> &'a str {\n        &post.content\n    }\n}";
// check/cases/blog_enum/src/lib.rs:24-43
export const ENUM_MATCH = "pub fn request_review(&mut self) {\n    match self.state {\n        State::Draft => self.state = State::PendingReview,\n        State::PendingReview | State::Published => {}\n    }\n}\n\npub fn approve(&mut self) {\n    match self.state {\n        State::PendingReview => self.state = State::Published,\n        State::Draft | State::Published => {}\n    }\n}\n\npub fn content(&self) -> &str {\n    match self.state {\n        State::Published => &self.content,\n        State::Draft | State::PendingReview => \"\",\n    }\n}";
// check/cases/blog_default_self/src/lib.rs:35-39
export const DEFAULT_TRAIT = "trait State {\n    fn request_review(self: Box<Self>) -> Box<dyn State>;\n    fn approve(self: Box<Self>) -> Box<dyn State> {\n        self\n    }";
// check/expected/blog_default_self.txt:3-9
export const E0277_SELF = "error[E0277]: the size for values of type `Self` cannot be known at compilation time\n  --> src/lib.rs:38:9\n   |\n38 |         self\n   |         ^^^^ doesn't have a size known at compile-time\n   |\n   = note: required for the cast from `Box<Self>` to `Box<(dyn State + 'static)>`";
// check/cases/blog_late_text/src/main.rs:9-9
export const LATE_CALL = "post.add_text(\", and then a whole cake\");";
// check/expected/blog_late_text.txt:12-12
export const LATE_OUT = "I ate a salad for lunch today, and then a whole cake";
// check/cases/blog_draft_text/src/lib.rs:52-54
export const DRAFT_TEXT = "fn add_text<'a>(&self, text: &'a str) -> &'a str {\n    text\n}";
// part2/check/types_first/src/lib.rs:1-3
export const T_POST = "pub struct Post {\n    content: String,\n}";
// part2/check/types_first/src/lib.rs:5-7
export const T_DRAFT = "pub struct DraftPost {\n    content: String,\n}";
// part2/check/types_first/src/lib.rs:9-19
export const T_IMPL_POST = "impl Post {\n    pub fn new() -> DraftPost {\n        DraftPost {\n            content: String::new(),\n        }\n    }\n\n    pub fn content(&self) -> &str {\n        &self.content\n    }\n}";
// part2/check/types_first/src/lib.rs:21-25
export const T_IMPL_DRAFT = "impl DraftPost {\n    pub fn add_text(&mut self, text: &str) {\n        self.content.push_str(text);\n    }\n}";
// check/cases/types_draft_content/src/main.rs:1-7
export const T_DC_MAIN = "use blog::Post;\n\nfn main() {\n    let mut post = Post::new();\n    post.add_text(\"I ate a salad for lunch today\");\n    assert_eq!(\"\", post.content());\n}";
// check/expected/types_draft_content.txt:3-7
export const E0599_DRAFT = "error[E0599]: no method named `content` found for struct `DraftPost` in the current scope\n --> src/main.rs:6:25\n  |\n6 |     assert_eq!(\"\", post.content());\n  |                         ^^^^^^^ private field, not a method";
// check/cases/types/src/lib.rs:26-30
export const T_RR = "pub fn request_review(self) -> PendingReviewPost {\n    PendingReviewPost {\n        content: self.content,\n    }\n}";
// check/cases/types/src/lib.rs:38-38
export const T_AP = "pub fn approve(self) -> Post {";
// check/cases/types_old_draft/src/main.rs:7-8
export const OLD_LINES = "let review = post.request_review();\npost.add_text(\", and then a whole cake\");";
// check/expected/types_old_draft.txt:3-12
export const E0382 = "error[E0382]: borrow of moved value: `post`\n  --> src/main.rs:8:5\n   |\n 4 |     let mut post = Post::new();\n   |         -------- move occurs because `post` has type `DraftPost`, which does not implement the `Copy` trait\n...\n 7 |     let review = post.request_review();\n   |                       ---------------- `post` moved due to this method call\n 8 |     post.add_text(\", and then a whole cake\");\n   |     ^^^^ value borrowed here after move";
// check/expected/types_old_draft.txt:3-5
export const E0382_A = "error[E0382]: borrow of moved value: `post`\n  --> src/main.rs:8:5\n   |";
// check/expected/types_old_draft.txt:8-12
export const E0382_B = "...\n 7 |     let review = post.request_review();\n   |                       ---------------- `post` moved due to this method call\n 8 |     post.add_text(\", and then a whole cake\");\n   |     ^^^^ value borrowed here after move";
// check/cases/types/src/main.rs:3-11
export const T_MAIN = "fn main() {\n    let mut post = Post::new();\n    post.add_text(\"I ate a salad for lunch today\");\n\n    let post = post.request_review();\n    let post = post.approve();\n\n    assert_eq!(\"I ate a salad for lunch today\", post.content());\n}";
// check/expected/types_forget_let.txt:3-7
export const E0599_FORGET = "error[E0599]: no method named `approve` found for struct `DraftPost` in the current scope\n --> src/main.rs:8:21\n  |\n8 |     let post = post.approve();\n  |                     ^^^^^^^ method not found in `DraftPost`";
// check/expected/types_forge.txt:11-15
export const E0451 = "error[E0451]: field `content` of struct `Post` is private\n --> src/main.rs:4:23\n  |\n4 |     let post = Post { content: String::from(\"never reviewed\") };\n  |                       ^^^^^^^ private field";
// check/cases/types_forge/src/main.rs:4-4
export const FORGE_LINE = "let post = Post { content: String::from(\"never reviewed\") };";
// check/expected/types_late_text.txt:3-7
export const E0599_LATE = "error[E0599]: no method named `add_text` found for struct `Post` in the current scope\n --> src/main.rs:8:10\n  |\n8 |     post.add_text(\", and then a whole cake\");\n  |          ^^^^^^^^ method not found in `Post`";
// check/cases/blog_reject/src/lib.rs:34-38
export const R_POST = "pub fn reject(&mut self) {\n    if let Some(s) = self.state.take() {\n        self.state = Some(s.reject())\n    }\n}";
// check/cases/blog_reject/src/lib.rs:44-44
export const R_TRAIT = "fn reject(self: Box<Self>) -> Box<dyn State>;";
// check/cases/blog_reject/src/lib.rs:54-56
export const R_A1 = "fn reject(self: Box<Self>) -> Box<dyn State> {\n    self\n}";
// check/cases/blog_reject/src/lib.rs:70-72
export const R_A2 = "fn reject(self: Box<Self>) -> Box<dyn State> {\n    Box::new(Draft {})\n}";
// check/cases/blog_reject/src/lib.rs:86-88
export const R_A3 = "fn reject(self: Box<Self>) -> Box<dyn State> {\n    self\n}";
// check/cases/types_reject/src/lib.rs:38-42
export const T_REJECT = "pub fn reject(self) -> DraftPost {\n    DraftPost {\n        content: self.content,\n    }\n}";
// check/cases/blog_two_approvals/src/lib.rs:56-58
export const A_FIELD = "struct PendingReview {\n    approvals: u32,\n}";
// check/cases/blog_two_approvals/src/lib.rs:65-71
export const A_APPROVE = "fn approve(self: Box<Self>) -> Box<dyn State> {\n    if self.approvals == 0 {\n        Box::new(PendingReview { approvals: 1 })\n    } else {\n        Box::new(Published {})\n    }\n}";
// check/cases/types_two_approvals/src/lib.rs:45-47
export const A_TYPE = "pub struct ApprovedOncePost {\n    content: String,\n}";
// check/expected/types_one_approval.txt:3-7
export const E0599_ONCE = "error[E0599]: no method named `content` found for struct `ApprovedOncePost` in the current scope\n --> src/main.rs:8:25\n  |\n8 |     println!(\"{}\", post.content());\n  |                         ^^^^^^^ private field, not a method";
// check/cases/types_list/src/main.rs:8-8
export const LIST_LINE = "let posts = vec![post, review];";
// check/expected/types_list.txt:3-7
export const E0308_LIST = "error[E0308]: mismatched types\n --> src/main.rs:8:28\n  |\n8 |     let posts = vec![post, review];\n  |                            ^^^^^^ expected `DraftPost`, found `PendingReviewPost`";
export const ILLUS: Record<string, string> = {};
