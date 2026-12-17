// Every listing, message and output on screen, copied from ../../check (rustc/cargo 1.98.1), ../check (this
// video's extra case), or the outline's own code blocks (same tokens on fewer lines). tools/verify-code.mjs checks it.

// ---------------------------------------------------------------- check/cases/summary
export const TRAIT = `pub trait Summary {
    fn summarize(&self) -> String;
}`;
export const SIG = 'fn summarize(&self) -> String;';
export const IMPL_ARTICLE = `impl Summary for NewsArticle {
    fn summarize(&self) -> String {
        format!("{}, by {} ({})", self.headline, self.author, self.location)
    }
}`;
export const IMPL_POST = `impl Summary for SocialPost {
    fn summarize(&self) -> String {
        format!("{}: {}", self.username, self.content)
    }
}`;
export const OUT_ARTICLE = 'Penguins win the Stanley Cup Championship!, by Iceburgh (Pittsburgh, PA, USA)';
export const OUT_NEW_POST = '1 new post: horse_ebooks: unfortunately, as you probably already know, people';
// the field values those lines are made of
export const V_HEADLINE = 'Penguins win the Stanley Cup Championship!', V_AUTHOR = 'Iceburgh', V_LOCATION = 'Pittsburgh, PA, USA';
export const V_USER = 'horse_ebooks', V_CONTENT = 'unfortunately, as you probably already know, people';

// ---------------------------------------------------------------- missing_method
export const IMPL_EMPTY = 'impl Summary for SocialPost {}';
export const E0046 = `error[E0046]: not all trait items implemented, missing: \`summarize\`
  --> src/lib.rs:10:1
   |
 2 |     fn summarize(&self) -> String;
   |     ------------------------------ \`summarize\` from trait
...
10 | impl Summary for SocialPost {}
   | ^^^^^^^^^^^^^^^^^^^^^^^^^^^ missing \`summarize\` in implementation`;

// ---------------------------------------------------------------- no_trait_in_scope, summary
export const USE_POST = 'use aggregator::SocialPost;';
export const USE_BOTH = 'use aggregator::{SocialPost, Summary};';
export const CALL_POST = '    println!("1 new post: {}", post.summarize());';
export const MAIN_BEFORE = `use aggregator::SocialPost;

fn main() {
    let post = SocialPost { /* … */ };

    println!("1 new post: {}", post.summarize());
}`;
export const MAIN_AFTER = MAIN_BEFORE.replace('SocialPost;', '{SocialPost, Summary};');
export const E0599_HEAD = 'error[E0599]: no method named `summarize` found for struct `SocialPost` in the current scope';
export const E0599_HELP = '   = help: items from traits can only be used if the trait is in scope';
export const E0599_USE = `   |
 1 + use aggregator::Summary;`;

// ---------------------------------------------------------------- orphan_ok, orphan
export const IMPL_1 = 'impl fmt::Display for SocialPost {';
export const IMPL_2 = 'impl<T> Summary for Vec<T> {';
export const IMPL_3 = 'impl<T> fmt::Display for Vec<T> {';
export const E0117 = `error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate
 --> src/lib.rs:3:1
  |
3 | impl<T> fmt::Display for Vec<T> {
  | ^^^^^^^^^^^^^^^^^^^^^^^^^------
  |                          |
  |                          \`Vec\` is not defined in the current crate`;

// ---------------------------------------------------------------- default_impl, default_calls
export const TRAIT_DEFAULT = `pub trait Summary {
    fn summarize(&self) -> String {
        String::from("(Read more...)")
    }
}`;
export const DEFAULT_LINE = '        String::from("(Read more...)")';
export const ARTICLE_EMPTY = 'impl Summary for NewsArticle {}';
export const OUT_DEFAULT = 'New article available! (Read more...)';
export const TRAIT_CALLS = `pub trait Summary {
    fn summarize_author(&self) -> String;

    fn summarize(&self) -> String {
        format!("(Read more from {}...)", self.summarize_author())
    }
}`;
export const IMPL_AUTHOR = `impl Summary for SocialPost {
    fn summarize_author(&self) -> String {
        format!("@{}", self.username)
    }
}`;
export const OUT_AUTHOR = '1 new post: (Read more from @horse_ebooks...)';

// ---------------------------------------------------------------- override_recurses
export const OVERRIDE = `impl Summary for SocialPost {
    fn summarize(&self) -> String {
        format!("@{} {}", self.username, self.summarize())
    }
}`;
export const WARN = `warning: function cannot return without recursing
  --> src/lib.rs:12:5
   |
12 |     fn summarize(&self) -> String {
   |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ cannot return without recursing`;

// ---------------------------------------------------------------- notify, notify_string, part2/check/notify_order
export const NOTIFY = `pub fn notify(item: &impl Summary) {
    println!("Breaking news! {}", item.summarize());
}`;
export const NOTIFY_T = `pub fn notify<T: Summary>(item: &T) {
    println!("Breaking news! {}", item.summarize());
}`;
export const OUT_NOTIFY = ['Breaking news! Penguins win the Stanley Cup Championship!, by Iceburgh (Pittsburgh, PA, USA)',
  'Breaking news! horse_ebooks: unfortunately, as you probably already know, people'];
