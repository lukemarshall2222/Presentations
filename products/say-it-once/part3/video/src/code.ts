// Every listing, message and output on screen, copied by script (gencode.py, in the builder's scratch folder) from
// ../../check (Lean v4.36.0-rc2). Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/cases/monad_simple.lean:2-4
export const CLASS = "class Monad (m : Type → Type) where\n  pure : α → m α\n  bind : m α → (α → m β) → m β";
// check/cases/eval_option.lean:128-135
export const EVAL_DIV = "def evaluateM [Monad m]\n    (applyDiv : Int → Int → m Int) :\n    Expr Arith → m Int\n  | Expr.const i => pure i\n  | Expr.prim p e1 e2 =>\n    evaluateM applyDiv e1 >>= fun v1 =>\n    evaluateM applyDiv e2 >>= fun v2 =>\n    applyPrim applyDiv p v1 v2";
// check/expected/eval_option.txt (stdout 9-9)
export const OUT_NONE = "none";
// check/expected/eval_option.txt (stdout 10-10)
export const OUT_EXC = "Except.error \"Tried to divide 14 by zero\"";
// check/cases/eval_option.lean:24-24
export const SIG_OPT = "def evaluateOption : Expr Arith → Option Int";
// check/cases/eval_option.lean:65-65
export const SIG_EXC = "def evaluateExcept : Expr Arith → Except String Int";
// check/cases/eval_prim.lean:5-9
export const PRIM = "inductive Prim (special : Type) where\n  | plus\n  | minus\n  | times\n  | other : special → Prim special";
// check/cases/eval_prim.lean:11-12
export const CANFAIL = "inductive CanFail where\n  | div";
// check/cases/eval_prim.lean:14-15
export const DIV_OPTION = "def divOption : CanFail → Int → Int → Option Int\n  | CanFail.div, x, y => if y == 0 then none else pure (x / y)";
// check/cases/eval_prim.lean:17-21
export const DIV_EXCEPT = "def divExcept : CanFail → Int → Int → Except String Int\n  | CanFail.div, x, y =>\n    if y == 0 then\n      Except.error s!\"Tried to divide {x} by zero\"\n    else pure (x / y)";
// check/cases/eval_prim.lean:23-29
export const APPLY_PRIM = "def applyPrim [Monad m]\n    (applySpecial : special → Int → Int → m Int) :\n    Prim special → Int → Int → m Int\n  | Prim.plus, x, y => pure (x + y)\n  | Prim.minus, x, y => pure (x - y)\n  | Prim.times, x, y => pure (x * y)\n  | Prim.other op, x, y => applySpecial op x y";
// check/cases/eval_prim.lean:31-38
export const EVAL_M = "def evaluateM [Monad m]\n    (applySpecial : special → Int → Int → m Int) :\n    Expr (Prim special) → m Int\n  | Expr.const i => pure i\n  | Expr.prim p e1 e2 =>\n    evaluateM applySpecial e1 >>= fun v1 =>\n    evaluateM applySpecial e2 >>= fun v2 =>\n    applyPrim applySpecial p v1 v2";
// check/cases/eval_prim.lean:40-44
export const APPLY_EMPTY = "def applyEmpty [Monad m] (op : Empty) (_ : Int) (_ : Int) : m Int :=\n  nomatch op\n\nopen Expr Prim in\n#eval evaluateM (m := Id) applyEmpty (prim plus (const 5) (const (-14)))";
// check/expected/eval_prim.txt (stdout 1-1)
export const OUT_M9 = "-9";
// check/cases/eval_prim.lean:46-47
export const EVAL_DIVEXC = "open Expr Prim CanFail in\n#eval evaluateM divExcept (prim (other div) (const 14) (prim minus (const 45) (prim times (const 5) (const 9))))";
// check/expected/eval_prim.txt (stdout 2-2)
export const OUT_DIVEXC = "Except.error \"Tried to divide 14 by zero\"";
// check/cases/many.lean:28-30
export const MANY = "inductive Many (α : Type) where\n  | none : Many α\n  | more : α → (Unit → Many α) → Many α";
// check/cases/many.lean:32-32
export const M_ONE = "def Many.one (x : α) : Many α := Many.more x (fun () => Many.none)";
// check/cases/many.lean:34-36
export const M_UNION = "def Many.union : Many α → Many α → Many α\n  | Many.none, ys => ys\n  | Many.more x xs, ys => Many.more x (fun () => union (xs ()) ys)";
// check/cases/many.lean:38-40
export const M_FROM = "def Many.fromList : List α → Many α\n  | [] => Many.none\n  | x :: xs => Many.more x (fun () => fromList xs)";
// check/cases/many.lean:42-45
export const M_TAKE = "def Many.take : Nat → Many α → List α\n  | 0, _ => []\n  | _ + 1, Many.none => []\n  | n + 1, Many.more x xs => x :: (xs ()).take n";
// check/cases/many.lean:47-49
export const M_TAKEALL = "def Many.takeAll : Many α → List α\n  | Many.none => []\n  | Many.more x xs => x :: (xs ()).takeAll";
// check/cases/many.lean:51-55
export const M_BIND = "def Many.bind : Many α → (α → Many β) → Many β\n  | Many.none, _ =>\n    Many.none\n  | Many.more x xs, f =>\n    (f x).union (bind (xs ()) f)";
// check/cases/many.lean:57-59
export const M_INST = "instance : Monad Many where\n  pure := Many.one\n  bind := Many.bind";
// check/cases/many.lean:61-73
export const ADDSTO = "def addsTo (goal : Nat) : List Nat → Many (List Nat)\n  | [] =>\n    if goal == 0 then\n      pure []\n    else\n      Many.none\n  | x :: xs =>\n    if x > goal then\n      addsTo goal xs\n    else\n      (addsTo goal xs).union\n        (addsTo (goal - x) xs >>= fun answer =>\n         pure (x :: answer))";
// check/cases/many.lean:75-79
export const PRINTLIST = "def printList [ToString α] : List α → IO Unit\n  | [] => pure ()\n  | x :: xs => do\n    IO.println x\n    printList xs";
// check/cases/many.lean:81-81
export const EVAL_ALL = "#eval printList (addsTo 15 [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).takeAll";
// check/cases/many.lean:83-83
export const EVAL_TAKE3 = "#eval (addsTo 15 [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).take 3";
// check/cases/many.lean:85-85
export const EVAL_FROMBIND = "#eval (Many.fromList [1, 2, 3] >>= fun x => Many.fromList [x * 10, x * 10 + 1]).takeAll";
// check/cases/many.lean:87-89
export const NEEDS = "inductive NeedsSearch\n  | div\n  | choose";
// check/cases/many.lean:91-97
export const APPLY_SEARCH = "def applySearch : NeedsSearch → Int → Int → Many Int\n  | NeedsSearch.choose, x, y =>\n    Many.fromList [x, y]\n  | NeedsSearch.div, x, y =>\n    if y == 0 then\n      Many.none\n    else Many.one (x / y)";
// check/cases/many.lean:101-105
export const EVAL_CHOOSE = "#eval\n  (evaluateM applySearch\n    (prim plus (const 1)\n      (prim (other choose) (const 2)\n        (const 5)))).takeAll";
// check/cases/many.lean:107-111
export const EVAL_DIV0 = "#eval\n  (evaluateM applySearch\n    (prim plus (const 1)\n      (prim (other div) (const 2)\n        (const 0)))).takeAll";
// check/cases/many.lean:113-117
export const EVAL_90 = "#eval\n  (evaluateM applySearch\n    (prim (other div) (const 90)\n      (prim plus (prim (other choose) (const (-5)) (const 5))\n        (const 5)))).takeAll";
// check/expected/many.txt (stdout 1-20)
export const OUT_TWENTY = "[7, 8]\n[6, 9]\n[5, 10]\n[4, 5, 6]\n[3, 5, 7]\n[3, 4, 8]\n[2, 6, 7]\n[2, 5, 8]\n[2, 4, 9]\n[2, 3, 10]\n[2, 3, 4, 6]\n[1, 6, 8]\n[1, 5, 9]\n[1, 4, 10]\n[1, 3, 5, 6]\n[1, 3, 4, 7]\n[1, 2, 5, 7]\n[1, 2, 4, 8]\n[1, 2, 3, 9]\n[1, 2, 3, 4, 5]";
// check/expected/many.txt (stdout 22-22)
export const OUT_TAKE3 = "[[7, 8], [6, 9], [5, 10]]";
// check/expected/many.txt (stdout 24-24)
export const OUT_FROMBIND = "[10, 11, 20, 21, 30, 31]";
// check/expected/many.txt (stdout 25-25)
export const OUT_36 = "[3, 6]";
// check/expected/many.txt (stdout 26-26)
export const OUT_EMPTY = "[]";
// check/expected/many.txt (stdout 27-27)
export const OUT_9 = "[9]";
// check/cases/reader.lean:28-28
export const READER = "def Reader (ρ : Type) (α : Type) : Type := ρ → α";
// check/cases/reader.lean:30-30
export const READ = "def read : Reader ρ ρ := fun env => env";
// check/cases/reader.lean:32-32
export const R_PURE = "def Reader.pure (x : α) : Reader ρ α := fun _ => x";
// check/cases/reader.lean:38-41
export const R_BIND = "def Reader.bind\n    (result : Reader ρ α)\n    (next : α → Reader ρ β) : Reader ρ β :=\n  fun env => next (result env) env";
// check/cases/reader.lean:43-45
export const R_INST = "instance : Monad (Reader ρ) where\n  pure x := fun _ => x\n  bind x f := fun env => f (x env) env";
// check/cases/reader.lean:47-47
export const ENV = "abbrev Env : Type := List (String × (Int → Int → Int))";
// check/cases/reader.lean:49-49
export const EXENV = "def exampleEnv : Env := [(\"max\", max), (\"mod\", (· % ·))]";
// check/cases/reader.lean:51-55
export const APR = "def applyPrimReader (op : String) (x : Int) (y : Int) : Reader Env Int :=\n  read >>= fun env =>\n  match env.lookup op with\n  | none => pure 0\n  | some f => pure (f x y)";
// check/cases/reader.lean:57-63
export const EVAL_MAX = "open Expr Prim in\n#eval\n  evaluateM applyPrimReader\n    (prim (other \"max\") (prim plus (const 5) (const 4))\n      (prim times (const 3)\n        (const 2)))\n    exampleEnv";
// check/cases/reader.lean:65-69
export const EVAL_MOD = "open Expr Prim in\n#eval\n  evaluateM applyPrimReader\n    (prim (other \"mod\") (const 17) (const 5))\n    exampleEnv";
// check/cases/reader.lean:71-75
export const EVAL_MIN = "open Expr Prim in\n#eval\n  evaluateM applyPrimReader\n    (prim (other \"min\") (const 17) (const 5))\n    exampleEnv";
// check/expected/reader.txt (stdout 1-1)
export const OUT_R9 = "9";
// check/expected/reader.txt (stdout 2-2)
export const OUT_R2 = "2";
// check/expected/reader.txt (stdout 3-3)
export const OUT_R0 = "0";
// check/cases/reader_hole1.lean:1-3
export const HOLE1 = "def Reader.bind {ρ : Type} {α : Type} {β : Type}\n  (result : ρ → α) (next : α → ρ → β) : ρ → β :=\n  _";
// check/cases/reader_hole2.lean:3-3
export const HOLE2_BODY = "  fun env => _";
// check/cases/reader_hole3.lean:3-3
export const HOLE3_BODY = "  fun env => next _ _";
// check/cases/reader_hole4.lean:3-3
export const HOLE4_BODY = "  fun env => next (result _) _";
// check/expected/reader_hole1.txt (stdout 2-6)
export const MSG1 = "context:\nρ α β : Type\nresult : ρ → α\nnext : α → ρ → β\n⊢ ρ → β";
// check/expected/reader_hole2.txt (stdout 2-7)
export const MSG2 = "context:\nρ α β : Type\nresult : ρ → α\nnext : α → ρ → β\nenv : ρ\n⊢ β";
// check/expected/reader_hole3.txt (stdout 14-14)
export const MSG3_A = "⊢ α";
// check/expected/reader_hole3.txt (stdout 7-7)
export const MSG3_R = "⊢ ρ";
// check/expected/reader_hole4.txt (stdout 7-7)
export const MSG4_R = "⊢ ρ";
// check/cases/reader.lean:34-36
export const BIND_PRIME = "def Reader.bind' {ρ : Type} {α : Type} {β : Type}\n  (result : ρ → α) (next : α → ρ → β) : ρ → β :=\n  fun env => next (result env) env";
// The message's first line without its file name and position, as the outline prints it (OUTLINE.md, S4.3).
export const MSG_HEAD = "error: don't know how to synthesize placeholder";
// Part 2's Id instance, its bind line (OUTLINE.md, Part 2 S4.1 code block).
export const ID_BIND = "bind x f := f x";
// Reader's finished body, the last line of R_BIND.
export const R_BODY = "fun env => next (result env) env";
// The Many law, worked by hand (OUTLINE.md, S3.5 code block).
export const MANY_LAW = `Many.bind (Many.one v) f
Many.bind (Many.more v (fun () => Many.none)) f
(f v).union (Many.bind Many.none f)
(f v).union Many.none`;

