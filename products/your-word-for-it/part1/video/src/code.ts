// Every listing, message and output on screen, copied from ../../check (cases and recorded outputs, rustc/cargo 1.98.1)
// and ../check (u_which_block, compiled for S0803). Text that isn't in those files is listed in ILLUS with the reason,
// and tagged on screen.

// ---------------------------------------------------------------------------------------------- split_at_mut
// check/expected/u_split_safe.txt
export const E0499_HEAD = 'error[E0499]: cannot borrow `*values` as mutable more than once at a time';
// check/cases/u_split_safe/src/main.rs
export const SPLIT_SAFE = `fn split_at_mut(values: &mut [i32], mid: usize) -> (&mut [i32], &mut [i32]) {
    let len = values.len();

    assert!(mid <= len);

    (&mut values[..mid], &mut values[mid..])
}`;
// check/expected/u_split_safe.txt (the error, without the two unused-variable warnings and rustc's closing lines)
export const E0499 = `error[E0499]: cannot borrow \`*values\` as mutable more than once at a time
 --> src/main.rs:6:31
  |
1 | fn split_at_mut(values: &mut [i32], mid: usize) -> (&mut [i32], &mut [i32]) {
  |                         - let's call the lifetime of this reference \`'1\`
...
6 |     (&mut values[..mid], &mut values[mid..])
  |     --------------------------^^^^^^--------
  |     |     |                   |
  |     |     |                   second mutable borrow occurs here
  |     |     first mutable borrow occurs here
  |     returning this value requires that \`*values\` is borrowed for \`'1\`
  |
  = help: use \`.split_at_mut(position)\` to obtain two mutable non-overlapping sub-slices`;
// check/cases/u_split_use/src/main.rs
export const SPLIT_USE = `let mut v = vec![1, 2, 3, 4, 5, 6];

let r = &mut v[..];

let (a, b) = r.split_at_mut(3);

assert_eq!(a, &mut [1, 2, 3]);
assert_eq!(b, &mut [4, 5, 6]);
println!("a = {a:?}, b = {b:?}");`;
// check/expected/u_split_use.txt
export const SPLIT_USE_OUT = 'a = [1, 2, 3], b = [4, 5, 6]';
// check/cases/u_split_unsafe/src/main.rs
export const SPLIT_UNSAFE = `use std::slice;

fn split_at_mut(
    values: &mut [i32],
    mid: usize,
) -> (&mut [i32], &mut [i32]) {
    let len = values.len();
    let ptr = values.as_mut_ptr();

    assert!(mid <= len);

    unsafe {
        (
            slice::from_raw_parts_mut(ptr, mid),
            slice::from_raw_parts_mut(ptr.add(mid), len - mid),
        )
    }
}`;
// check/cases/u_split_unsafe/src/main.rs
export const SPLIT_SIG = `fn split_at_mut(
    values: &mut [i32],
    mid: usize,
) -> (&mut [i32], &mut [i32]) {
    let len = values.len();
    let ptr = values.as_mut_ptr();

    assert!(mid <= len);`;
// check/cases/u_split_unsafe/src/main.rs
export const SPLIT_MAIN = `let mut v = vec![1, 2, 3, 4, 5, 6];
let (a, b) = split_at_mut(&mut v, 3);
a[0] = 10;
b[0] = 40;
println!("a = {a:?}, b = {b:?}");
println!("v = {v:?}");`;
// check/expected/u_split_unsafe.txt
export const SPLIT_OUT = `a = [10, 2, 3], b = [40, 5, 6]
v = [10, 2, 3, 40, 5, 6]`;
// check/cases/u_split_unsafe_past_end/src/main.rs
export const SPLIT_7 = 'let (a, b) = split_at_mut(&mut v, 7);';
// check/expected/u_split_unsafe_past_end.txt (the thread id varies; the check records it as TID)
export const PANIC_7 = [`thread 'main' (4513025) panicked at src/main.rs:10:5:`, 'assertion failed: mid <= len'];
// check/expected/u_split_no_assert.txt
export const PANIC_OVF = [`thread 'main' (4513188) panicked at src/main.rs:13:53:`, 'attempt to subtract with overflow'];

// ---------------------------------------------------------------------------------------------- the borrow checker still runs
// check/cases/u_unsafe_still_checks/src/main.rs
export const STILL_CHECKS = `fn main() {
    let mut num = 5;
    unsafe {
        let r1 = &num;
        let r2 = &mut num;
        println!("r1 is: {r1}");
    }
}`;
// check/expected/u_unsafe_still_checks.txt
export const WARN_UNNEC = 'warning: unnecessary `unsafe` block';
// check/expected/u_unsafe_still_checks.txt
export const E0502_HEAD = 'error[E0502]: cannot borrow `num` as mutable because it is also borrowed as immutable';

