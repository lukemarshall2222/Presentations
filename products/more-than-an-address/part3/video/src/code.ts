// Everything shown on screen as real code or output, copied from ../../check/cases and ../../check/expected
// (by a script, not retyped). Trimmed or drawn text is in ILLUS and carries a tag on screen.
export const CELL_OPENING = "let list = RefCell::new(vec![1, 2, 3]);\nlist.borrow_mut().push(4);\nprintln!(\"{list:?}\");";
export const OUT_OPENING = "RefCell { value: [1, 2, 3, 4] }";
export const TWO_ITEMS = "fn main() {\n    let mut v = vec![1, 2];\n    let first = &mut v[0];\n    let second = &mut v[1];\n    *first += 10;\n    *second += 10;\n}";
export const E0499 = "error[E0499]: cannot borrow `v` as mutable more than once at a time\n --> src/main.rs:4:23\n  |\n3 |     let first = &mut v[0];\n  |                      - first mutable borrow occurs here\n4 |     let second = &mut v[1];\n  |                       ^ second mutable borrow occurs here\n5 |     *first += 10;\n  |     ------------ first borrow later used here";
export const TRAIT = "pub trait Messenger {\n    fn send(&self, msg: &str);\n}";
export const MOCK_STRUCT = "struct MockMessenger {\n    sent_messages: Vec<String>,\n}";
export const SEND_PLAIN = "fn send(&self, message: &str) {\n    self.sent_messages.push(String::from(message));\n}";
export const TEST_PLAIN = "limit_tracker.set_value(80);\n\nassert_eq!(mock_messenger.sent_messages.len(), 1);";
export const E0596 = "error[E0596]: cannot borrow `self.sent_messages` as mutable, as it is behind a `&` reference\n  --> src/lib.rs:61:13\n   |\n61 |             self.sent_messages.push(String::from(message));\n   |             ^^^^^^^^^^^^^^^^^^ `self` is a `&` reference, so it cannot be borrowed as mutable\n   |\nhelp: consider changing this to be a mutable reference in the `impl` method and the `trait` definition\n   |\n 2 ~     fn send(&mut self, msg: &str);\n 3 | }\n...\n59 |     impl Messenger for MockMessenger {\n60 ~         fn send(&mut self, message: &str) {";
export const FIELD_CELL = "sent_messages: RefCell<Vec<String>>,";
export const SEND_CELL = "fn send(&self, message: &str) {\n    self.sent_messages\n        .borrow_mut()\n        .push(String::from(message));\n}";
export const ASSERT_CELL = "assert_eq!(\n    mock_messenger.sent_messages.borrow().len(),\n    1\n);";
export const TEST_OK = "running 1 test\ntest tests::it_sends_an_over_75_percent_warning_message ... ok";
export const SEND_TWICE = "fn send(&self, message: &str) {\n    let mut one_borrow = self.sent_messages.borrow_mut();\n    let mut two_borrow = self.sent_messages.borrow_mut();\n\n    one_borrow.push(String::from(message));\n    two_borrow.push(String::from(message));\n}";
export const TEST_LINE = "test tests::it_sends_an_over_75_percent_warning_message ... ok";
export const ALREADY = "RefCell already borrowed";
export const CELL_COUNTS = "let cell = RefCell::new(5);\n\nlet one = cell.borrow();\nlet two = cell.borrow();\nprintln!(\"two readers: {} and {}\", *one, *two);\nprintln!(\"can write now? {}\", cell.try_borrow_mut().is_ok());\n\ndrop(one);\ndrop(two);\nprintln!(\"can write now? {}\", cell.try_borrow_mut().is_ok());";
export const OUT_COUNTS = "two readers: 5 and 5\ncan write now? false\ncan write now? true";
export const REF_QUIZ = "let mut list = vec![1, 2, 3];\nlet first = &list;\nprintln!(\"{}\", first.len());\nlist.push(4);\nprintln!(\"{list:?}\");";
export const CELL_QUIZ = "let list = RefCell::new(vec![1, 2, 3]);\nlet first = list.borrow();\nprintln!(\"{}\", first.len());\nlist.borrow_mut().push(4);\nprintln!(\"{list:?}\");";
export const CELL_QUIZ_FIXED = "let list = RefCell::new(vec![1, 2, 3]);\n{\n    let first = list.borrow();\n    println!(\"{}\", first.len());\n}\nlist.borrow_mut().push(4);\nprintln!(\"{list:?}\");";
export const OUT_REF_QUIZ = "3\n[1, 2, 3, 4]";
export const OUT_CELL_QUIZ_FIXED = "3\nRefCell { value: [1, 2, 3, 4] }";
export const E0277 = "error[E0277]: `RefCell<i32>` cannot be shared between threads safely";
export const SHARED_ADD = "*value.borrow_mut() += 10;";
export const OUT_SHARED = "a after = Cons(RefCell { value: 15 }, Nil)\nb after = Cons(RefCell { value: 3 }, Cons(RefCell { value: 15 }, Nil))\nc after = Cons(RefCell { value: 4 }, Cons(RefCell { value: 15 }, Nil))";
export const SHARED_LETS = "let value = Rc::new(RefCell::new(5));\n\nlet a = Rc::new(Cons(Rc::clone(&value), Rc::new(Nil)));\n\nlet b = Cons(Rc::new(RefCell::new(3)), Rc::clone(&a));\nlet c = Cons(Rc::new(RefCell::new(4)), Rc::clone(&a));";
export const CYCLE_ENUM = "enum List {\n    Cons(i32, RefCell<Rc<List>>),\n    Nil,\n}";
export const CYCLE_LINK = "if let Some(link) = a.tail() {\n    *link.borrow_mut() = Rc::clone(&b);\n}";
export const CYCLE_LETS = "let a = Rc::new(Cons(5, RefCell::new(Rc::new(Nil))));";
export const OUT_CYCLE4 = "a initial rc count = 1\na next item = Some(RefCell { value: Nil })\na rc count after b creation = 2\nb initial rc count = 1";
export const OUT_CYCLE_AFTER = "b rc count after changing a = 2\na rc count after changing a = 2";
export const OUT_NOCYCLE = "no cycle:\nb drained\na drained";
export const OUT_CYCLE = "cycle:\nend of main";
export const WEAK_BASICS = "let strong = Rc::new(5);\nlet weak = Rc::downgrade(&strong);\n\nprintln!(\"strong = {}, weak = {}\", Rc::strong_count(&strong), Rc::weak_count(&strong));\nprintln!(\"{:?}\", weak.upgrade());\n\ndrop(strong);\nprintln!(\"{:?}\", weak.upgrade());";
export const OUT_WEAK = "strong = 1, weak = 1\nSome(5)\nNone";
export const NODE_DOWN = "struct Node {\n    value: i32,\n    children: RefCell<Vec<Rc<Node>>>,\n}";
export const NODE_WEAK = "struct Node {\n    value: i32,\n    parent: RefCell<Weak<Node>>,\n    children: RefCell<Vec<Rc<Node>>>,\n}";
export const TREE_SET = "*leaf.parent.borrow_mut() = Rc::downgrade(&branch);";
export const OUT_TREE = "leaf parent = None\nleaf parent = Some(Node { value: 5, parent: RefCell { value: (Weak) }, children: RefCell { value: [Node { value: 3, parent: RefCell { value: (Weak) }, children: RefCell { value: [] } }] } })";
export const OUT_DROPPED = "leaf strong = 1, weak = 0\nbranch strong = 1, weak = 1\nleaf strong = 2, weak = 0\nnode 5 dropped\nleaf parent = None\nleaf strong = 1, weak = 0\nnode 3 dropped";
export const REF_QUIZ_MAIN = "fn main() {\n    let mut list = vec![1, 2, 3];\n    let first = &list;\n    println!(\"{}\", first.len());\n    list.push(4);\n    println!(\"{list:?}\");\n}";
export const CELL_QUIZ_MAIN = "fn main() {\n    let list = RefCell::new(vec![1, 2, 3]);\n    let first = list.borrow();\n    println!(\"{}\", first.len());\n    list.borrow_mut().push(4);\n    println!(\"{list:?}\");\n}";
export const CELL_QUIZ_FIXED_MAIN = "fn main() {\n    let list = RefCell::new(vec![1, 2, 3]);\n    {\n        let first = list.borrow();\n        println!(\"{}\", first.len());\n    }\n    list.borrow_mut().push(4);\n    println!(\"{list:?}\");\n}";
export const WEAK_LETS = "let strong = Rc::new(5);\nlet weak = Rc::downgrade(&strong);";
export const WEAK_DROP = "drop(strong);";
export const WEAK_ASK = "println!(\"{:?}\", weak.upgrade());";
export const OUT_TREE_COUNTS = "branch strong = 1, weak = 1\nleaf strong = 2, weak = 0\nnode 5 dropped\nleaf parent = None\nleaf strong = 1, weak = 0";
export const LEAF_NONE = "leaf parent = None";
export const TEST_RESULT = "test result: ok. 1 passed; 0 failed; …";
export const PANIC_AT = "panicked at src/lib.rs:63:53:";
export const PANIC_MAIN = "panicked at src/main.rs:7:10:";
export const RUNAWAY = "a next item = Some(RefCell { value: Cons(10, RefCell { value: Cons(5, RefCell { value: Cons(10, RefCell { value: Cons(5, RefCell { value: Cons(10, RefCell { val";
export const OVERFLOW = "thread 'main' has overflowed its stack";
export const REF_BLOCK = "let one = cell.borrow();\n{\n    let two = cell.borrow();\n}";
export const MATCH_PARENT = "match leaf.parent.borrow().upgrade() {\n    Some(parent) => println!(\"parent = {}\", parent.value),\n    None => println!(\"no parent\"),\n}";
export const ILLUS: Record<string, string> = {
  TEST_RESULT: "cargo test's result line, cut after the failed count (output trimmed)",
  PANIC_AT: "mock_twice's panic line without the thread's name and number (output trimmed)",
  PANIC_MAIN: "cell_quiz's panic line without the thread's name and number (output trimmed)",
  RUNAWAY: "cycle_print's last stdout line, cut at 160 characters by check.py (output trimmed)",
  OVERFLOW: "cycle_print's stderr line without the thread number (output trimmed)",
  REF_BLOCK: "a borrow handed back at a closing brace, drawn for S0301 (illustration)",
  MATCH_PARENT: "the two arms an Option needs, not compiled (illustration, as the outline says)",
};
