// Every listing, reply and Lean message on screen, sliced by gencode.py (builder scratch) out of ../../check (cases and
// expected, Lean v4.36.0-rc2) and ../check (p1_except_nested, run for this video). Text that is not in those files is
// in ILLUS with the reason, and carries an 'illustration' / 'for example' / 'output trimmed' tag on screen.

// check/cases/recap_option.lean:1-2
export const RECAP_EVALS = "#eval [10, 20, 30][2]?\n#eval [10, 20][2]?";
// check/cases/recap_option.lean:3-3
export const RECAP_FUN = "#eval (fun x => x + 1) 4";
// check/cases/recap_option.lean:4-4
export const RECAP_PAIR = "#check ((1, 2) : Nat × Nat)";
// check/cases/recap_option.lean:5-8
export const RECAP_DESCRIBE = "def describe (o : Option Nat) : String :=\n  match o with\n  | none => \"nothing\"\n  | some n => s!\"got {n}\"";
// check/cases/recap_option.lean:9-10
export const RECAP_DESC_EVALS = "#eval describe [10, 20, 30][2]?\n#eval describe [10, 20][2]?";
// check/expected/recap_option.txt (stdout 1-6)
export const RECAP_OUT = "some 30\nnone\n5\n(1, 2) : Nat × Nat\n\"got 30\"\n\"nothing\"";
// check/cases/opt_nested.lean:1-2
export const FIRST = "def first (xs : List α) : Option α :=\n  xs[0]?";
// check/cases/opt_nested.lean:4-11
export const FT_MATCH = "def firstThird (xs : List α) : Option (α × α) :=\n  match xs[0]? with\n  | none => none\n  | some first =>\n    match xs[2]? with\n    | none => none\n    | some third =>\n      some (first, third)";
// check/cases/opt_nested.lean:13-26
export const FTFS_MATCH = "def firstThirdFifthSeventh (xs : List α) : Option (α × α × α × α) :=\n  match xs[0]? with\n  | none => none\n  | some first =>\n    match xs[2]? with\n    | none => none\n    | some third =>\n      match xs[4]? with\n      | none => none\n      | some fifth =>\n        match xs[6]? with\n        | none => none\n        | some seventh =>\n          some (first, third, fifth, seventh)";
// check/cases/opt_nested.lean:30-31
export const FT_EVALS = "#eval firstThird [10, 20, 30]\n#eval firstThird [10, 20]";
// check/expected/opt_nested.txt (stdout 3-4)
export const FT_OUT = "some (10, 30)\nnone";
// check/cases/opt_andthen.lean:1-4
export const ANDTHEN_OPT = "def andThen (opt : Option α) (next : α → Option β) : Option β :=\n  match opt with\n  | none => none\n  | some x => next x";
// check/cases/opt_andthen.lean:35-36
export const ANDTHEN_EVALS = "#eval andThen (none : Option Nat) (fun x => some (x + 1))\n#eval andThen (some 4) (fun x => some (x + 1))";
// check/expected/opt_andthen.txt (stdout 6-7)
export const ANDTHEN_OUT = "none\nsome 5";
// check/cases/opt_andthen.lean:6-9
export const FT_ANDTHEN = "def firstThird (xs : List α) : Option (α × α) :=\n  andThen xs[0]? fun first =>\n  andThen xs[2]? fun third =>\n  some (first, third)";
// check/cases/opt_nested.lean:30-30
export const FT_EVAL1 = "#eval firstThird [10, 20, 30]";
// check/expected/opt_andthen.txt (stdout 1-1)
export const FT_OUT1 = "some (10, 30)";
// check/cases/opt_andthen.lean:16-16
export const INFIX_DECL = "infixl:55 \" ~~> \" => andThen";
// check/cases/opt_andthen.lean:18-21
export const FT_INFIX = "def firstThirdInfix (xs : List α) : Option (α × α) :=\n  xs[0]? ~~> fun first =>\n  xs[2]? ~~> fun third =>\n  some (first, third)";
// check/cases/opt_andthen.lean:23-28
export const FTFS_INFIX = "def firstThirdFifthSeventh (xs : List α) : Option (α × α × α × α) :=\n  xs[0]? ~~> fun first =>\n  xs[2]? ~~> fun third =>\n  xs[4]? ~~> fun fifth =>\n  xs[6]? ~~> fun seventh =>\n  some (first, third, fifth, seventh)";
// check/cases/opt_andthen.lean:34-34
export const FTFS_EVAL5 = "#eval firstThirdFifthSeventh [1, 2, 3, 4, 5]";
// check/cases/opt_andthen.lean:33-33
export const FTFS_EVAL7 = "#eval firstThirdFifthSeventh [1, 2, 3, 4, 5, 6, 7]";
// check/expected/opt_andthen.txt (stdout 5-5)
export const FTFS_OUT5 = "none";
// check/expected/opt_andthen.txt (stdout 4-4)
export const FTFS_OUT7 = "some (1, 3, 5, 7)";
// check/cases/infix_assoc.lean:1-1
export const POW1 = "#eval 2 ^ 3 ^ 2";
// check/cases/infix_assoc.lean:2-2
export const POW2 = "#eval (2 ^ 3) ^ 2";
// check/expected/infix_assoc.txt (stdout 1-1)
export const POW_OUT1 = "512";
// check/expected/infix_assoc.txt (stdout 2-2)
export const POW_OUT2 = "64";
// check/cases/infix_noassoc.lean:4-4
export const NOASSOC = "#check x < y < z";
// check/cases/except_get.lean:1-4
export const GET = "def get (xs : List α) (i : Nat) : Except String α :=\n  match xs[i]? with\n  | none => Except.error s!\"Index {i} not found (maximum is {xs.length - 1})\"\n  | some x => Except.ok x";
// check/cases/except_get.lean:6-7
export const PLANTS = "def ediblePlants : List String :=\n  [\"ramsons\", \"sea plantain\", \"sea buckthorn\", \"garden nasturtium\"]";
// check/cases/except_get.lean:9-10
export const GET_EVALS = "#eval get ediblePlants 2\n#eval get ediblePlants 4";
// check/expected/except_get.txt (stdout 1-2)
export const GET_OUT = "Except.ok \"sea buckthorn\"\nExcept.error \"Index 4 not found (maximum is 3)\"";
// check/cases/p1_except_nested.lean:9-22
export const FTFS_EXC_MATCH = "def firstThirdFifthSeventh (xs : List α) : Except String (α × α × α × α) :=\n  match get xs 0 with\n  | Except.error msg => Except.error msg\n  | Except.ok first =>\n    match get xs 2 with\n    | Except.error msg => Except.error msg\n    | Except.ok third =>\n      match get xs 4 with\n      | Except.error msg => Except.error msg\n      | Except.ok fifth =>\n        match get xs 6 with\n        | Except.error msg => Except.error msg\n        | Except.ok seventh =>\n          Except.ok (first, third, fifth, seventh)";
// check/cases/except_andthen.lean:10-13
export const ANDTHEN_EXC = "def andThen (attempt : Except e α) (next : α → Except e β) : Except e β :=\n  match attempt with\n  | Except.error msg => Except.error msg\n  | Except.ok x => next x";
// check/cases/except_andthen.lean:1-3
export const OK_FAIL = "def ok (x : α) : Except ε α := Except.ok x\n\ndef fail (err : ε) : Except ε α := Except.error err";
// check/cases/except_andthen.lean:5-8
export const GET_OKFAIL = "def get (xs : List α) (i : Nat) : Except String α :=\n  match xs[i]? with\n  | none => fail s!\"Index {i} not found (maximum is {xs.length - 1})\"\n  | some x => ok x";
// check/cases/except_andthen.lean:22-25
export const FT_EXC = "def firstThird (xs : List α) : Except String (α × α) :=\n  get xs 0 ~~> fun first =>\n  get xs 2 ~~> fun third =>\n  ok (first, third)";
// check/cases/except_andthen.lean:38-38
export const FT_EXC_EVAL = "#eval firstThird ediblePlants";
// check/expected/except_andthen.txt (stdout 2-2)
export const FT_EXC_OUT = "Except.ok (\"ramsons\", \"sea buckthorn\")";
// check/cases/except_andthen.lean:27-32
export const FTFS_EXC = "def firstThirdFifthSeventh (xs : List α) : Except String (α × α × α × α) :=\n  get xs 0 ~~> fun first =>\n  get xs 2 ~~> fun third =>\n  get xs 4 ~~> fun fifth =>\n  get xs 6 ~~> fun seventh =>\n  ok (first, third, fifth, seventh)";
// check/cases/except_andthen.lean:39-39
export const FTFS_EXC_EVAL = "#eval firstThirdFifthSeventh ediblePlants";
// check/expected/except_andthen.txt (stdout 3-3)
export const FTFS_EXC_OUT = "Except.error \"Index 4 not found (maximum is 3)\"";
// check/cases/log_plain.lean:6-13
export const SAF = "def isEven (i : Int) : Bool :=\n  i % 2 == 0\n\ndef sumAndFindEvens : List Int → List Int × Int\n  | [] => ([], 0)\n  | i :: is =>\n    let (moreEven, sum) := sumAndFindEvens is\n    (if isEven i then i :: moreEven else moreEven, sum + i)";
// check/cases/log_plain.lean:35-35
export const SAF_EVAL = "#eval sumAndFindEvens [1, 2, 3, 4, 5]";
// check/expected/log_plain.txt (stdout 1-1)
export const SAF_OUT = "([2, 4], 15)";
// check/cases/log_plain.lean:1-3
export const BINTREE = "inductive BinTree (α : Type) where\n  | leaf : BinTree α\n  | branch : BinTree α → α → BinTree α → BinTree α";
// check/cases/log_plain.lean:15-22
export const INORDER = "def inorderSum : BinTree Int → List Int × Int\n  | BinTree.leaf => ([], 0)\n  | BinTree.branch l x r =>\n    let (leftVisited, leftSum) := inorderSum l\n    let (hereVisited, hereSum) := ([x], x)\n    let (rightVisited, rightSum) := inorderSum r\n    (leftVisited ++ hereVisited ++ rightVisited,\n     leftSum + hereSum + rightSum)";
// check/cases/log_plain.lean:24-29
export const SAF2 = "def sumAndFindEvens' : List Int → List Int × Int\n  | [] => ([], 0)\n  | i :: is =>\n    let (moreEven, sum) := sumAndFindEvens' is\n    let (evenHere, ()) := (if isEven i then [i] else [], ())\n    (evenHere ++ moreEven, sum + i)";
// check/cases/log_plain.lean:31-33
export const SMALLTREE = "open BinTree in\ndef smallTree : BinTree Int :=\n  branch (branch leaf 1 leaf) 2 (branch leaf 3 leaf)";
// check/cases/log_plain.lean:37-37
export const INORDER_EVAL = "#eval inorderSum smallTree";
// check/expected/log_plain.txt (stdout 3-3)
export const INORDER_OUT = "([1, 2, 3], 6)";
// check/cases/log_plain.lean:36-36
export const SAF2_EVAL = "#eval sumAndFindEvens' [1, 2, 3, 4, 5]";
// check/expected/log_plain.txt (stdout 2-2)
export const SAF2_OUT = "([2, 4], 15)";
// check/cases/log_save_pair.lean:1-3
export const WITHLOG = "structure WithLog (logged : Type) (α : Type) where\n  log : List logged\n  val : α";
// check/cases/log_save_pair.lean:6-9
export const ANDTHEN_WL = "def andThen (result : WithLog α β) (next : β → WithLog α γ) : WithLog α γ :=\n  let {log := thisOut, val := thisRes} := result\n  let {log := nextOut, val := nextRes} := next thisRes\n  {log := thisOut ++ nextOut, val := nextRes}";
// check/cases/log_save_pair.lean:11-11
export const OK_WL = "def ok (x : β) : WithLog α β := {log := [], val := x}";
// check/cases/log_save_pair.lean:13-14
export const SAVE = "def save (data : α) : WithLog α Unit :=\n  {log := [data], val := ()}";
// check/cases/log_withlog.lean:33-38
export const SAF_WL = "def sumAndFindEvens : List Int → WithLog Int Int\n  | [] => ok 0\n  | i :: is =>\n    (if isEven i then save i else ok ()) ~~> fun () =>\n    sumAndFindEvens is ~~> fun sum =>\n    ok (i + sum)";
// check/cases/log_withlog.lean:40-46
export const INORDER_WL = "def inorderSum : BinTree Int → WithLog Int Int\n  | BinTree.leaf => ok 0\n  | BinTree.branch l x r =>\n    inorderSum l ~~> fun leftSum =>\n    save x ~~> fun () =>\n    inorderSum r ~~> fun rightSum =>\n    ok (leftSum + x + rightSum)";
// check/expected/log_withlog.txt (stdout 2-3)
export const WL_OUT = "{ log := [2, 4], val := 15 }\n{ log := [1, 2, 3], val := 6 }";
// check/cases/log_save_pair.lean:18-18
export const SAVE_PAIR = "#eval save 7 ~~> fun () => save 8 ~~> fun () => ok \"done\"";
// check/expected/log_save_pair.txt (stdout 1-1)
export const SAVE_PAIR_OUT = "{ log := [7, 8], val := \"done\" }";
// check/cases/state_plain.lean:6-14
export const ATREE = "open BinTree in\ndef aTree :=\n  branch\n    (branch\n       (branch leaf \"a\" (branch leaf \"b\" leaf))\n       \"c\"\n       leaf)\n    \"d\"\n    (branch leaf \"e\" leaf)";
// check/expected/state_plain.txt (stdout 1-7)
export const NUMBERING = "BinTree.branch\n  (BinTree.branch\n    (BinTree.branch (BinTree.leaf) (0, \"a\") (BinTree.branch (BinTree.leaf) (1, \"b\") (BinTree.leaf)))\n    (2, \"c\")\n    (BinTree.leaf))\n  (3, \"d\")\n  (BinTree.branch (BinTree.leaf) (4, \"e\") (BinTree.leaf))";
// check/cases/number_py.py:9-22
export const PY = "def number(tree):\n    num = 0\n    def helper(t):\n        nonlocal num\n        if t is None:\n            return None\n        else:\n            new_left = helper(t.left)\n            new_value = (num, t.value)\n            num += 1\n            new_right = helper(t.right)\n            return Branch(left=new_left, value=new_value, right=new_right)\n\n    return helper(tree)";
// check/expected/number_py.txt (stdout 1-1)
export const PY_OUT = "Branch((3, 'd'), left=Branch((2, 'c'), left=Branch((0, 'a'), left=None, right=Branch((1, 'b'), left=None, right=None)), right=None), right=Branch((4, 'e'), left=None, right=None))";
// check/cases/state_plain.lean:16-23
export const NUMBER_PLAIN = "def number (t : BinTree α) : BinTree (Nat × α) :=\n  let rec helper (n : Nat) : BinTree α → (Nat × BinTree (Nat × α))\n    | BinTree.leaf => (n, BinTree.leaf)\n    | BinTree.branch left x right =>\n      let (k, numberedLeft) := helper n left\n      let (i, numberedRight) := helper (k + 1) right\n      (i, BinTree.branch numberedLeft (k, x) numberedRight)\n  (helper 0 t).snd";
// check/cases/state_andthen.lean:16-31
export const STATE = "def State (σ : Type) (α : Type) : Type :=\n  σ → (σ × α)\n\ndef ok (x : α) : State σ α :=\n  fun s => (s, x)\n\ndef get : State σ σ :=\n  fun s => (s, s)\n\ndef set (s : σ) : State σ Unit :=\n  fun _ => (s, ())\n\ndef andThen (first : State σ α) (next : α → State σ β) : State σ β :=\n  fun s =>\n    let (s', x) := first s\n    next x s'";
// check/cases/state_andthen.lean:35-44
export const NUMBER_STATE = "def number (t : BinTree α) : BinTree (Nat × α) :=\n  let rec helper : BinTree α → State Nat (BinTree (Nat × α))\n    | BinTree.leaf => ok BinTree.leaf\n    | BinTree.branch left x right =>\n      helper left ~~> fun numberedLeft =>\n      get ~~> fun n =>\n      set (n + 1) ~~> fun () =>\n      helper right ~~> fun numberedRight =>\n      ok (BinTree.branch numberedLeft (n, x) numberedRight)\n  (helper t 0).snd";
// check/expected/state_andthen.txt (stdout 1-7)
export const NUMBERING_STATE = "BinTree.branch\n  (BinTree.branch\n    (BinTree.branch (BinTree.leaf) (0, \"a\") (BinTree.branch (BinTree.leaf) (1, \"b\") (BinTree.leaf)))\n    (2, \"c\")\n    (BinTree.leaf))\n  (3, \"d\")\n  (BinTree.branch (BinTree.leaf) (4, \"e\") (BinTree.leaf))";

