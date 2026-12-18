// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs,
// rustc/cargo 1.98.1). Lines shown without their surroundings are listed in ILLUS with the reason, and tagged on screen.
// check/cases/drop_two/src/main.rs
export const DROP_DEF = `struct CustomSmartPointer {
    data: String,
}

impl Drop for CustomSmartPointer {
    fn drop(&mut self) {
        println!(
            "Dropping CustomSmartPointer with data \`{}\`!",
            self.data
        );
    }
}`;
// check/cases/drop_two/src/main.rs
export const DROP_MAIN = `fn main() {
    let c = CustomSmartPointer {
        data: String::from("my stuff"),
    };
    let d = CustomSmartPointer {
        data: String::from("other stuff"),
    };
    println!("CustomSmartPointers created");
}`;
// check/expected/drop_two.txt
export const DROP_OUT = `CustomSmartPointers created
Dropping CustomSmartPointer with data \`other stuff\`!
Dropping CustomSmartPointer with data \`my stuff\`!`;
// check/cases/drop_scope/src/main.rs
export const SCOPE_MAIN = `fn main() {
    let a = CustomSmartPointer { data: String::from("first") };
    {
        let b = CustomSmartPointer { data: String::from("second") };
    }
    let c = CustomSmartPointer { data: String::from("third") };
    println!("end of main");
}`;
// check/expected/drop_scope.txt
export const SCOPE_OUT = `Dropping CustomSmartPointer with data \`second\`!
end of main
Dropping CustomSmartPointer with data \`third\`!
Dropping CustomSmartPointer with data \`first\`!`;
// check/cases/drop_moved/src/main.rs
export const KEEP_FN = `fn keep(p: CustomSmartPointer) {
    println!("keep has \`{}\`", p.data);
}`;
// check/cases/drop_moved/src/main.rs
export const KEEP_MAIN = `fn main() {
    let c = CustomSmartPointer {
        data: String::from("some data"),
    };
    keep(c);
    println!("end of main");
}`;
// check/expected/drop_moved.txt
export const KEEP_OUT = `keep has \`some data\`
Dropping CustomSmartPointer with data \`some data\`!
end of main`;
// check/cases/drop_method/src/main.rs
export const METHOD_MAIN = `fn main() {
    let c = CustomSmartPointer {
        data: String::from("some data"),
    };
    println!("CustomSmartPointer created");
    c.drop();
    println!(
        "CustomSmartPointer dropped before the end of main"
    );
}`;
// check/expected/drop_method.txt
export const E0040 = `error[E0040]: explicit use of destructor method
  --> src/main.rs:19:7
   |
19 |     c.drop();
   |       ^^^^ explicit destructor calls not allowed
   |
help: consider using \`drop\` function
   |
19 -     c.drop();
19 +     drop(c);
   |`;
// check/cases/drop_fn/src/main.rs
export const FN_MAIN = `fn main() {
    let c = CustomSmartPointer {
        data: String::from("some data"),
    };
    println!("CustomSmartPointer created");
    drop(c);
    println!(
        "CustomSmartPointer dropped before the end of main"
    );
}`;
// check/expected/drop_fn.txt
export const FN_OUT = `CustomSmartPointer created
Dropping CustomSmartPointer with data \`some data\`!
CustomSmartPointer dropped before the end of main`;
// check/cases/drop_after/src/main.rs
export const AFTER_MAIN = `fn main() {
    let c = CustomSmartPointer {
        data: String::from("some data"),
    };
    println!("CustomSmartPointer created");
    drop(c);
    println!("{}", c.data);
}`;
// check/expected/drop_after.txt
export const E0382_AFTER_HEAD = `error[E0382]: borrow of moved value: \`c\``;
// check/expected/drop_after.txt
export const E0382_AFTER_LABEL = `   |                    ^^^^^^ value borrowed here after move`;
// check/expected/drop_boxed.txt
export const BOXED_OUT = `end of main
Dropping CustomSmartPointer with data \`on the heap\`!`;
// check/cases/share_box/src/main.rs
export const BOX_ENUM = `enum List {
    Cons(i32, Box<List>),
    Nil,
}`;
// check/cases/share_box/src/main.rs
export const BOX_MAIN = `    let a = Cons(5, Box::new(Cons(10, Box::new(Nil))));
    let b = Cons(3, Box::new(a));
    let c = Cons(4, Box::new(a));`;
// check/expected/share_box.txt
export const E0382_BOX = `error[E0382]: use of moved value: \`a\`
  --> src/main.rs:11:30
   |
 9 |     let a = Cons(5, Box::new(Cons(10, Box::new(Nil))));
   |         - move occurs because \`a\` has type \`List\`, which does not implement the \`Copy\` trait
10 |     let b = Cons(3, Box::new(a));
   |                              - value moved here
11 |     let c = Cons(4, Box::new(a));
   |                              ^ value used here after move`;
