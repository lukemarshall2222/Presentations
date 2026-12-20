// Every listing, message and output on screen, copied by script (gencode.py in the builder's scratch folder) from
// ../../check (Lean v4.36.0-rc2) and ../check. Text that isn't in those files is listed in ILLUS with the reason,
// and tagged on screen.
// check/cases/recap_class.lean:1-11
export const PLURAL = "class Plural (α : Type) where\n  plural : α → String\n\ninstance : Plural String where\n  plural s := s ++ \"s\"\n\ninstance : Plural Nat where\n  plural n := s!\"{n} times over\"\n\ndef twice [Plural α] (x : α) : String :=\n  Plural.plural x ++ \", \" ++ Plural.plural x";
// check/cases/recap_class.lean:13
export const EVAL_FLAG = "#eval twice \"flag\"";
// check/cases/recap_class.lean:14
export const EVAL_FOUR = "#eval twice 4";
// check/expected/recap_class.txt
export const FLAGS = "\"flags, flags\"";
// check/expected/recap_class.txt
export const FOURS = "\"4 times over, 4 times over\"";
// check/cases/monad_simple.lean:2-4
export const MONAD = "class Monad (m : Type → Type) where\n  pure : α → m α\n  bind : m α → (α → m β) → m β";
// check/cases/monad_simple.lean:6-11
export const INST_OPTION = "instance : Monad Option where\n  pure x := some x\n  bind opt next :=\n    match opt with\n    | none => none\n    | some x => next x";
// check/cases/monad_simple.lean:13-18
export const INST_EXCEPT = "instance : Monad (Except ε) where\n  pure x := Except.ok x\n  bind attempt next :=\n    match attempt with\n    | Except.error e => Except.error e\n    | Except.ok x => next x";
// check/cases/opt_andthen.lean:1-4
export const OPT_ANDTHEN = "def andThen (opt : Option α) (next : α → Option β) : Option β :=\n  match opt with\n  | none => none\n  | some x => next x";
// check/cases/except_andthen.lean:10-13
export const EXC_ANDTHEN = "def andThen (attempt : Except e α) (next : α → Except e β) : Except e β :=\n  match attempt with\n  | Except.error msg => Except.error msg\n  | Except.ok x => next x";
// check/cases/opt_andthen.lean:16
export const WAVY = "infixl:55 \" ~~> \" => andThen";
// check/cases/monad_ftfs.lean:1-7
export const FTFS = "def firstThirdFifthSeventh [Monad m] (lookup : List α → Nat → m α)\n    (xs : List α) : m (α × α × α × α) :=\n  lookup xs 0 >>= fun first =>\n  lookup xs 2 >>= fun third =>\n  lookup xs 4 >>= fun fifth =>\n  lookup xs 6 >>= fun seventh =>\n  pure (first, third, fifth, seventh)";
// check/cases/monad_ftfs.lean:9-10
export const SLOW = "def slowMammals : List String :=\n  [\"Three-toed sloth\", \"Slow loris\"]";
// check/cases/monad_ftfs.lean:12-20
export const FAST = "def fastBirds : List String := [\n  \"Peregrine falcon\",\n  \"Saker falcon\",\n  \"Golden eagle\",\n  \"Gray-headed albatross\",\n  \"Spur-winged goose\",\n  \"Swift\",\n  \"Anna's hummingbird\"\n]";
// check/cases/monad_ftfs.lean:22
export const EVAL_SLOW_OPT = "#eval firstThirdFifthSeventh (fun xs i => xs[i]?) slowMammals";
// check/cases/monad_ftfs.lean:23
export const EVAL_FAST_OPT = "#eval firstThirdFifthSeventh (fun xs i => xs[i]?) fastBirds";
// check/cases/monad_ftfs.lean:25-30
export const GET_OR_EXCEPT = "def getOrExcept (xs : List α) (i : Nat) : Except String α :=\n  match xs[i]? with\n  | none =>\n    Except.error s!\"Index {i} not found (maximum is {xs.length - 1})\"\n  | some x =>\n    Except.ok x";
// check/cases/monad_ftfs.lean:32
export const EVAL_SLOW_EXC = "#eval firstThirdFifthSeventh getOrExcept slowMammals";
// check/cases/monad_ftfs.lean:33
export const EVAL_FAST_EXC = "#eval firstThirdFifthSeventh getOrExcept fastBirds";
// check/expected/monad_ftfs.txt
export const R_SLOW_OPT = "none";
// check/expected/monad_ftfs.txt
export const R_FAST_OPT = "some (\"Peregrine falcon\", \"Golden eagle\", \"Spur-winged goose\", \"Anna's hummingbird\")";
// check/expected/monad_ftfs.txt
export const R_SLOW_EXC = "Except.error \"Index 2 not found (maximum is 1)\"";
// check/expected/monad_ftfs.txt
export const R_FAST_EXC = "Except.ok (\"Peregrine falcon\", \"Golden eagle\", \"Spur-winged goose\", \"Anna's hummingbird\")";
// check/cases/monad_mapm.lean:1-6
export const MAPM = "def mapM [Monad m] (f : α → m β) : List α → m (List β)\n  | [] => pure []\n  | x :: xs =>\n    f x >>= fun hd =>\n    mapM f xs >>= fun tl =>\n    pure (hd :: tl)";
// check/cases/monad_mapm.lean:17-22
export const INST_STATE = "instance : Monad (State σ) where\n  pure x := fun s => (s, x)\n  bind first next :=\n    fun s =>\n      let (s', x) := first s\n      next x s'";
// check/cases/monad_mapm.lean:24-27
export const INCREMENT = "def increment (howMuch : Int) : State Int Int :=\n  get >>= fun i =>\n  set (i + howMuch) >>= fun () =>\n  pure i";
// check/cases/monad_mapm.lean:29
export const EVAL_MAPM_INC = "#eval mapM increment [1, 2, 3, 4, 5] 0";
// check/cases/monad_mapm.lean:30
export const EVAL_INC = "#eval increment 5 10";
// check/cases/monad_mapm.lean:31
export const CHECK_MAPM_INC = "#check (mapM increment : List Int → State Int (List Int))";
// check/expected/monad_mapm.txt
export const R_MAPM_INC = "(15, [0, 1, 3, 6, 10])";
// check/expected/monad_mapm.txt
export const R_INC = "(15, 10)";
// check/expected/monad_mapm.txt
export const R_CHECK_MAPM_INC = "mapM increment : List Int → State Int (List Int)";
// check/cases/monad_mapm.lean:41-46
export const INST_LOG = "instance : Monad (WithLog logged) where\n  pure x := {log := [], val := x}\n  bind result next :=\n    let {log := thisOut, val := thisRes} := result\n    let {log := nextOut, val := nextRes} := next thisRes\n    {log := thisOut ++ nextOut, val := nextRes}";
// check/cases/monad_mapm.lean:51-55
export const SAVE_IF_EVEN = "def saveIfEven (i : Int) : WithLog Int Int :=\n  (if isEven i then\n    save i\n   else pure ()) >>= fun () =>\n  pure i";
// check/cases/monad_mapm.lean:57
export const EVAL_SAVE = "#eval mapM saveIfEven [1, 2, 3, 4, 5]";
// check/expected/monad_mapm.txt
export const R_SAVE = "{ log := [2, 4], val := [1, 2, 3, 4, 5] }";
// check/cases/monad_mapm.lean:58
export const EVAL_DIV125 = "#eval mapM (fun (x : Nat) => if x == 0 then none else some (10 / x)) [1, 2, 5]";
// check/cases/monad_mapm.lean:59
export const EVAL_DIV105 = "#eval mapM (fun (x : Nat) => if x == 0 then none else some (10 / x)) [1, 0, 5]";
// check/expected/monad_mapm.txt
export const R_DIV125 = "some [10, 5, 2]";
// check/cases/id_ok.lean:8
export const NUMBERS = "def numbers := mapM (m := Id) (do return · + 1) [1, 2, 3, 4, 5]";
// check/cases/id_ok.lean:9
export const EVAL_NUMBERS = "#eval numbers";
// check/expected/id_ok.txt
export const R_NUMBERS = "[2, 3, 4, 5, 6]";
// check/cases/id_stuck.lean:8
export const NUMBERS_STUCK = "def numbers := mapM (do return · + 1) [1, 2, 3, 4, 5]";
// check/cases/contract_bad.lean:1
export const BADBIND = "def badBind (opt : Option α) (next : α → Option β) : Option β := none";
// check/cases/contract_bad.lean:3
export const F_DEF = "def f (x : Nat) : Option Nat := some (x + 1)";
// check/cases/contract_bad.lean:5
export const EVAL_BAD_F = "#eval badBind (some 3) f";
// check/cases/contract_bad.lean:6
export const EVAL_F3 = "#eval f 3";
// check/cases/contract_bad.lean:7
export const EVAL_BAD_SOME = "#eval badBind (some 3) some";
// check/expected/contract_bad.txt
export const R_SOME4 = "some 4";
// check/cases/eval_option.lean:1-3
export const EXPR = "inductive Expr (op : Type) where\n  | const : Int → Expr op\n  | prim : op → Expr op → Expr op → Expr op";
// check/cases/eval_option.lean:5-9
export const ARITH = "inductive Arith where\n  | plus\n  | minus\n  | times\n  | div";
// check/cases/eval_option.lean:11-14
export const TWO_PLUS_THREE = "open Expr in\nopen Arith in\ndef twoPlusThree : Expr Arith :=\n  prim plus (const 2) (const 3)";
// check/cases/eval_option.lean:16-22
export const FOURTEEN = "open Expr in\nopen Arith in\ndef fourteenDivided : Expr Arith :=\n  prim div (const 14)\n    (prim minus (const 45)\n      (prim times (const 5)\n        (const 9)))";
// check/cases/eval_option.lean:24-33
export const EVAL_OPTION = "def evaluateOption : Expr Arith → Option Int\n  | Expr.const i => pure i\n  | Expr.prim p e1 e2 =>\n    evaluateOption e1 >>= fun v1 =>\n    evaluateOption e2 >>= fun v2 =>\n    match p with\n    | Arith.plus => pure (v1 + v2)\n    | Arith.minus => pure (v1 - v2)\n    | Arith.times => pure (v1 * v2)\n    | Arith.div => if v2 == 0 then none else pure (v1 / v2)";
// check/cases/eval_option.lean:39-50
export const SPLIT = "def applyPrim : Arith → Int → Int → Option Int\n  | Arith.plus, x, y => pure (x + y)\n  | Arith.minus, x, y => pure (x - y)\n  | Arith.times, x, y => pure (x * y)\n  | Arith.div, x, y => if y == 0 then none else pure (x / y)\n\ndef evaluateOption : Expr Arith → Option Int\n  | Expr.const i => pure i\n  | Expr.prim p e1 e2 =>\n    evaluateOption e1 >>= fun v1 =>\n    evaluateOption e2 >>= fun v2 =>\n    applyPrim p v1 v2";
// check/cases/eval_option.lean:60-63
export const EXC_ARM = "  | Arith.div, x, y =>\n    if y == 0 then\n      Except.error s!\"Tried to divide {x} by zero\"\n    else pure (x / y)";
// check/cases/eval_option.lean:65
export const EXC_SIG = "def evaluateExcept : Expr Arith → Except String Int";
// check/cases/eval_option.lean:65-70
export const EVAL_EXCEPT = "def evaluateExcept : Expr Arith → Except String Int\n  | Expr.const i => pure i\n  | Expr.prim p e1 e2 =>\n    evaluateExcept e1 >>= fun v1 =>\n    evaluateExcept e2 >>= fun v2 =>\n    applyPrim p v1 v2";
// check/cases/eval_option.lean:72
export const EVAL_EXCEPT_14 = "#eval evaluateExcept fourteenDivided";
// check/cases/eval_option.lean:95-102
export const GEN_EVALM = "def evaluateM [Monad m]\n    (applyPrim : Arith → Int → Int → m Int) :\n    Expr Arith → m Int\n  | Expr.const i => pure i\n  | Expr.prim p e1 e2 =>\n    evaluateM applyPrim e1 >>= fun v1 =>\n    evaluateM applyPrim e2 >>= fun v2 =>\n    applyPrim p v1 v2";
// check/cases/eval_option.lean:110-113
export const DIV_OPTION = "def applyDivOption (x : Int) (y : Int) : Option Int :=\n    if y == 0 then\n      none\n    else pure (x / y)";
// check/cases/eval_option.lean:115-118
export const DIV_EXCEPT = "def applyDivExcept (x : Int) (y : Int) : Except String Int :=\n    if y == 0 then\n      Except.error s!\"Tried to divide {x} by zero\"\n    else pure (x / y)";
// check/cases/eval_option.lean:120-126
export const DIV_APPLY = "def applyPrim [Monad m]\n    (applyDiv : Int → Int → m Int) :\n    Arith → Int → Int → m Int\n  | Arith.plus, x, y => pure (x + y)\n  | Arith.minus, x, y => pure (x - y)\n  | Arith.times, x, y => pure (x * y)\n  | Arith.div, x, y => applyDiv x y";
// check/cases/eval_option.lean:128-135
export const DIV_EVALM = "def evaluateM [Monad m]\n    (applyDiv : Int → Int → m Int) :\n    Expr Arith → m Int\n  | Expr.const i => pure i\n  | Expr.prim p e1 e2 =>\n    evaluateM applyDiv e1 >>= fun v1 =>\n    evaluateM applyDiv e2 >>= fun v2 =>\n    applyPrim applyDiv p v1 v2";
// check/cases/eval_option.lean:52
export const EVAL_SPLIT_14 = "#eval evaluateOption fourteenDivided";
// check/cases/eval_option.lean:143
export const EVAL_12_0 = "#eval evaluateOption (prim plus (const 1) (prim div (const 2) (const 0)))";
// check/cases/eval_option.lean:145
export const EVAL_18_2 = "#eval evaluateOption (prim plus (const 1) (prim div (const 8) (const 2)))";
// check/expected/eval_option.txt
export const R_ERR14 = "Except.error \"Tried to divide 14 by zero\"";
// check/expected/eval_option.txt
export const R_SOME5 = "some 5";
// part2/check/library_notation.txt (Lean's library, Init/Notation.lean:429, attribute trimmed)
export const BIND_DECL = `infixl:55  " >>= " => Bind.bind`;
// OUTLINE.md S4.1 (the source's simplified Id; the library's own is in check/expected/id_ok.txt)
export const ID_DEF = `def Id (t : Type) : Type := t`;
export const ID_INST = `instance : Monad Id where
  pure x := x
  bind x f := f x`;