// The opt_andthen case calls it firstThird'; OUTLINE.md shows (and the case compiles) the same body as firstThird.
export const FT_ANDTHEN_BR = "def firstThird (xs : List α) : Option (α × α) :=\n  andThen xs[0]? (fun first =>\n    andThen xs[2]? (fun third =>\n      some (first, third)))";
// OUTLINE.md's definition of Except (the prelude's has the same two constructors: except_get)
export const EXCEPT_DEF = "inductive Except (ε : Type) (α : Type) where\n  | error : ε → Except ε α\n  | ok : α → Except ε α\nderiving BEq, Hashable, Repr";

export const NOASSOC_MSG = "error: unexpected token '<'; expected command";
export const GROUP_PLUS = "w + x + y + z";
export const GROUP_POW = "w ^ x ^ y ^ z";
export const GROUP_LT = "x < y < z";
export const SKETCH_CS = "customer?.address?.city";
export const SKETCH_TRY = "try { … } catch (e) { … }";
export const SKETCH_LOG = 'log.info("saved")';
export const SKETCH_JAVA = "int get(int i) throws IndexError";
export const ILLUS = {
  NOASSOC_MSG: 'infix_noassoc.txt line 2 with its file position (infix_noassoc.lean:4:13:) cut; tagged output trimmed',
  GROUP_PLUS: 'grouping illustration (no code); tagged illustration', GROUP_POW: 'grouping illustration; tagged illustration', GROUP_LT: 'the expression of infix_noassoc, shown as a grouping illustration',
  SKETCH_CS: 'grey sketch in another language', SKETCH_TRY: 'grey sketch in another language', SKETCH_LOG: 'grey sketch in another language', SKETCH_JAVA: 'grey sketch in another language',
};