// ---------------------------------------------------------------------------------------------- raw pointers
// check/cases/u_raw_deref/src/main.rs
export const RAW_MAKE = `let mut num = 5;

let r1 = &raw const num;
let r2 = &raw mut num;`;
// check/cases/u_raw_arbitrary/src/main.rs
export const RAW_ARB = `let address = 0x012345usize;
let r = address as *const i32;`;
// check/cases/u_raw_deref/src/main.rs
export const RAW_DEREF = `let mut num = 5;

let r1 = &raw const num;
let r2 = &raw mut num;

unsafe {
    println!("r1 is: {}", *r1);
    println!("r2 is: {}", *r2);
}`;
// check/expected/u_raw_deref.txt
export const RAW_DEREF_OUT = ['r1 is: 5', 'r2 is: 5'];
// check/expected/u_raw_no_unsafe.txt (the error only; the warning and rustc's closing lines are cut)
export const E0133_DEREF = `error[E0133]: dereference of raw pointer is unsafe and requires unsafe block
 --> src/main.rs:7:27
  |
7 |     println!("r1 is: {}", *r1);
  |                           ^^^ dereference of raw pointer`;
// check/cases/u_raw_write/src/main.rs
export const RAW_WRITE = `unsafe {
    *r2 = 6;
    println!("r1 is: {}", *r1);
}`;
// check/expected/u_raw_write.txt
export const RAW_WRITE_OUT = 'r1 is: 6';

// ---------------------------------------------------------------------------------------------- unsafe functions
// check/cases/u_dangerous/src/main.rs
export const DANGEROUS = `unsafe fn dangerous() {}

fn main() {
    unsafe {
        dangerous();
    }`;
// check/expected/u_dangerous_no_block.txt
export const E0133_DANGEROUS = `error[E0133]: call to unsafe function \`dangerous\` is unsafe and requires unsafe block
 --> src/main.rs:4:5
  |
4 |     dangerous();
  |     ^^^^^^^^^^^ call to unsafe function
  |
  = note: consult the function's documentation for information on how to avoid undefined behavior`;
// check/cases/u_unsafe_fn_body/src/main.rs
export const FN_BODY = `unsafe fn read(p: *const i32) -> i32 {
    *p
}`;
// check/expected/u_unsafe_fn_body.txt
export const WARN_FN_HEAD = 'warning[E0133]: dereference of raw pointer is unsafe and requires unsafe block';
// check/expected/u_unsafe_fn_body.txt
export const WARN_FN_NOTE = 'note: an unsafe function restricts its caller, but its body is safe by default';

// ---------------------------------------------------------------------------------------------- ten thousand items
// check/cases/u_arbitrary_slice/src/main.rs
export const ARB_SLICE = `let address = 0x01234usize;
let r = address as *mut i32;

let values: &[i32] = unsafe { slice::from_raw_parts_mut(r, 10000) };
println!("made a slice of {} items", values.len());
println!("first item: {}", values[0]);`;
// check/expected/u_arbitrary_slice.txt
export const ARB_OUT = 'made a slice of 10000 items';

// ---------------------------------------------------------------------------------------------- other languages
// check/cases/u_extern_abs/src/main.rs
export const EXTERN_ABS = `unsafe extern "C" {
    fn abs(input: i32) -> i32;
}

fn main() {
    unsafe {
        println!("Absolute value of -3 according to C: {}", abs(-3));
    }
}`;
// check/expected/u_extern_abs.txt
export const ABS_OUT = 'Absolute value of -3 according to C: 3';
// check/expected/u_extern_not_unsafe.txt
export const E_EXTERN = 'error: extern blocks must be unsafe';
// check/cases/u_extern_safe/src/main.rs
export const EXTERN_SAFE = `unsafe extern "C" {
    safe fn abs(input: i32) -> i32;
}

fn main() {
    println!("Absolute value of -3 according to C: {}", abs(-3));
}`;
// check/cases/u_call_from_c/src/lib.rs
export const CALL_FROM_C = `#[unsafe(no_mangle)]
pub extern "C" fn call_from_c() {
    println!("Just called a Rust function from C!");
}`;
// check/cases/u_call_from_c/main.c
export const C_MAIN = `void call_from_c(void);

int main(void) {
    call_from_c();
    return 0;
}`;
// check/expected/u_call_from_c.txt
export const FROM_C_OUT = 'Just called a Rust function from C!';
// check/expected/u_no_mangle_plain.txt
export const E_NO_MANGLE = 'error: unsafe attribute used without unsafe';
// check/cases/u_no_mangle_plain/src/main.rs
export const NO_MANGLE_PLAIN = '#[no_mangle]';

