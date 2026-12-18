// Every listing and output on screen, copied by a script from ../../check (rustc 1.98.1, edition 2024) and ../check.
// Trimmed or rearranged text is in ILLUS at the end.
export const LOST = "let n = split.load(Relaxed);\nsplit.store(n + 1, Relaxed);";
export const STOP_STATIC = "static STOP: AtomicBool = AtomicBool::new(false);";
export const STOP_LOOP = "while !STOP.load(Relaxed) {\n    some_work();\n}";
export const STOP_MATCH = "for line in std::io::stdin().lines() {\n    match line.unwrap().as_str() {\n        \"help\" => println!(\"commands: help, stop\"),\n        \"stop\" => break,\n        cmd => println!(\"unknown command: {cmd:?}\"),\n    }\n}";
export const STOP_SET = "STOP.store(true, Relaxed);";
export const STOP_OUT = "unknown command: \"hlep\"\ncommands: help, stop\n[finished]";
export const PROG_W = "for i in 0..100 {\n    process_item(i);\n    num_done.store(i + 1, Relaxed);\n}";
export const PROG_M = "loop {\n    let n = num_done.load(Relaxed);\n    if n == 100 { break; }\n    println!(\"Working.. {n}/100 done\");\n    thread::sleep(Duration::from_secs(1));\n}";
export const PROG_OUT = "Working.. 0/100 done\nWorking.. 21/100 done\nWorking.. 44/100 done\nWorking.. 66/100 done\nWorking.. 88/100 done\nDone!";
export const PARK = "thread::park_timeout(Duration::from_secs(1));";
export const UNPARK = "num_done.store(i + 1, Relaxed);\nmain_thread.unpark(); // Wake up the main thread.";
export const SLEEP = "thread::sleep(Duration::from_secs(1));";
export const GETX = "fn get_x() -> u64 {\n    static X: AtomicU64 = AtomicU64::new(0);\n    let mut x = X.load(Relaxed);\n    if x == 0 {\n        x = calculate_x();\n        X.store(x, Relaxed);\n    }\n    x\n}";
export const ONCE = "fn get_x() -> u64 {\n    static X: OnceLock<u64> = OnceLock::new();\n    *X.get_or_init(calculate_x)\n}";
export const FETCH = "let a = AtomicI32::new(100);\nlet b = a.fetch_add(23, Relaxed);\nlet c = a.load(Relaxed);";
export const FOUR_REF = "let num_done = &AtomicUsize::new(0);";
export const FOUR_SPAWN = "for t in 0..4 {\n    s.spawn(move || {";
export const FOUR_ADD = "num_done.fetch_add(1, Relaxed);";
export const FOUR_STATS = "num_done.fetch_add(1, Relaxed);\ntotal_time.fetch_add(time_taken, Relaxed);\nmax_time.fetch_max(time_taken, Relaxed);";
export const ID1 = "fn allocate_new_id() -> u32 {\n    static NEXT_ID: AtomicU32 = AtomicU32::new(0);\n    NEXT_ID.fetch_add(1, Relaxed)\n}";
export const ID2 = "// This version is problematic.\nfn allocate_new_id() -> u32 {\n    static NEXT_ID: AtomicU32 = AtomicU32::new(0);\n    let id = NEXT_ID.fetch_add(1, Relaxed);\n    assert!(id < 1000, \"too many IDs!\");\n    id\n}";
export const ID_ABORT = "fn allocate_new_id() -> u32 {\n    static NEXT_ID: AtomicU32 = AtomicU32::new(0);\n    let id = NEXT_ID.fetch_add(1, Relaxed);\n    if id >= 1000 {\n        std::process::abort();\n    }\n    id\n}";
export const ID_SUB = "fn allocate_new_id() -> u32 {\n    static NEXT_ID: AtomicU32 = AtomicU32::new(0);\n    let id = NEXT_ID.fetch_add(1, Relaxed);\n    if id >= 1000 {\n        NEXT_ID.fetch_sub(1, Relaxed);\n        panic!(\"too many IDs!\");\n    }\n    id\n}";
export const ID_CAS = "fn allocate_new_id() -> u32 {\n    static NEXT_ID: AtomicU32 = AtomicU32::new(0);\n    let mut id = NEXT_ID.load(Relaxed);\n    loop {\n        assert!(id < 1000, \"too many IDs!\");\n        match NEXT_ID.compare_exchange_weak(id, id + 1, Relaxed, Relaxed) {\n            Ok(_) => return id,\n            Err(v) => id = v,\n        }\n    }\n}";
export const ID_UPD = "fn allocate_new_id() -> u32 {\n    static NEXT_ID: AtomicU32 = AtomicU32::new(0);\n    NEXT_ID.fetch_update(Relaxed, Relaxed,\n        |n| n.checked_add(1)).expect(\"too many IDs!\")\n}";
export const INC = "fn increment(a: &AtomicU32) {\n    let mut current = a.load(Relaxed);\n    loop {\n        let new = current + 1;\n        match a.compare_exchange(current, new, Relaxed, Relaxed) {\n            Ok(_) => return,\n            Err(v) => current = v,\n        }\n    }\n}";
export const KEY_CAS = "fn get_key() -> u64 {\n    static KEY: AtomicU64 = AtomicU64::new(0);\n    let key = KEY.load(Relaxed);\n    if key == 0 {\n        let new_key = generate_random_key();\n        match KEY.compare_exchange(0, new_key, Relaxed, Relaxed) {\n            Ok(_) => new_key,\n            Err(k) => k,\n        }\n    } else {\n        key\n    }\n}";
export const KEY_STORE = "KEY.store(new_key, Relaxed); new_key";
export const ASM_S = "_strong:\n    mov   w8, #4\nLBB0_1:\n    ldxr  w9, [x0]\n    cmp   w9, #3\n    b.ne  LBB0_4\n    stxr  w9, w8, [x0]\n    cbnz  w9, LBB0_1\n    mov   w0, #1\n    ret\nLBB0_4:\n    mov   w0, wzr\n    clrex\n    ret";
export const ASM_W = "_weak:\n    ldxr  w8, [x0]\n    cmp   w8, #3\n    b.ne  LBB1_3\n    mov   w8, #4\n    stxr  w9, w8, [x0]\n    cbnz  w9, LBB1_4\n    mov   w0, #1\n    ret\nLBB1_3:\n    mov   w0, wzr\n    clrex\n    ret\nLBB1_4:\n    mov   w0, wzr\n    ret";
export const SIGS = "pub fn load(&self, ordering: Ordering) -> i32;\npub fn store(&self, value: i32, ordering: Ordering);";
export const CX_SIG = "pub fn compare_exchange(\n    &self,\n    expected: i32,\n    new: i32,\n    success_order: Ordering,\n    failure_order: Ordering\n) -> Result<i32, i32>";
export const ILLUS: Record<string, string> = {
  "PROG_W": "a comment is left out",
  "KEY_CAS": "match arms put on separate lines",
  "INC": "the retry counter line is left out",
  "ASM_S": "tabs turned into spaces",
  "ASM_W": "tabs turned into spaces",
  "ID1": "`pub` dropped; otherwise as in ../check/listings.rs",
  "ID2": "`pub` dropped; otherwise as in ../check/listings.rs",
  "ID_ABORT": "`pub` dropped; otherwise as in ../check/listings.rs",
  "ID_SUB": "`pub` dropped; otherwise as in ../check/listings.rs",
  "ID_CAS": "`pub` dropped; otherwise as in ../check/listings.rs",
  "ID_UPD": "`pub` dropped; otherwise as in ../check/listings.rs",
  "SIGS": "the two signatures, without attributes",
  "CX_SIG": "the signature, with descriptive argument names"
};