// check/cases/share_ref/src/main.rs
export const REF_ENUM = `enum List<'a> {
    Cons(i32, &'a List<'a>),
    Nil,
}`;
// check/cases/share_ref/src/main.rs
export const REF_FN = `fn starts_with_three<'a>() -> List<'a> {
    let tail = Cons(5, &Nil);
    Cons(3, &tail)
}`;
// check/expected/share_ref.txt
export const E0515_HEAD = `error[E0515]: cannot return value referencing local variable \`tail\``;
// check/cases/share_rc/src/main.rs
export const RC_ENUM = `enum List {
    Cons(i32, Rc<List>),
    Nil,
}`;
// check/cases/share_rc/src/main.rs
export const RC_MAIN = `    let a = Rc::new(Cons(5, Rc::new(Cons(10, Rc::new(Nil)))));
    let b = Cons(3, Rc::clone(&a));
    let c = Cons(4, Rc::clone(&a));`;
// check/expected/share_same.txt
export const SAME_OUT = `b's tail is a: true
c's tail is a: true`;
// check/cases/rc_counts/src/main.rs
export const COUNTS_MAIN = `fn main() {
    let a = Rc::new(Cons(5, Rc::new(Cons(10, Rc::new(Nil)))));
    println!("count after creating a = {}", Rc::strong_count(&a));
    let b = Cons(3, Rc::clone(&a));
    println!("count after creating b = {}", Rc::strong_count(&a));
    {
        let c = Cons(4, Rc::clone(&a));
        println!(
            "count after creating c = {}",
            Rc::strong_count(&a)
        );
    }
    println!(
        "count after c goes out of scope = {}",
        Rc::strong_count(&a)
    );
}`;
// check/expected/rc_counts.txt
export const COUNTS_OUT = `count after creating a = 1
count after creating b = 2
count after creating c = 3
count after c goes out of scope = 2`;
// check/cases/rc_last/src/main.rs
export const FIRE_DEF = `struct Fire;

impl Drop for Fire {
    fn drop(&mut self) {
        println!("the fire is out");
    }
}`;
// check/cases/rc_last/src/main.rs
export const FIRE_MAIN = `fn main() {
    let first = Rc::new(Fire);
    let second = Rc::clone(&first);
    println!("count = {}", Rc::strong_count(&first));

    drop(first);
    println!("first has gone, count = {}", Rc::strong_count(&second));

    drop(second);
    println!("second has gone");
}`;
// check/expected/rc_last.txt
export const FIRE_OUT = `count = 2
first has gone, count = 1
the fire is out
second has gone`;
// check/cases/rc_quiz/src/main.rs
export const QUIZ_LINES = `    let a = Rc::new(String::from("soup"));
    let b = Rc::clone(&a);
    let c = b;
    let d = &a;`;
// check/expected/rc_quiz.txt
export const QUIZ_OUT = `count = 2`;
// check/cases/rc_clone_kinds/src/main.rs
export const KINDS_VEC = `    let v2 = v.clone();`;
// check/cases/rc_clone_kinds/src/main.rs
export const KINDS_RC = `    let r2 = Rc::clone(&r);`;
// check/expected/rc_clone_kinds.txt
export const KINDS_OUT = `same data after Vec clone: false
same data after Rc clone:  true`;
// check/cases/rc_mutate/src/main.rs
export const MUTATE_LINE = `    a.push_str(" of the day");`;
// check/expected/rc_mutate.txt
export const E0596_HEAD = `error[E0596]: cannot borrow data in an \`Rc\` as mutable`;
// check/expected/rc_thread.txt
export const E0277_HEAD = `error[E0277]: \`Rc<i32>\` cannot be sent between threads safely`;
// drawn, not compiled (outline Appendix A.13): tagged illustration on screen
export const DROP_COMMENTS = `// close the file
// free the memory`;
export const SCOPE_ILLUS = `{
    let c = …;
    // … use c …
    // drop(c) goes here
}`;
export const GUARD_ILLUS = `fn work() {
    let guard = …;
    tidy(&guard);

    // … more work …
    wait_for_the_lock();
}`;
// quoted from the standard library's documentation of std::mem::drop
export const STD_DROP = `pub fn drop<T>(_x: T) {}`;
// three lines side by side for the margin rule in S0505
export const CLONE_LINES = `let v2 = v.clone();
let r2 = Rc::clone(&r);
let s2 = s.clone();`;
export const ILLUS: Record<string, string> = {
  DROP_COMMENTS: 'Appendix A.13: the two comment lines in S2-1, drawn only (illustration)',
  SCOPE_ILLUS: 'Appendix A.13: the grey "// drop(c) goes here" line, drawn only (illustration)',
  GUARD_ILLUS: 'Appendix A.13: "let guard = …" in S3-1, drawn only (illustration)',
  STD_DROP: 'quoted from the standard library documentation (std::mem::drop); tagged "from the standard library"',
  CLONE_LINES: 'three lines for the eye-route device in S5-5; v.clone() and Rc::clone(&r) are from rc_clone_kinds, s.clone() added (for example)',
};
// check/cases/drop_method/src/main.rs (line 19 alone)
export const METHOD_CALL = `    c.drop();`;
// check/cases/drop_fn/src/main.rs (line 19 alone)
export const FN_CALL = `    drop(c);`;