// ---------------------------------------------------------------------------------------------- globals
// check/cases/u_static_hello/src/main.rs
export const STATIC_HELLO = `static HELLO_WORLD: &str = "Hello, world!";

fn main() {
    println!("value is: {HELLO_WORLD}");
}`;
// check/expected/u_static_hello.txt
export const HELLO_OUT = 'value is: Hello, world!';
// check/cases/u_static_counter/src/main.rs
export const STATIC_COUNTER = `static mut COUNTER: u32 = 0;

/// SAFETY: calling this from more than a single thread at a time is undefined
/// behavior, so you *must* guarantee you only call it from a single thread at
/// a time.
unsafe fn add_to_count(inc: u32) {
    unsafe {
        COUNTER += inc;
    }
}

fn main() {
    unsafe {
        // SAFETY: This is only called from a single thread in \`main\`.
        add_to_count(3);
        println!("COUNTER: {}", *(&raw const COUNTER));
    }
}`;
// check/expected/u_static_counter.txt
export const COUNTER_OUT = 'COUNTER: 3';
// check/expected/u_static_no_unsafe.txt
export const E0133_STATIC = 'error[E0133]: use of mutable static is unsafe and requires unsafe block';
// check/cases/u_static_counter_ref/src/main.rs
export const PRINT_COUNTER = 'println!("COUNTER: {}", COUNTER);';
// check/expected/u_static_counter_ref.txt (the error without its notes and rustc's closing line)
export const E_STATIC_REF = `error: creating a shared reference to mutable static
 --> src/main.rs:6:33
  |
6 |         println!("COUNTER: {}", COUNTER);
  |                                 ^^^^^^^ shared reference to mutable static`;
// check/cases/u_static_counter/src/main.rs
export const PRINT_RAW = 'println!("COUNTER: {}", *(&raw const COUNTER));';

// ---------------------------------------------------------------------------------------------- unsafe traits, unions
// check/cases/u_unsafe_trait/src/main.rs
export const UNSAFE_TRAIT = `unsafe trait Foo {
    // methods go here
}

unsafe impl Foo for i32 {
    // method implementations go here
}`;
// check/expected/u_unsafe_trait_plain_impl.txt
export const E0200_HEAD = 'error[E0200]: the trait `Foo` requires an `unsafe impl` declaration';
// check/cases/u_send_raw/src/main.rs
export const SHARED = `struct Shared {
    ptr: *mut i32,
}`;
// check/expected/u_send_raw.txt
export const E0277_HEAD = 'error[E0277]: `*mut i32` cannot be sent between threads safely';
// check/expected/u_send_raw.txt
export const E0277_NOTE = 'note: required because it appears within the type `Shared`';
// check/cases/u_send_raw_unsafe_impl/src/main.rs
export const UNSAFE_SEND = `// SAFETY: only one thread ever uses \`ptr\`, and only to check it for null.
unsafe impl Send for Shared {}`;
// check/expected/u_send_raw_unsafe_impl.txt
export const SEND_OUT = 'null? false';
// check/cases/u_union/src/main.rs
export const UNION = `union IntOrFloat {
    i: u32,
    f: f32,
}

fn main() {
    let u = IntOrFloat { f: 1.0 };
    let bits = unsafe { u.i };
    println!("1.0 as bits: {bits:#x}");
}`;
// check/expected/u_union.txt
export const UNION_OUT = '1.0 as bits: 0x3f800000';
// check/expected/u_union_no_unsafe.txt
export const E0133_UNION = 'error[E0133]: access to union field is unsafe and requires unsafe block';

// ---------------------------------------------------------------------------------------------- the pause in S0803
// ../check/u_which_block/src/main.rs (compiled 2026-12-17: exactly the second and fifth lines are E0133)
export const FIVE = [
  'let r = &raw const num;',
  'let n = *r;',
  'let (a, b) = split_at_mut(&mut v, 3);',
  'let s = HELLO_WORLD;',
  'COUNTER += 1;',
];

// ---------------------------------------------------------------------------------------------- not compiled
// the long file in S0203: made-up lines, too small to read (tagged illustration)
export const LONG_FILE = Array.from({length: 74}, (_, i) => ['fn tick(&mut self, now: Instant) {', '    let due = self.queue.peek();', '    if let Some(job) = due {', '        self.run(job);', '    }', '}', '', 'impl Scheduler {', '    pub fn new() -> Self {', '        Self { queue: Queue::new() }', '    }'][i % 11]);
// the two unsafe blocks in the long file of S0203 (made up, tagged illustration)
export const BLOCK_A = ['unsafe {', '    let p = buf.as_mut_ptr();', '    *p.add(i) = byte;', '}'];
export const BLOCK_B = ['unsafe {', '    COUNT += 1;', '}'];
// the shell's line for the killed process, without its prefix, pid and command (tagged output trimmed)
export const SEGV = 'Segmentation fault: 11';
// nm's lines without their symbol-type letter (tagged output trimmed)
export const MANGLED = '__RNvCs…_9u_mangled11call_from_c';
export const PLAIN_SYM = '_call_from_c';
// the two Miri commands, shown as text and not run (tagged not run here)
export const MIRI = ['cargo +nightly miri run', 'cargo +nightly miri test'];
export const ILLUS: Record<string, string> = {
  LONG_FILE: 'made-up lines for the long file in S0203 (illustration)',
  BLOCK_A: 'made-up unsafe block in the long file of S0203 (illustration)',
  BLOCK_B: 'made-up unsafe block in the long file of S0203 (illustration)',
  SEGV: "the shell's 'Segmentation fault: 11', cut from its line (output trimmed)",
  MANGLED: "nm's line without the symbol-type letter t (output trimmed)",
  PLAIN_SYM: "nm's line without the symbol-type letter T (output trimmed)",
  MIRI: 'commands shown as text, never run: no nightly toolchain here (not run here)',
};