export const E0277 = `error[E0277]: the trait bound \`String: Summary\` is not satisfied
  --> src/main.rs:4:12
   |
 4 |     notify(&String::from("hello"));
   |     ------ ^^^^^^^^^^^^^^^^^^^^^^ the trait \`Summary\` is not implemented for \`String\``;

// ---------------------------------------------------------------- two_same_err
export const SIG_ANY = 'pub fn notify_any(item1: &impl Summary, item2: &impl Summary) {';
export const SIG_SAME = 'pub fn notify_same<T: Summary>(item1: &T, item2: &T) {';
export const E0308 = `error[E0308]: mismatched types
  --> src/main.rs:25:27
   |
25 |     notify_same(&article, &post);
   |     -----------           ^^^^^ expected \`&NewsArticle\`, found \`&SocialPost\``;

// ---------------------------------------------------------------- plus_and_where
export const PLUS = `pub fn notify(item: &(impl Summary + Display)) {
    println!("{item}: {}", item.summarize());
}`;
export const PLUS_T = `pub fn notify_bound<T: Summary + Display>(item: &T) {
    println!("{item}: {}", item.summarize());
}`;
export const OUT_PLUS = '@horse_ebooks: horse_ebooks: unfortunately, as you probably already know, people';
export const LONG_SIG = 'fn some_function<T: Display + Clone, U: Clone + Debug>(t: &T, u: &U) -> i32 {';
export const WHERE = `fn some_function<T, U>(t: &T, u: &U) -> i32
where
    T: Display + Clone,
    U: Clone + Debug,
{`;

// ---------------------------------------------------------------- returns_impl, returns_impl_hidden, returns_two
export const RET = `pub fn returns_summarizable() -> impl Summary {
    SocialPost {
        username: String::from("horse_ebooks"),
        content: String::from(
            "unfortunately, as you probably already know, people",
        ),
        reply: false,
        repost: false,
    }
}`;
export const OUT_RET = 'horse_ebooks: unfortunately, as you probably already know, people';
export const E0609 = `error[E0609]: no field \`username\` on type \`impl Summary\`
 --> src/main.rs:5:25
  |
5 |     println!("{}", item.username);
  |                         ^^^^^^^^ unknown field`;
export const RET_TWO = `pub fn returns_summarizable(switch: bool) -> impl Summary {
    if switch {
        NewsArticle { /* … */ }
    } else {
        SocialPost { /* … */ }
    }
}`;
export const E0308_IF = `error[E0308]: \`if\` and \`else\` have incompatible types
  --> src/lib.rs:50:9`;
export const E0308_IF2 = `   | | |_________^ expected \`NewsArticle\`, found \`SocialPost\`
58 | |       }
   | |_______- \`if\` and \`else\` have incompatible types`;

// ---------------------------------------------------------------- pair, pair_err, to_string
export const PAIR = `impl<T> Pair<T> {
    fn new(x: T, y: T) -> Self {
        Self { x, y }
    }
}

impl<T: Display + PartialOrd> Pair<T> {
    fn cmp_display(&self) {
        if self.x >= self.y {
            println!("The largest member is x = {}", self.x);
        } else {
            println!("The largest member is y = {}", self.y);
        }
    }
}`;
export const PAIR_NEW = 'let pair = Pair::new(3, 8);';
export const OUT_PAIR = 'The largest member is y = 8';
export const E0599_PAIR = 'error[E0599]: the method `cmp_display` exists for struct `Pair<Photo>`, but its trait bounds were not satisfied';
export const E0599_PAIR2 = `28 |     pair.cmp_display();
   |          ^^^^^^^^^^^ method cannot be called on \`Pair<Photo>\` due to unsatisfied trait bounds`;
export const TO_STRING = `impl<T: Display> ToString for T {
    // ...
}`;
export const LET_S = `let s = 3.to_string();
println!("{s:?}");`;
export const OUT_S = '"3"';

/** Not checked word for word: each carries a tag on screen. */
export const ILLUS: Record<string, string> = {
  MAIN_BEFORE: 'check/cases/no_trait_in_scope main.rs with the field values cut to /* … */ (tagged "fields trimmed")',
  MAIN_AFTER: 'the same, with the use line of check/cases/summary (tagged "fields trimmed")',
  RET_TWO: 'check/cases/returns_two with the field values cut to /* … */ (tagged "fields trimmed")',
  V_HEADLINE: 'a field value of check/cases/summary', V_AUTHOR: 'a field value of check/cases/summary', V_LOCATION: 'a field value of check/cases/summary',
  V_USER: 'a field value of check/cases/summary', V_CONTENT: 'a field value of check/cases/summary',
};