// Drawn, not run: each carries a tag on screen.
export const SEARCH_RULES = `n          ⇒ {n}
e1 + e2    ⇒ every a + b
e1 / e2    ⇒ every a / b, b ≠ 0
choose x y ⇒ {x, y}`;
export const SEARCH_EX = `1 + choose(2, 5)  ⇒ {3, 6}
1 + 2 / 0         ⇒ {}`;
export const READER_RULES = `n       ⇒ fun e => n
f + g   ⇒ fun e => f e + g e
f OP g  ⇒ fun e => h (f e) (g e)   if e has (OP, h)
        ⇒ 0                        otherwise`;
export const MANY_LAWS_REST = `Many.bind v Many.one = v
Many.bind (Many.bind v f) g = Many.bind v (fun x => Many.bind (f x) g)`;
export const READER_LAW = `Reader.bind (Reader.pure v) f
fun env => f v env
f v`;
export const MAX_EXPR = `max (5 + 4) (3 * 2)`;
export const NINETY_EXPR = `90 / (choose(-5, 5) + 5)`;
export const ILLUS: Record<string, string> = {
  SEARCH_RULES: 'the four rules for a search, in the outline\'s words (illustration)',
  SEARCH_EX: 'the two examples as sets, before Many exists (illustration)',
  READER_RULES: 'the three rules for an environment (illustration)',
  MANY_LAWS_REST: 'the other two laws for Many, stated, not run (by hand)',
  READER_LAW: 'the first law for Reader, unfolded by hand (by hand)',
  MAX_EXPR: 'the expression of EVAL_MAX in ordinary notation (for example)',
  NINETY_EXPR: 'the expression of EVAL_90 in ordinary notation (for example)',
};