// OUTLINE.md S5.3 (the pause beat's instance; check/cases/contract_bad.lean runs it as badBind)
export const BAD_INST = `instance : Monad Option where
  pure x := some x
  bind opt next := none`;
// check/expected/id_stuck.txt, cropped as OUTLINE.md S4.2 shows it (file prefix and Hint paragraph cut): output trimmed
export const STUCK = [`error: typeclass instance problem is stuck`, `  Pure ?m.6`, ``, `Note: Lean will not try to resolve this typeclass instance problem because the type argument to \`Pure\` is a metavariable. This argument must be fully determined before Lean will try to resolve the typeclass.`];

// Not real output or code from the cases: drawn for the slides, tagged on screen.
export const SIGS = [`Option α → (α → Option β) → Option β`, `Except ε α → (α → Except ε β) → Except ε β`, `WithLog logged α → (α → WithLog logged β) → WithLog logged β`, `State σ α → (α → State σ β) → State σ β`];
export const SIG_BLANK = `▢ α → (α → ▢ β) → ▢ β`;
export const BIND_READ = [`m >>= f`, `bind m f`];
export const LAW_LEFT = [`bind (pure v) f`, `f v`];
export const LAW_RIGHT = [`bind v pure`, `v`];
export const LAW_ASSOC = [`bind (bind v f) g`, `bind v (fun x => bind (f x) g)`];
export const ILLUS: Record<string, string> = {
  SIGS: "each andThen's type written out on one line, from its definition in the cases (tagged illustration)",
  SIG_BLANK: 'the four signatures overlaid, with a blank where the type goes (illustration)',
  BIND_READ: '`m >>= f` is `bind m f`: notation, written for the slide (illustration)',
  LAW_LEFT: 'the left identity law, written by hand (illustration)',
  LAW_RIGHT: 'the right identity law, written by hand (illustration)',
  LAW_ASSOC: 'the associativity law, written by hand (illustration)',
};

// check/cases/eval_option.lean:56-63
export const APPLY_EXC = "def applyPrim : Arith → Int → Int → Except String Int\n  | Arith.plus, x, y => pure (x + y)\n  | Arith.minus, x, y => pure (x - y)\n  | Arith.times, x, y => pure (x * y)\n  | Arith.div, x, y =>\n    if y == 0 then\n      Except.error s!\"Tried to divide {x} by zero\"\n    else pure (x / y)";
// check/cases/eval_option.lean:104, 105, 137, 138
export const EVAL_M_POPT = "#eval evaluateM applyPrimOption fourteenDivided";
export const EVAL_M_PEXC = "#eval evaluateM applyPrimExcept fourteenDivided";
export const EVAL_M_DOPT = "#eval evaluateM applyDivOption fourteenDivided";
export const EVAL_M_DEXC = "#eval evaluateM applyDivExcept fourteenDivided";
// check/expected/eval_option.txt
export const R_NONE = "none";
